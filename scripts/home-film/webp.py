# PNG из out/ → webp двух размеров. python3 webp.py <public/home/film>
import sys, glob, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
dst = sys.argv[1]
for f in 'dm': os.makedirs(f'{dst}/{f}', exist_ok=True)
def one(p):
    n = os.path.basename(p)[:-4]
    if len(n) != 3 or not n.isdigit(): return 0
    im = Image.open(p).convert('RGBA'); key = int(n) % 32 == 0; s = 0
    for f, w, q in (('d', 1280 if key else 1080, 86 if key else 74), ('m', 720, 80 if key else 70)):
        o = f'{dst}/{f}/{n}.webp'; im.resize((w, round(w/1.2)), Image.LANCZOS).save(o, 'WEBP', quality=q, alpha_quality=85, method=5); s += os.path.getsize(o)
    return s
with ThreadPoolExecutor(4) as ex: print(round(sum(ex.map(one, sorted(glob.glob('out/*.png'))))/1e6, 2), 'MB')
