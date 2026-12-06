// Dados de exemplo do CRM: leads, lojistas e assinaturas inventados (nomes e telefones fictícios).
const U = '11111111-1111-4111-8111-111111111111';
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; const pick = (a) => a[Math.floor(rnd() * a.length)];
const now = new Date(); const day = (n, h = 10) => { const d = new Date(now); d.setDate(d.getDate() + n); d.setHours(h, Math.floor(rnd() * 59), 0, 0); return d.toISOString(); };
const id = (p, n) => `${p}0000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const CID = [['Curitiba', 'PR', -25.43, -49.27], ['São Paulo', 'SP', -23.55, -46.63], ['Campinas', 'SP', -22.91, -47.06], ['Rio de Janeiro', 'RJ', -22.91, -43.17], ['Belo Horizonte', 'MG', -19.92, -43.94], ['Uberlândia', 'MG', -18.92, -48.28], ['Porto Alegre', 'RS', -30.03, -51.23], ['Caxias do Sul', 'RS', -29.17, -51.18], ['Florianópolis', 'SC', -27.59, -48.55], ['Joinville', 'SC', -26.3, -48.85], ['Goiânia', 'GO', -16.68, -49.26], ['Brasília', 'DF', -15.79, -47.88], ['Salvador', 'BA', -12.97, -38.5], ['Recife', 'PE', -8.05, -34.88], ['Fortaleza', 'CE', -3.73, -38.52], ['Cuiabá', 'MT', -15.6, -56.1], ['Campo Grande', 'MS', -20.45, -54.62], ['Londrina', 'PR', -23.31, -51.16], ['Maringá', 'PR', -23.42, -51.94], ['Ribeirão Preto', 'SP', -21.18, -47.81], ['Vitória', 'ES', -20.32, -40.34], ['Manaus', 'AM', -3.12, -60.02], ['Belém', 'PA', -1.46, -48.5], ['Natal', 'RN', -5.79, -35.21]];
const PN = ['Marcos', 'Luciana', 'Rafael', 'Patrícia', 'Diego', 'Fernanda', 'Gustavo', 'Juliana', 'André', 'Camila', 'Rogério', 'Tatiane', 'Bruno', 'Simone', 'Thiago', 'Aline', 'Fábio', 'Renata', 'Leandro', 'Vanessa'];
const SN = ['Pereira', 'Almeida', 'Souza', 'Carvalho', 'Ribeiro', 'Martins', 'Barbosa', 'Rocha', 'Teixeira', 'Moreira', 'Cardoso', 'Nogueira'];
const EA = ['Baterias', 'Auto Elétrica', 'Casa das Baterias', 'Central de Baterias', 'Ponto da Bateria', 'Disk Baterias', 'Energia Automotiva', 'Bateria Fácil'];
const EB = ['Avenida', 'do Trevo', 'Dois Irmãos', 'Boa Vista', 'Santa Rita', 'do Vale', 'Primavera', 'Novo Horizonte', 'da Praça', 'Alto da Serra', 'Bandeirantes', 'Ipê'];
const fone = (i) => `(${40 + (i % 50)}) 99999-${String(1000 + i * 7).slice(-4)}`;
const pessoa = () => pick(PN) + ' ' + pick(SN); const loja = () => pick(EA) + ' ' + pick(EB);
const ST = ['novo', 'novo', 'novo', 'tentando_contato', 'tentando_contato', 'contato_feito', 'contato_feito', 'negociacao', 'negociacao', 'fechou_assinatura', 'nao_converteu'];
const leads = Array.from({ length: 68 }, (_, i) => { const c = CID[Math.floor(rnd() * CID.length)]; const status = ST[i % ST.length];
  return { id: id('a', i + 1), nome: pessoa(), empresa: loja(), cidade: c[0], uf: c[1], lat: c[2] + (rnd() - 0.5) * 0.3, lng: c[3] + (rnd() - 0.5) * 0.3, whatsapp: fone(i), email: null, cnpj_cpf: null, idade: null,
    origem: pick(['facebook_ads', 'facebook_ads', 'facebook_ads', 'google_ads', 'indicacao', 'organico']), campanha: pick(['Lojistas · Sul', 'Lojistas · Sudeste', 'Lojistas · Brasil', null]), status,
    motivo_perda: status === 'nao_converteu' ? 'Sem interesse no momento' : null, motivo_perda_detalhe: null, observacoes: null, proximo_contato: ['contato_feito', 'negociacao'].includes(status) ? day(1 + (i % 6)) : null,
    responsavel_id: null, converted_to_lojista_id: null, created_by: U, created_at: day(-(i % 40) - 1), updated_at: day(-(i % 9)) }; });
const lojistas = Array.from({ length: 24 }, (_, i) => { const c = CID[i % CID.length]; const status = i % 9 === 8 ? 'cancelado' : i % 11 === 10 ? 'inadimplente' : 'ativo';
  return { id: id('b', i + 1), nome: pessoa(), empresa: loja(), cidade: c[0], uf: c[1], lat: c[2], lng: c[3], whatsapp: fone(100 + i), email: null, cnpj_cpf: null, idade: null, link_loja: null, origem: 'facebook_ads', campanha: null, status, observacoes: null, converted_from_lead_id: null, created_by: U, created_at: day(-300 + i * 9), updated_at: day(-i) }; });
const PL = [['mensal', 149], ['trimestral', 399], ['anual', 1490]];
const assinaturas = lojistas.map((l, i) => { const [plano, valor] = PL[i % 3]; return { id: id('c', i + 1), lojista_id: l.id, lojista: { id: l.id, nome: l.nome, empresa: l.empresa }, plano, valor, status: l.status, data_inicio: day(-300 + i * 9).slice(0, 10), data_cancelamento: l.status === 'cancelado' ? day(-20).slice(0, 10) : null, created_at: day(-300 + i * 9), updated_at: day(-i) }; });
const mes = (k) => { const d = new Date(now.getFullYear(), now.getMonth() - k, 1); return d.toISOString().slice(0, 10); };
const perf = lojistas.flatMap((l, i) => [0, 1, 2, 3, 4, 5].map((k) => ({ id: id('d', i * 10 + k), lojista_id: l.id, lojista: { id: l.id, nome: l.nome, empresa: l.empresa, cidade: l.cidade, uf: l.uf, status: l.status }, mes_referencia: mes(k), visualizacoes: 180 + Math.floor(rnd() * 900), cliques_whatsapp: 4 + Math.floor(rnd() * 60), data_source: 'manual', created_at: day(-k * 30), updated_at: day(-k * 30) })));
module.exports = {
  user: { id: U, email: 'equipe@exemplo.com.br', user_metadata: { full_name: 'Equipe Comercial' } },
  tables: { user_roles: [{ id: id('e', 1), user_id: U, role: 'admin', created_at: day(-300) }], leads, lojistas, assinaturas, ad_performance: perf, lead_interacoes: [], cidades_nao_localizadas: [], city_demand: [], whatsapp_funil_etapas: [], whatsapp_funil_materiais: [] },
  rpc: { has_role: true },
};
