"""Fixa no package.json (só localmente) as versões exatas do bun.lock para os pacotes do framework.
uso: pin.py <pasta-do-projeto>"""
import json, re, sys, os
d = sys.argv[1]
lock = open(os.path.join(d, 'bun.lock'), encoding='utf-8').read()
lock = re.sub(r',(\s*[}\]])', r'\1', lock)  # bun.lock é JSON com vírgulas sobrando
L = json.loads(lock)
pk = json.load(open(os.path.join(d, 'package.json'), encoding='utf-8'))
ov = {}
for key, val in L['packages'].items():
    if '/' in key and not key.startswith('@'): continue
    if key.startswith('@') and key.count('/') > 1: continue
    name, _, ver = val[0].rpartition('@')
    if name != key: continue
    if re.match(r'^(@tanstack/|@lovable\.dev/|@supabase/|vite$|@vitejs/|iceberg-js$|h3$|srvx$)', name): ov[name] = ver
for sec in ('dependencies', 'devDependencies'):
    for n in list(pk.get(sec, {})):
        if n in ov: pk[sec][n] = ov[n]
pk['overrides'] = {n: v for n, v in ov.items() if n not in pk.get('dependencies', {}) and n not in pk.get('devDependencies', {})}
json.dump(pk, open(os.path.join(d, 'package.json'), 'w', encoding='utf-8'), indent=2)
print(len(ov), 'pacotes fixados:', ', '.join(f'{k}@{v}' for k, v in list(ov.items())[:8]), '...')
