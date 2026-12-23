# Downloads only the Noto Emoji pictures the app uses (Google, SIL Open Font License 1.1).
import json, glob, os, sys, urllib.request, concurrent.futures as cf
es=set(sys.argv[1:])
for f in glob.glob('tools/emojis-*.json'): es|=set(json.load(open(f,encoding='utf8')))
os.makedirs('web/img/e',exist_ok=True)
def name(e): return '_'.join('%x'%ord(c) for c in e if ord(c)!=0xfe0f)
def get(e):
    n=name(e); out=f'web/img/e/{n}.svg'
    if os.path.exists(out): return None
    pad='_'.join(p.zfill(4) for p in n.split('_'))
    for u in (f'2D/svg/emoji_u{pad}.svg',):
        try:
            d=urllib.request.urlopen('https://raw.githubusercontent.com/googlefonts/noto-emoji/main/'+u,timeout=20).read(); open(out,'wb').write(d); return None
        except Exception as x: err=str(x)
    return (e,pad,err)
with cf.ThreadPoolExecutor(12) as ex: bad=[r for r in ex.map(get,sorted(es)) if r]
print(len(es),'pictures; failed:',bad)
