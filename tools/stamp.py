#!/usr/bin/env python3
"""Atualiza o ?v=... dos arquivos locais (css/js) nas páginas, pelo conteúdo de cada arquivo.
Rode antes de publicar:  python3 tools/stamp.py"""
import hashlib, re
from pathlib import Path
root = Path(__file__).resolve().parent.parent
for page in sorted(root.glob('*.html')):
    html = page.read_text()
    def sub(m):
        path = root / m.group(2)
        if not path.is_file():
            return m.group(0)
        h = hashlib.sha1(path.read_bytes()).hexdigest()[:8]
        return f'{m.group(1)}{m.group(2)}?v={h}"'
    new = re.sub(r'((?:href|src)=")(assets/[^"?#]+\.(?:css|js))\?v=[0-9a-f]+"', sub, html)
    if new != html:
        page.write_text(new)
        print('atualizado:', page.name)
