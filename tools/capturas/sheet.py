import sys, glob
from PIL import Image, ImageDraw
# uso: sheet.py <saida> <largura-celula> <colunas> arquivos...
out, w, cols = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); names = sys.argv[4:]
ims = []
for n in names:
    im = Image.open(n).convert('RGB'); im = im.resize((w, int(im.height * w / im.width)))
    d = ImageDraw.Draw(im); t = n.split('/')[-1]; d.rectangle([0, 0, 9 * len(t) + 8, 16], fill=(0, 0, 0)); d.text((4, 2), t, fill=(255, 255, 0)); ims.append(im)
h = max(i.height for i in ims); rows = (len(ims) + cols - 1) // cols
s = Image.new('RGB', (cols * w + 6 * (cols - 1), rows * h + 6 * (rows - 1)), (90, 90, 90))
for k, im in enumerate(ims): s.paste(im, ((k % cols) * (w + 6), (k // cols) * (h + 6)))
s.save(out, quality=80); print(out, s.size)
