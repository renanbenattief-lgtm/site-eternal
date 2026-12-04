#!/usr/bin/env python3
"""Monta a prévia do site para aprovação (página única por arquivo, sem depender de pastas).

Uso:  python3 tools/build_preview.py [pasta-de-saida]      (padrão: ../previa-eternal)

O que faz com cada página (index, escritorio, portfolio):
  - coloca o CSS dentro da página, com as fontes embutidas;
  - coloca os scripts dentro da página (na inicial, a cidade 3D vai junto, no fim);
  - troca os endereços do site (/escritorio, /portfolio, /#secao) por arquivos (escritorio.html...).
A inicial sai como "miolo" (sem <html>/<body>), que é como a prévia publicada espera.
Imagens, vídeos e sons continuam em assets/ e são publicados à parte (só quando mudam).
Nada aqui vai para o site no ar: a pasta tools fica fora da publicação (.vercelignore).
"""
import base64
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT.parent / 'previa-eternal'
PAGES = {'index.html': 'index.html', 'escritorio.html': 'escritorio.html', 'portfolio.html': 'portfolio.html'}
ROUTES = {'/': 'index.html', '/escritorio': 'escritorio.html', '/portfolio': 'portfolio.html'}


def css_inline(path: Path) -> str:
    css = path.read_text(encoding='utf-8')

    def font(m):
        f = (path.parent / m.group(1)).resolve()
        return 'url("data:font/woff2;base64,' + base64.b64encode(f.read_bytes()).decode() + '")'

    css = re.sub(r'url\("(\.\./fonts/[^"]+\.woff2)"\)', font, css)
    # o CSS passa a morar dentro da página: os caminhos deixam de ser relativos à pasta css
    css = css.replace('url("../img/', 'url("assets/img/')
    assert '../' not in re.sub(r'data:[^")]+', '', css), 'sobrou caminho relativo no CSS de ' + path.name
    return css


def js_inline(path: Path) -> str:
    js = path.read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>/* ' + path.relative_to(ROOT).as_posix() + ' */\n' + js + '\n</script>'


def routes(html: str) -> str:
    def swap(m):
        url = m.group(2)
        path, _, frag = url.partition('#')
        if path in ROUTES:
            return m.group(1) + ROUTES[path] + ('#' + frag if frag else '') + '"'
        return m.group(0)

    return re.sub(r'(href=")(/[^"]*)"', swap, html)


def build(name: str) -> str:
    html = (ROOT / name).read_text(encoding='utf-8')
    html = re.sub(r'<link rel="preload"[^>]*as="font"[^>]*>\n?', '', html)
    styles = []

    def take_css(m):
        styles.append(css_inline(ROOT / m.group(1)))
        return '\x00CSS\x00' if len(styles) == 1 else ''

    html = re.sub(r'<link rel="stylesheet" href="(assets/css/[^"?]+)(?:\?v=[0-9a-f]+)?">\n?', take_css, html)
    html = html.replace('\x00CSS\x00', '<style>\n' + '\n'.join(styles) + '\n</style>\n')
    html = re.sub(r'<script src="(assets/js/[^"?]+)(?:\?v=[0-9a-f]+)?"></script>', lambda m: js_inline(ROOT / m.group(1)), html)
    html = re.sub(r'(data-src="assets/js/[^"?]+)\?v=[0-9a-f]+"', r'\1"', html)
    html = routes(html)
    assert 'rel="stylesheet"' not in html and '<script src=' not in html, 'sobrou arquivo externo em ' + name
    assert not re.search(r'href="/(?!/)', html), 'sobrou endereço do site em ' + name
    return html


def fragment(html: str) -> str:
    """A página inicial vira o miolo que a prévia embrulha: estilos, conteúdo e scripts."""
    style = re.search(r'<style>.*?</style>', html, re.S).group(0)
    body = re.search(r'<body[^>]*>(.*)</body>', html, re.S).group(1)
    cls = re.search(r'<body class="([^"]*)"', html).group(1)
    assert cls == 'is-loading', cls
    head = ('<meta charset="utf-8">\n<title>Site da ETERNAL</title>\n'
            '<meta name="claude:viewport-fit-sides" content="cover">\n'
            '<meta name="description" content="Prévia do site da ETERNAL, agência de posicionamento e presença digital.">\n')
    boot = "<script>document.documentElement.classList.add('js');if(document.body)document.body.classList.add('is-loading');</script>\n"
    city = js_inline(ROOT / 'assets/js/city.js')
    return head + style + '\n' + boot + body.rstrip() + '\n\n' + city + '\n'


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for src, dst in PAGES.items():
        html = build(src)
        if src == 'index.html':
            html = fragment(html)
        (OUT / dst).write_text(html, encoding='utf-8')
        print(f'{dst:18} {len(html.encode()) / 1024:7.0f} KB')
    print('prévia montada em', OUT)


if __name__ == '__main__':
    main()
