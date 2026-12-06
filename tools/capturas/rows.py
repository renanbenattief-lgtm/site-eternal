"""Mostra as colunas (Row) de tabelas no types.ts do Supabase. uso: rows.py <types.ts> tabela..."""
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
for t in sys.argv[2:]:
    m = re.search(r'\n\s{6}%s: \{\s*Row: \{(.*?)\n\s{8}\}' % re.escape(t), s, re.S)
    if not m: print('##', t, ': (não achei)'); continue
    cols = re.findall(r'\n\s+([a-z_0-9]+)(\??): ([^\n]+)', m.group(1))
    print('##', t, ':', ', '.join('%s:%s' % (c, ty.strip().replace('Database["public"]["Enums"]', 'E').replace(' | null', '?')) for c, q, ty in cols))
    
enums = re.search(r'Enums: \{(.*?)\n    \}', s, re.S)
if enums and '--enums' in sys.argv: print('ENUMS:', ' '.join(enums.group(1).split())[:1800])
