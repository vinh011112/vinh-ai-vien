# bot 1: download finished episodes into ./video
import json, shutil, subprocess, urllib.request
from pathlib import Path
from chung import C, G, con_lai, tep
def la_mp4(p):
    with open(p, 'rb') as f: return f.read(8)[4:8] == b'ftyp'
def main():
    ds = [x for x in con_lai() if not tep(x).exists()]
    if not ds: print('Da co du video tren may.'); return
    lk = json.loads((G/'links.json').read_text(encoding='utf-8')) if (G/'links.json').exists() else {}
    kho = G/'kho'
    if C['kho_git']:
        try: loi = subprocess.run(['git', '-C', str(kho), 'pull', '--ff-only'] if kho.exists() else ['git', 'clone', '--depth', '1', C['kho_git'], str(kho)]).returncode
        except FileNotFoundError: loi = 1; print('May chua co Git: cai tai git-scm.com roi chay lai.')
        if loi: print('Khong lay duoc kho git, thu cac nguon khac.')
    thieu = []
    for x in ds:
        p = tep(x); tam = p.with_suffix('.tam'); ok = False
        for n in (kho/p.name, Path.home()/'Downloads'/p.name):
            if n.exists() and la_mp4(n): shutil.copyfile(n, tam); ok = True; break
        l = lk.get(p.name)
        if not ok and l:
            print(f"Dang tai tap {x['ep']}  {p.name}  {l['size']/1e6:.0f} MB", flush=True)
            try:
                with urllib.request.urlopen(l['url'], timeout=60) as r, open(tam, 'wb') as f: shutil.copyfileobj(r, f, 1 << 20)
                ok = tam.stat().st_size == l['size'] and la_mp4(tam)
            except Exception as e: print('  loi:', e)
        if ok: tam.replace(p); print('  xong', p.name)
        else: tam.unlink(missing_ok=True); thieu.append(p.name)
    print(f'Tai xong {len(ds)-len(thieu)}/{len(ds)} video.')
    if thieu: print('Chua co:', ', '.join(thieu))
if __name__ == '__main__': main()
