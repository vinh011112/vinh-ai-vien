# bot 2: schedule the downloaded episodes in YouTube Studio, in the bot's own browser (Chrome if installed, else Playwright's Chromium)
#   python dang_youtube.py --dang-nhap   open the bot's browser so the user can sign in by hand (once)
#   python dang_youtube.py --thu         one video only
#   python dang_youtube.py --lam-lai     forget an interrupted episode after its draft was deleted
#   python dang_youtube.py --tu-chay     install the daily Windows task
#   python dang_youtube.py               every downloaded video that is not on YouTube yet
import os, re, subprocess, sys, time
from datetime import datetime, timedelta
from playwright.sync_api import sync_playwright, TimeoutError as Het
from chung import C, G, KST, bo, con_lai, ghi, lich, nhat_ky, tep
HOSO = G/'ho_so_bot'; DA_VAO = G/'da_dang_nhap.txt'; ANH = G/'anh_loi'
GOC = os.environ.get('STUDIO_GOC', 'https://studio.youtube.com')
THANG = {m: i+1 for i, m in enumerate('jan feb mar apr may jun jul aug sep oct nov dec'.split())}
class Dung(Exception): pass
class HetLuot(Exception): pass
def doc_ngay(s):
    s = s.strip().lower(); n = [int(v) for v in re.findall(r'\d+', s)]
    m = re.search(r'[a-z]{3,}', s)
    if m and m[0][:3] in THANG and len(n) == 2: return max(n), THANG[m[0][:3]], min(n)
    if 'thg' in s or 'tháng' in s: return (n[2], n[1], n[0]) if len(n) == 3 else None
    if len(n) == 3 and n[0] > 2000: return tuple(n)
    return None                                   # e.g. 1/2/2027 is ambiguous: refuse
def doc_gio(s):
    m = re.search(r'(\d{1,2}):(\d{2})', s)
    if not m: return None
    h, p = int(m[1]), int(m[2]); l = s.lower()
    if 'pm' in l or '오후' in s or 'ch' in l: h = h % 12 + 12
    elif 'am' in l or '오전' in s or 'sa' in l: h %= 12
    return h, p
def viet_ngay(d, mau):
    if '.' in mau and re.match(r'\s*\d{4}', mau): return f'{d.year}. {d.month}. {d.day}.'
    if 'thg' in mau.lower(): return f'{d.day} thg {d.month}, {d.year}'
    return f"{d.strftime('%b')} {d.day}, {d.year}"
def viet_gio(d, mau):
    h = d.hour % 12 or 12
    if '오전' in mau or '오후' in mau: return f"{'오전' if d.hour < 12 else '오후'} {h}:{d.minute:02}"
    if re.search(r'[ap]m', mau, re.I): return f"{h}:{d.minute:02} {'AM' if d.hour < 12 else 'PM'}"
    return f'{d.hour:02}:{d.minute:02}'
def gia_tri(o): return o.evaluate('e=>e.value!==undefined?e.value:e.innerText')
def het_luot(tr):
    """YouTube's daily upload limit message, if one is on screen"""
    t = tr.evaluate("()=>[...document.querySelectorAll('[class*=error]')].filter(e=>e.offsetParent).map(e=>e.innerText).join(' ')")
    return bool(re.search(r'daily upload limit|upload limit|업로드 한도|일일.{0,10}한도|giới hạn tải', t, re.I))
