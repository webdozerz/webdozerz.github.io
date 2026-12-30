# python3 webp.py <папка рендера> <куда>: <папка>/out/*.png -> <куда>/*.webp с прозрачностью
import os, sys
from PIL import Image

src, dst = os.path.join(sys.argv[1], 'out'), sys.argv[2]
os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    if f.endswith('.png'):
        im = Image.open(os.path.join(src, f)).convert('RGBA')
        im.save(os.path.join(dst, f[:-4] + '.webp'), quality=88, alpha_quality=92, method=6)
        print(f, im.size)
