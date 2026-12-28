# shared helpers for the two bots
import json, os, sys, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
for s in (sys.stdout, sys.stderr):
    try: s.reconfigure(encoding='utf-8')
    except Exception: pass
G = Path(__file__).resolve().parent
KST = timezone(timedelta(hours=9))
C = json.loads((G/'config.json').read_text(encoding='utf-8'))
VIDEO = G/'video'; VIDEO.mkdir(exist_ok=True)
LOG = G/'da_dang.json'
def lich():
    """newest schedule from GitHub; last good copy when offline"""
    ban = G/'lich_dang.json'
    try:
        u = C['lich']
        t = urllib.request.urlopen(u, timeout=30).read().decode('utf-8') if u.startswith('http') else Path(u).read_text(encoding='utf-8')
        d = json.loads(t); ban.write_text(t, encoding='utf-8')
    except Exception as e:
        if not ban.exists(): raise SystemExit(f'Khong tai duoc lich dang: {e}')
        print('Khong tai duoc lich moi, dung ban da luu.'); d = json.loads(ban.read_text(encoding='utf-8'))
    return sorted(d, key=lambda x: x['publishAt'])
def nhat_ky(): return json.loads(LOG.read_text(encoding='utf-8')) if LOG.exists() else {}
def ghi(ep, **k):
    d = nhat_ky(); d.setdefault(str(ep), {}).update(k, luc=datetime.now(KST).isoformat(timespec='seconds')); luu(d)
def bo(eps): luu({k: v for k, v in nhat_ky().items() if k not in eps})
def luu(d):
    t = LOG.with_suffix('.tmp'); t.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8'); os.replace(t, LOG)
def con_lai():
    """episodes not on YouTube yet, by publish time"""
    n = nhat_ky()
    return [x for x in lich() if x['state'] != 'scheduled' and str(x['ep']) not in n]
def tep(x): return VIDEO/Path(x['file']).name
