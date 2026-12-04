#!/usr/bin/env python3
"""Servidor local que imita a Vercel (cleanUrls): /portfolio abre portfolio.html.
Uso: python3 tools/serve.py [porta]"""
import http.server, os, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
os.chdir(root)
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        clean = path.split('?')[0].split('#')[0]
        if clean != '/' and '.' not in clean.rsplit('/', 1)[-1] and (root / (clean.strip('/') + '.html')).is_file():
            path = clean + '.html'
        return super().translate_path(path)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8765), H).serve_forever()