def xep_lai(ds, now):
    """episodes whose time passed, or whose time is taken, move to the next free 11:00/15:00/19:00 KST slot"""
    T = lambda s: datetime.fromisoformat(s).astimezone(KST)
    som = now + timedelta(minutes=45); n = nhat_ky(); co = {str(x['ep']) for x in lich()}
    ban = {T(v['gio']) for k, v in n.items() if v.get('gio') and k in co} | {T(x['publishAt']) for x in lich() if x['state'] == 'scheduled'}
    giu = []; doi = []
    for x in ds:
        t = T(x['publishAt'])
        if t < som or t in ban: doi.append(x)
        else: ban.add(t); giu.append(x)
    d = now.replace(hour=0, minute=0, second=0, microsecond=0)
    o = (d + timedelta(days=i, hours=h) for i in range(400) for h in (11, 15, 19))
    for x in doi:
        t = next(v for v in o if v >= som and v not in ban); ban.add(t)
        print(f"Tap {x['ep']}: gio cu khong dung duoc, doi sang {t:%d/%m %H:%M}."); x['publishAt'] = t.isoformat(); giu.append(x)
    return sorted(giu, key=lambda x: x['publishAt'])
BANG = ('ytcp-video-share-dialog', 'ytcp-uploads-still-processing-dialog')
BANG_XONG = "()=>[...document.querySelectorAll('" + ','.join(BANG) + "')].some(h=>[h,...h.querySelectorAll('*')].some(e=>e.offsetWidth>0&&getComputedStyle(e).visibility!='hidden'))"
def da_hen(tr, ma):
    """does the video's own page in Studio say it is scheduled?"""
    if not ma: return False
    try:
        tr.goto(f'{GOC}/video/{ma}/edit', wait_until='domcontentloaded')
        o = tr.locator('ytcp-video-metadata-visibility').first; o.wait_for(state='visible', timeout=25000); tr.wait_for_timeout(1500)
        return bool(re.search(r'scheduled|예약|lên lịch', o.inner_text(), re.I))
    except Exception: return False
def xem_lai(tr, do):
    """interrupted episodes: keep those YouTube has already scheduled, ask about the rest"""
    gio = {str(x['ep']): x['publishAt'] for x in lich()}
    for k in do:
        v = nhat_ky()[k]; ok = da_hen(tr, v.get('youtube'))
        if not ok and sys.stdout.isatty():
            tl = input(f"Tap {k}: trong YouTube Studio da HEN LICH thanh cong chua? Go c (roi) hoac k (chua) roi Enter: ").strip().lower()
            if tl == 'k': input(f'  Xoa ban nhap tap {k} trong YouTube Studio (neu co), roi bam Enter de bot dang lai.'); bo([k]); continue
            ok = tl == 'c'
        if ok: ghi(k, trang_thai='da hen', gio=v.get('gio') or gio[k]); print(f'Tap {k}: YouTube da hen lich roi, khong dang lai.')
    con = [k for k in do if nhat_ky().get(k, {}).get('trang_thai') == 'dang do']
    if con: print(f"CHU Y: tap {', '.join(con)} bi dung giua chung, bot bo qua. Chay BAM_FILE_NAY.bat de xu ly.")
    if len(con) > 1: raise SystemExit('Hai tap bi loi lien tiep nen bot dung han. Gui anh trong thu muc anh_loi cho Claude.')
NUT_TAI = re.compile(r'^\s*(Tải video lên|Upload videos?|동영상 업로드)\s*$', re.I)
NUT_TAO = re.compile(r'^\s*(Tạo|Create|만들기)\s*$', re.I)
def mo_khung_tai(tr):
    """open the upload window. Studio sometimes shows only the video list: then press its upload button, or load the page again"""
    o = tr.locator('input[type=file]').first
    def co(ms):
        try: o.wait_for(state='attached', timeout=ms); return True
        except Het: return False
    def bam(ten):
        for n in (tr.get_by_role('button', name=ten), tr.get_by_role('menuitem', name=ten), tr.get_by_text(ten)):
            for i in range(min(n.count(), 4)):
                if n.nth(i).is_visible():
                    try: n.nth(i).click(timeout=5000); return True
                    except Exception: pass
        return False
    for lan in range(4):
        if lan: print(f'  khung tai chua mo, thu lai lan {lan}...', flush=True); tr.goto('about:blank'); tr.wait_for_timeout(5000*lan)
        try: tr.goto(f"{GOC}/channel/{C['kenh']}/videos/upload?d=ud", wait_until='domcontentloaded', timeout=60000)
        except Exception: continue
        if co(25000): return o
        if 'accounts.google' in tr.url or 'ServiceLogin' in tr.url:
            DA_VAO.unlink(missing_ok=True); raise Dung('Bot chua dang nhap YouTube. Chay lai, dang nhap trong cua so bot mo ra roi dong no.')
        if bam(NUT_TAI) and co(12000): return o
        if bam(NUT_TAO):
            tr.wait_for_timeout(1000)
            if bam(NUT_TAI) and co(12000): return o
    raise Dung(f'Khong thay khung tai video o {tr.url[:80]}')
