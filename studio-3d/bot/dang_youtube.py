# bot 2: schedule the downloaded episodes in YouTube Studio, using the user's own signed-in Edge profile
#   python dang_youtube.py --dang-nhap   open the bot's browser so the user can sign in by hand (once)
#   python dang_youtube.py --thu         one video only
#   python dang_youtube.py --lam-lai     forget an interrupted episode after its draft was deleted
#   python dang_youtube.py               up to "moi_lan" videos
import os, re, subprocess, sys, time
from datetime import datetime, timedelta
from playwright.sync_api import sync_playwright, TimeoutError as Het
from chung import C, G, KST, bo, con_lai, ghi, nhat_ky, tep
HOSO = G/'ho_so_trinh_duyet'; ANH = G/'anh_loi'
GOC = os.environ.get('STUDIO_GOC', 'https://studio.youtube.com')
THANG = {m: i+1 for i, m in enumerate('jan feb mar apr may jun jul aug sep oct nov dec'.split())}
class Dung(Exception): pass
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
def dang(tr, x):
    d = datetime.fromisoformat(x['publishAt']).astimezone(KST)
    tr.goto(f"{GOC}/channel/{C['kenh']}/videos/upload?d=ud", wait_until='domcontentloaded')
    o = tr.locator('input[type=file]').first
    try: o.wait_for(state='attached', timeout=60000)
    except Het: raise Dung('Khong thay khung tai video. Co the chua dang nhap: chay 1_dang_nhap.bat')
    if C['kenh'] not in tr.url: raise Dung('Dang mo sai kenh YouTube. Chay 1_dang_nhap.bat va chon dung kenh Camcha Daily.')
    o.set_input_files(str(tep(x)))
    td = tr.locator('#title-textarea #textbox').first
    try: td.wait_for(state='visible', timeout=120000)
    except Het: raise Dung('YouTube khong nhan video. Co the da het luot tai trong ngay.')
    ghi(x['ep'], trang_thai='dang do', tieu_de=x['title'])
    tr.wait_for_timeout(2500)                     # Studio fills in the file name late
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
    xong.click()
    try: tr.locator('#datepicker-trigger').first.wait_for(state='hidden', timeout=60000)
    except Het: raise Dung('Da bam hen lich nhung YouTube chua xac nhan.')
    tr.wait_for_timeout(2500)
    ghi(x['ep'], trang_thai='da hen', gio=x['publishAt'], youtube=ma)
    print(f"  da hen {d:%d/%m %H:%M} gio Han  https://youtu.be/{ma}", flush=True)
def dong_edge_cu():
    """close a leftover Edge that still holds the bot's own profile; the user's normal Edge is not touched"""
    if os.name != 'nt': return
    lenh = '''$h=$env:HOSO_BOT
function T{@(Get-CimInstance Win32_Process -Filter "Name='msedge.exe'"|?{$_.CommandLine -and $_.CommandLine.Contains($h) -and -not $_.CommandLine.Contains('--type=')})}
$p=T; if($p.Count){'Dong Edge cu cua bot...'; $p|%{taskkill /PID $_.ProcessId 2>&1|Out-Null}
for($i=0;$i -lt 8 -and (T).Count;$i++){Start-Sleep 1}
T|%{Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue}; Start-Sleep 2}'''
    try: subprocess.run(['powershell', '-NoProfile', '-Command', lenh], env={**os.environ, 'HOSO_BOT': str(HOSO)}, timeout=60)
    except Exception as e: print('Khong tu dong duoc Edge cu:', e)
def dang_nhap():
    e = next((p for p in (os.path.expandvars(v+r'\Microsoft\Edge\Application\msedge.exe') for v in ('%ProgramFiles(x86)%', '%ProgramFiles%', '%LocalAppData%')) if os.path.exists(p)), None)
    if not e: raise SystemExit('Khong tim thay Microsoft Edge.')
    print('Dang nhap YouTube trong cua so vua mo, chon kenh Camcha Daily, roi DONG cua so do lai.')
    dong_edge_cu()
    subprocess.run([e, f'--user-data-dir={HOSO}', '--no-first-run', '--disable-background-mode', f"{GOC}/channel/{C['kenh']}"])
def main():
    if '--dang-nhap' in sys.argv: return dang_nhap()
    n = nhat_ky(); do = [k for k, v in n.items() if v.get('trang_thai') == 'dang do']
    if '--lam-lai' in sys.argv:
        if not do: print('Khong co tap nao dang do.'); return
        print('Tap dang do:', ', '.join(do)); print('Mo YouTube Studio, XOA ban nhap cua tap do truoc.')
        if input('Da xoa ban nhap, go "roi" de cho bot dang lai: ').strip().lower() == 'roi': bo(do); print('Xong. Chay lai file so 3.')
        return
    if do: raise SystemExit(f"Tap {', '.join(do)} lan truoc bi dung giua chung. Chay 5_lam_lai_tap_loi.bat.")
    now = datetime.now(KST); ds = []
    for x in con_lai():
        if datetime.fromisoformat(x['publishAt']) < now + timedelta(minutes=45): print(f"Bo qua tap {x['ep']}: da qua gio dang.")
        elif not tep(x).exists(): print(f"Bo qua tap {x['ep']}: chua co video tren may.")
        else: ds.append(x)
    ds = ds[:1 if '--thu' in sys.argv else C['moi_lan']]
    if not ds: print('Khong co video nao can dang.'); return
    with sync_playwright() as p:
        k = dict(headless=bool(os.environ.get('AN')), timezone_id='Asia/Seoul', viewport={'width': 1360, 'height': 900})
        if os.environ.get('TRINH_DUYET_EXE'): k['executable_path'] = os.environ['TRINH_DUYET_EXE']
        elif C['trinh_duyet']: k['channel'] = C['trinh_duyet']
        dong_edge_cu()
        try: t = p.chromium.launch_persistent_context(str(HOSO), **k)
        except Exception as e:
            print('KHONG MO DUOC EDGE. Dong het cua so Edge roi chay lai. Neu van loi, khoi dong lai may.\n' + str(e)[:300]); sys.exit(1)
        tr = t.pages[0] if t.pages else t.new_page()
        tr.on('dialog', lambda h: h.accept())
        for i, x in enumerate(ds):
            print(f"[{i+1}/{len(ds)}] tap {x['ep']}: {x['title']}", flush=True)
            try: dang(tr, x)
            except Exception as e:
                ANH.mkdir(exist_ok=True); a = ANH/f"tap{x['ep']}_{datetime.now():%m%d_%H%M%S}.png"
                try: tr.screenshot(path=str(a))
                except Exception: pass
                print(f'DUNG LAI: {e}\nAnh man hinh: {a}'); t.close(); sys.exit(1)
            if i < len(ds)-1: tr.wait_for_timeout(C['nghi_giay']*1000)
        t.close(); print(f'Xong, da hen {len(ds)} video.')
if __name__ == '__main__': main()
