"""Fecha uma captura: aplica borrões por região (marca em foto) e salva em WebP 1440x900.
uso: finish.py <entrada.png> <saida.webp> [x1,y1,x2,y2 ...]"""
import sys
from PIL import Image, ImageFilter
src, dst, boxes = sys.argv[1], sys.argv[2], sys.argv[3:]
im = Image.open(src).convert('RGB')
for b in boxes:
    x1, y1, x2, y2 = [int(v) for v in b.split(',')]
    reg = im.crop((x1, y1, x2, y2)).filter(ImageFilter.GaussianBlur(max(8, (y2 - y1) // 5)))
    mask = Image.new('L', reg.size, 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, reg.size[0] - 1, reg.size[1] - 1], radius=10, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(6))
    im.paste(reg, (x1, y1), mask)
if im.size != (1440, 900): im = im.resize((1440, 900), Image.LANCZOS)
im.save(dst, 'WEBP', quality=80, method=6)
import os; print(dst.split('/')[-1], os.path.getsize(dst) // 1024, 'KB')