def dang(tr, x):
    d = datetime.fromisoformat(x['publishAt']).astimezone(KST)
    o = mo_khung_tai(tr)
    if C['kenh'] not in tr.url: raise Dung('Dang mo sai kenh YouTube. Chay 1_dang_nhap.bat va chon dung kenh Camcha Daily.')
    o.set_input_files(str(tep(x)))
    td = tr.locator('#title-textarea #textbox').first
    for _ in range(120):
        if het_luot(tr): raise HetLuot
        if td.is_visible(): break
        tr.wait_for_timeout(1000)
    else: raise Dung('YouTube khong nhan video.')
    ghi(x['ep'], trang_thai='dang do', tieu_de=x['title'])
    tr.wait_for_timeout(2500)                     # Studio fills in the file name late
    if het_luot(tr): bo([str(x['ep'])]); raise HetLuot
    mt = tr.locator('#description-textarea #textbox').first
    td.fill(x['title']); mt.fill(x['description']); tr.wait_for_timeout(800)
    if td.inner_text().strip() != x['title']: raise Dung('Tieu de bi sai.')
    tr.locator('[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').first.click()
    ma = ''
    a = tr.locator('ytcp-video-info a').first
    try: ma = (a.get_attribute('href', timeout=60000) or '').rstrip('/').split('/')[-1]
    except Het: pass
    if ma: ghi(x['ep'], youtube=ma)
    them = tr.locator('ytcp-video-metadata-editor #toggle-button').first
    if them.count(): them.click(); tr.wait_for_timeout(800)
    ai = tr.locator('[name=VIDEO_HAS_ALTERED_CONTENT_NO]').first
    if ai.count(): ai.click()
    lich_o = tr.locator('#second-container-expand-button, #schedule-radio-button').first
    for _ in range(4):
        if lich_o.is_visible(): break
        tr.locator('#next-button').first.click(); tr.wait_for_timeout(1800)
    if not lich_o.is_visible(): raise Dung('Khong toi duoc buoc Che do hien thi.')
    lich_o.click(); tr.wait_for_timeout(1000)
    nut = tr.locator('#datepicker-trigger').first
    mau = gia_tri(nut); nut.click()
    on = tr.locator('ytcp-date-picker input').first
    on.wait_for(state='visible', timeout=15000); on.fill(viet_ngay(d, gia_tri(on) or mau)); on.press('Enter'); tr.wait_for_timeout(1000)
    og = tr.locator('#time-of-day-container input, ytcp-datetime-picker form input').first
    og.click(); og.fill(viet_gio(d, gia_tri(og))); og.press('Enter'); tr.wait_for_timeout(1000)
    ng, gi = gia_tri(nut), gia_tri(og)
    if doc_ngay(ng) != (d.year, d.month, d.day) or doc_gio(gi) != (d.hour, d.minute):
        raise Dung(f'Ngay gio tren YouTube la "{ng} {gi}", khac lich {d:%d/%m/%Y %H:%M}. Khong bam hen lich.')
    print('  dang cho tai len xong...', flush=True)
    het = time.time() + 3600
    while tr.locator('ytcp-video-upload-progress[uploading]').count():
        if time.time() > het: raise Dung('Tai len qua 1 gio chua xong.')
        tr.wait_for_timeout(2000)
    xong = tr.locator('#done-button').first
    tr.wait_for_function("()=>{const b=document.querySelector('#done-button');return b&&!b.hasAttribute('disabled')&&b.getAttribute('aria-disabled')!='true'}", timeout=120000)
    ghi(x['ep'], gio=x['publishAt'])
    xong.click()
    for _ in range(40):                           # Studio shows a "scheduled" box over the upload window
        if tr.evaluate(BANG_XONG) or not nut.is_visible(): break
        tr.wait_for_timeout(1000)
    else:
        if not da_hen(tr, ma): raise Dung('Da bam hen lich nhung YouTube chua xac nhan.')
    tr.wait_for_timeout(1500)
    try: tr.locator(', '.join(f'{b} {c}' for b in BANG for c in ('#close-button', '#close-icon-button'))).first.click(timeout=4000)
    except Exception: tr.keyboard.press('Escape')
    tr.wait_for_timeout(1500)
    ghi(x['ep'], trang_thai='da hen', gio=x['publishAt'], youtube=ma)
    print(f"  da hen {d:%d/%m %H:%M} gio Han  https://youtu.be/{ma}", flush=True)
