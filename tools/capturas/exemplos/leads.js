// Dados de exemplo do sistema de leads por filial: tudo inventado (nomes, telefones, valores).
const U = '11111111-1111-4111-8111-111111111111';
let seed = 11; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; const pick = (a) => a[Math.floor(rnd() * a.length)];
const now = new Date(); const day = (n, h) => { const d = new Date(now); d.setDate(d.getDate() + n); d.setHours(h ?? 8 + Math.floor(rnd() * 10), Math.floor(rnd() * 59), 0, 0); return d.toISOString(); };
const id = (p, n) => `${p}0000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const FIL = [['Filial Sul', ['PR', 'SC'], 'Curitiba'], ['Filial Norte', ['RO', 'AC'], 'Porto Velho'], ['Filial Minas', ['MG'], 'Belo Horizonte'], ['Filial RS', ['RS'], 'Porto Alegre'], ['Filial São Paulo', ['SP'], 'São Paulo']]
  .map(([nome, ufs, cidade_sede], i) => ({ id: id('f', i + 1), nome, ufs, cidade_sede, ativa: true, created_at: day(-300 + i) }));
const CID = { PR: ['Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa', 'Cascavel'], SC: ['Joinville', 'Blumenau', 'Chapecó'], RO: ['Porto Velho', 'Ji-Paraná', 'Ariquemes', 'Vilhena', 'Cacoal'], AC: ['Rio Branco', 'Cruzeiro do Sul'], MG: ['Belo Horizonte', 'Contagem', 'Uberlândia', 'Juiz de Fora', 'Betim'], RS: ['Porto Alegre', 'Caxias do Sul', 'Canoas', 'Pelotas'], SP: ['São Paulo', 'Guarulhos', 'Campinas', 'Osasco', 'Santo André'] };
const DDD = { PR: 41, SC: 47, RO: 69, AC: 68, MG: 31, RS: 51, SP: 11 };
const PN = ['João', 'Carlos', 'Ana', 'Paulo', 'Márcia', 'Edson', 'Cláudio', 'Rosana', 'Valdir', 'Sandra', 'Gilmar', 'Elaine', 'Adriano', 'Cristiane', 'Sérgio', 'Josiane', 'Wagner', 'Luciane', 'Rodrigo', 'Daniela'];
const SN = ['Silva', 'Santos', 'Oliveira', 'Lima', 'Gomes', 'Ferreira', 'Costa', 'Rodrigues', 'Araújo', 'Mendes', 'Freitas', 'Vieira'];
const STS = ['novo', 'novo', 'novo', 'em_contato', 'em_contato', 'negociando', 'negociando', 'comprou', 'comprou', 'nao_comprou', 'sem_resposta'];
const CAMP = FIL.flatMap((f, i) => ['placas', 'catalisadores'].map((linha, k) => ({ id: id('c', i * 2 + k + 1), nome: `${linha === 'placas' ? 'Placas' : 'Catalisadores'} · ${f.nome}`, filial_id: f.id, plataforma: 'meta', linha, inicio: day(-60).slice(0, 10), fim: null, obs: null, created_at: day(-60), created_by: U })));
const leads = Array.from({ length: 96 }, (_, i) => { const f = FIL[i % FIL.length]; const uf = pick(f.ufs); const linha = i % 3 === 2 ? 'catalisadores' : 'placas'; const status = STS[Math.floor(rnd() * STS.length)]; const quando = day(-Math.floor(rnd() * 34));
  const comprou = status === 'comprou'; const qtd = linha === 'placas' ? Math.round(20 + rnd() * 380) : Math.round(2 + rnd() * 40);
  return { id: id('a', i + 1), nome: pick(PN) + ' ' + pick(SN), telefone: `(${DDD[uf]}) 9${String(9000 + i * 37).slice(-4)}-${String(1000 + i * 53).slice(-4)}`, cidade: pick(CID[uf]), uf, filial_id: f.id, linha, tipo_material: linha === 'placas' ? 'Placa eletrônica' : 'Catalisador',
    status, chamou_em: quando, primeiro_contato_em: status === 'novo' ? null : new Date(new Date(quando).getTime() + (4 + Math.floor(rnd() * 70)) * 60000).toISOString(), valor_compra: comprou ? Math.round(qtd * (linha === 'placas' ? 38 : 410)) : null, material_comprado: comprou ? (linha === 'placas' ? 'Placa eletrônica' : 'Catalisador') : null, data_compra: comprou ? quando.slice(0, 10) : null,
    qtd_material: ['negociando', 'comprou'].includes(status) ? qtd : null, unidade_material: linha === 'placas' ? 'kg' : 'un', motivo_perda: status === 'nao_comprou' ? pick(['Preço', 'Já vendeu para outro', 'Longe demais']) : null, obs_admin: null, obs_lider: null, fotos: [], campanha_id: CAMP.find((c) => c.filial_id === f.id && c.linha === linha).id,
    codigos: null, quilate: null, aguarda_aprovacao: false, fornecedor_fixo: false, created_at: quando, created_by: U, updated_at: quando, updated_by: U }; });
const compras = leads.filter((l) => l.status === 'comprou').map((l, i) => ({ id: id('b', i + 1), lead_id: l.id, filial_id: l.filial_id, linha: l.linha, valor: l.valor_compra, quantidade: l.qtd_material, unidade: l.unidade_material, data: l.data_compra, material: l.material_comprado, obs: null, origem: 'primeira', created_at: l.chamou_em, created_by: U }));
const gastos = []; CAMP.forEach((c, k) => { for (let d = -30; d <= 0; d++) gastos.push({ id: id('d', k * 100 + d + 50), campanha_id: c.id, filial_id: c.filial_id, linha: c.linha, plataforma: 'meta', tipo: 'dia', data_inicio: day(d).slice(0, 10), data_fim: day(d).slice(0, 10), valor: Math.round(25 + rnd() * 40), ate: null, obs: null, created_at: day(d) }); });
const hist = leads.slice(0, 40).map((l, i) => ({ id: id('e', i + 1), lead_id: l.id, usuario_id: U, usuario_nome: 'Líder da filial', status_anterior: 'novo', status_novo: l.status, detalhe: null, created_at: day(-i % 6) }));
module.exports = {
  user: { id: U, email: 'admin@exemplo.com.br' },
  tables: {
    perfis: [{ id: U, nome: 'Administrador', email: 'admin@exemplo.com.br', papel: 'admin', filial_id: null, ativo: true, linhas: ['placas', 'catalisadores', 'ouro'], negocia_ouro: false, ve_cotacoes: false, created_at: day(-300) },
      ...FIL.map((f, i) => ({ id: id('9', i + 1), nome: 'Líder ' + f.nome.replace('Filial ', ''), email: `lider${i + 1}@exemplo.com.br`, papel: 'lider', filial_id: f.id, ativo: true, linhas: ['placas', 'catalisadores'], created_at: day(-200) }))],
    filiais: FIL, leads, compras, gastos, campanhas: CAMP, lead_historico: hist, config: [], coletas: [], rotas: [], wa_chats: [], wa_mensagens: [], wa_avisos: [], wa_aviso_numeros: [], wa_auto: [], wa_auto_config: [], push_subs: [],
  },
  rpc: { existe_admin: true, notif_painel: [], coletores_da_filial: [], coletor_rotas: [] },
};