def trinh_duyet():
    """path of the bot's browser. Edge is not used: Windows hands the bot's window to the Edge that is already open"""
    if os.environ.get('TRINH_DUYET_EXE'): return os.environ['TRINH_DUYET_EXE']
    for v in ('%ProgramFiles%', '%ProgramFiles(x86)%', '%LocalAppData%'):
        e = os.path.expandvars(v+r'\Google\Chrome\Application\chrome.exe')
        if os.path.exists(e): return e
    with sync_playwright() as p: e = p.chromium.executable_path
    if not os.path.exists(e):
        print('Dang tai trinh duyet rieng cho bot (chi lan dau)...', flush=True)
        subprocess.run([sys.executable, '-m', 'playwright', 'install', '--no-shell', 'chromium'])
    if not os.path.exists(e): raise SystemExit('Khong tai duoc trinh duyet cho bot. Xem mang roi chay lai.')
    return e
def dong_cu():
    """close a leftover browser that still holds the bot's own profile; no other window is touched"""
    if os.name != 'nt': return
    lenh = '''$h=$env:HOSO_BOT
function T{@(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'"|?{$_.CommandLine -and $_.CommandLine.Contains($h) -and -not $_.CommandLine.Contains('--type=')})}
$p=T; if($p.Count){'Dong trinh duyet cu cua bot...'; $p|%{taskkill /PID $_.ProcessId 2>&1|Out-Null}
for($i=0;$i -lt 8 -and (T).Count;$i++){Start-Sleep 1}
T|%{Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue}; Start-Sleep 2}'''
    try: subprocess.run(['powershell', '-NoProfile', '-Command', lenh], env={**os.environ, 'HOSO_BOT': str(HOSO)}, timeout=60)
    except Exception as e: print('Khong tu dong duoc trinh duyet cu:', e)
def dang_nhap():
    e = trinh_duyet(); dong_cu()
    print('\n>>> Mot cua so trinh duyet RIENG CUA BOT vua mo.\n>>> 1. Dang nhap Google, chon kenh Camcha Daily, cho thay trang YouTube Studio.\n>>> 2. DONG cua so do lai. Bot se tu chay tiep.\n', flush=True)
    subprocess.run([e, f'--user-data-dir={HOSO}', '--no-first-run', '--no-default-browser-check', '--disable-background-mode', f"{GOC}/channel/{C['kenh']}"])
    dong_cu(); DA_VAO.write_text('ok')
def tu_chay():
    """Windows task: every day at 20:00, or as soon as the PC is on again after a missed run"""
    lenh = '''$ErrorActionPreference='Stop'
$a=New-ScheduledTaskAction -Execute 'cmd.exe' -Argument ('/c ""'+$env:BOT+'""')
$t=New-ScheduledTaskTrigger -Daily -At 20:00
$s=New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 6)
Register-ScheduledTask -TaskName CamchaDaily -Action $a -Trigger $t -Settings $s -Force | Out-Null'''
    k = subprocess.run(['powershell', '-NoProfile', '-Command', lenh], env={**os.environ, 'BOT': str(G/'chay_ngam.bat')}).returncode
    print('KHONG cai duoc lich tu chay.' if k else 'Da cai: bot tu chay 20:00 moi ngay. Neu luc do may tat, bot chay khi may bat lai.'); sys.exit(k)
def main():
    if '--dang-nhap' in sys.argv: return dang_nhap()
    if '--tu-chay' in sys.argv: return tu_chay()
    n = nhat_ky(); co = {str(x['ep']) for x in lich()}   # episodes taken out of the schedule are ignored
    do = [k for k, v in n.items() if v.get('trang_thai') == 'dang do' and k in co]
    if '--lam-lai' in sys.argv:
        if not do: print('Khong co tap nao dang do.'); return
        print('Tap dang do:', ', '.join(do)); print('Mo YouTube Studio, XOA ban nhap cua tap do truoc.')
        if input('Da xoa ban nhap, go "roi" de cho bot dang lai: ').strip().lower() == 'roi': bo(do); print('Xong. Chay lai file so 3.')
        return
    if not do and not any(tep(x).exists() for x in con_lai()): print('Khong co video nao can dang.'); return
    if not DA_VAO.exists():
        if not sys.stdout.isatty() and not os.environ.get('AN'): raise SystemExit('Bot chua dang nhap YouTube: chay BAM_FILE_NAY.bat.')
        if not os.environ.get('AN'): dang_nhap()
    exe = trinh_duyet(); dong_cu()
    with sync_playwright() as p:
        k = dict(executable_path=exe, headless=bool(os.environ.get('AN')), timezone_id='Asia/Seoul', viewport={'width': 1360, 'height': 900})
        try: t = p.chromium.launch_persistent_context(str(HOSO), **k)
        except Exception as e:
            print('KHONG MO DUOC TRINH DUYET CUA BOT.\n' + str(e)[:200] + '\n...\n' + '\n'.join(l for l in str(e).splitlines() if '[err]' in l or '[out]' in l or 'exit' in l)[-600:]); sys.exit(1)
        tr = t.pages[0] if t.pages else t.new_page()
        tr.on('dialog', lambda h: h.accept())
        if do: xem_lai(tr, do)
        now = datetime.now(KST); ds = []
        for x in con_lai():
            if not tep(x).exists(): print(f"Bo qua tap {x['ep']}: chua co video tren may.")
            else: ds.append(x)
        ds = xep_lai(ds, now)
        if '--thu' in sys.argv: ds = ds[:1]
        if not ds: print('Khong co video nao can dang.'); t.close(); return
        for i, x in enumerate(ds):
            print(f"[{i+1}/{len(ds)}] tap {x['ep']}: {x['title']}", flush=True)
            try: dang(tr, x)
            except HetLuot:
                print(f'YouTube het luot tai hom nay. Con {len(ds)-i} video, lan chay sau se hen tiep.'); t.close(); return
            except Exception as e:
                ANH.mkdir(exist_ok=True); a = ANH/f"tap{x['ep']}_{datetime.now():%m%d_%H%M%S}.png"
                try: tr.screenshot(path=str(a))
                except Exception: pass
                print(f'DUNG LAI: {e}\nAnh man hinh: {a}'); t.close(); sys.exit(1)
            if i < len(ds)-1: tr.wait_for_timeout(C['nghi_giay']*1000)
        t.close(); print(f'Xong, da hen {len(ds)} video.')
if __name__ == '__main__': main()
