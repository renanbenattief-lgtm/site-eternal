// Dados de exemplo do sistema da agência: clientes, tarefas e datas inventados.
const U = '11111111-1111-4111-8111-111111111111';
const now = new Date(); const day = (n, h = 10, m = 0) => { const d = new Date(now); d.setDate(d.getDate() + n); d.setHours(h, m, 0, 0); return d.toISOString(); };
const date = (n) => day(n).slice(0, 10);
const id = (p, n) => `${p}0000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const C = [
  ['Clínica Bem Viver', '#0E7C86'], ['Auto Center Rota 10', '#C2410C'], ['Empório Dona Flor', '#9D174D'],
  ['Construtora Horizonte', '#1D4ED8'], ['Studio Lume', '#7C3AED'], ['Colégio Novo Saber', '#15803D'],
].map(([name, color], i) => ({ id: id('c', i + 1), name, logo_url: null, status: 'ativo', archived_at: null, brand_primary: color, segment: null, created_at: day(-200 + i * 20), updated_at: day(-i - 1) }));
const cn = (i) => ({ name: C[i].name });
const campaigns = [
  ['Captação de pacientes · Verão', 0, 'em_execucao'], ['Revisão de férias', 1, 'em_execucao'], ['Cestas de fim de ano', 2, 'em_execucao'],
  ['Lançamento Residencial Aurora', 3, 'em_execucao'], ['Agenda de dezembro', 4, 'em_execucao'], ['Matrículas 2027', 5, 'em_execucao'], ['Remarketing de orçamentos', 1, 'pausada'],
].map(([name, c, status], i) => ({ id: id('a', i + 1), name, status, client_id: C[c].id, clients: cn(c), start_date: date(-30 + i * 3), end_date: date(20 + i * 4), channels: ['instagram', 'facebook'], budget: 1500 + i * 400, created_at: day(-30 + i * 3), updated_at: day(-2) }));
const tasks = [
  ['Aprovar roteiro do vídeo institucional', 0, 'alta', -1, 'em_andamento'], ['Enviar relatório de novembro', 3, 'alta', 0, 'pendente'], ['Ajustar público da campanha de revisão', 1, 'media', 1, 'em_andamento'],
  ['Fotografar cestas para o catálogo', 2, 'media', 2, 'pendente'], ['Montar calendário de janeiro', 4, 'media', 2, 'pendente'], ['Revisar página de matrículas', 5, 'alta', 3, 'em_andamento'],
  ['Criar criativos de remarketing', 1, 'baixa', 5, 'pendente'], ['Reunião de alinhamento do trimestre', 3, 'media', 6, 'pendente'], ['Atualizar destaques do Instagram', 4, 'baixa', 8, 'pendente'],
].map(([title, c, priority, due, status], i) => ({ id: id('7', i + 1), title, status, priority, due_date: date(due), updated_at: day(-1), created_at: day(-9), client_id: C[c].id, clients: cn(c), description: null, assignee_id: U }));
const creatives = [
  ['Carrossel · 5 cuidados no verão', 0, 'pendente', 'feed'], ['Vídeo · Checklist da revisão', 1, 'pendente', 'reels'], ['Stories · Cestas de Natal', 2, 'aprovado', 'stories'],
  ['Anúncio · Apartamento decorado', 3, 'pendente', 'anuncios'], ['Feed · Antes e depois', 4, 'aprovado', 'feed'], ['Banner · Matrículas abertas', 5, 'aprovado', 'banners'], ['Reels · Bastidores da obra', 3, 'reprovado', 'reels'],
].map(([title, c, status, category], i) => ({ id: id('e', i + 1), title, status, category, client_id: C[c].id, clients: cn(c), file_path: null, file_type: 'image/jpeg', favorite: false, updated_at: day(-i, 9 + i), created_at: day(-i - 3) }));
const posts = [
  ['Dica de saúde da semana', 0, 1], ['Oferta de troca de óleo', 1, 1], ['Cesta do mês', 2, 2], ['Tour pelo decorado', 3, 3], ['Agenda aberta', 4, 4], ['Dia de visita ao colégio', 5, 5], ['Depoimento de paciente', 0, 6], ['Bastidores da oficina', 1, 8],
].map(([title, c, d], i) => ({ id: id('b', i + 1), title, client_id: C[c].id, clients: cn(c), status: i % 3 === 0 ? 'aprovada' : 'planejada', scheduled_at: day(d, 18), channel: i % 2 ? 'facebook' : 'instagram', created_at: day(-5) }));
const meetings = [['Alinhamento mensal', 0, 1, 14], ['Apresentação do relatório', 3, 2, 10], ['Planejamento de 2027', 5, 4, 16], ['Revisão de metas', 1, 9, 11], ['Alinhamento mensal', 0, -20, 14], ['Alinhamento mensal', 1, -18, 10], ['Alinhamento mensal', 2, -12, 15], ['Alinhamento mensal', 3, -25, 9], ['Alinhamento mensal', 4, -70, 11], ['Alinhamento mensal', 5, -8, 16]].map(([title, c, d, h], i) => ({ id: id('d', i + 1), title, meeting_date: day(d, h), client_id: C[c].id, clients: cn(c), created_at: day(-6) }));
const reports = C.filter((c, i) => i !== 4).map((c, i) => ({ id: id('f', i + 1), client_id: c.id, clients: { name: c.name }, title: 'Relatório de anúncios · novembro', created_at: day(-3 - i) }));
const playbooks = C.map((c, i) => ({ id: id('9', i + 1), client_id: c.id, summary: 'Resumo do cliente', brand_dna: 'x', persona: 'x', marketing_strategy: 'x', visual_identity: 'x' }));
const contracts = C.map((c, i) => ({ id: id('8', i + 1), client_id: c.id, status: 'ativo', end_date: date(120 + i * 30), start_date: date(-200), monthly_value: 2500 + i * 500, due_day: 10 }));
// quadro de tarefas
const B = id('6', 1);
const cols = ['A fazer', 'Em andamento', 'Em aprovação', 'Concluído'].map((name, i) => ({ id: id('5', i + 1), board_id: B, name, position: i, color: null, created_at: day(-40), updated_at: day(-40) }));
const cards = [
  [0, 'Roteiro do vídeo institucional', 'alta', 2], [0, 'Fotos do novo cardápio', 'media', 4], [0, 'Legendas de dezembro', 'baixa', 6], [0, 'Briefing da campanha de janeiro', 'media', 9],
  [1, 'Edição do reels de bastidores', 'alta', 1], [1, 'Página de captura da campanha', 'alta', 3], [1, 'Calendário de janeiro', 'media', 5],
  [2, 'Carrossel de dicas', 'media', 0], [2, 'Anúncio do apartamento decorado', 'alta', 1], [2, 'Banner de matrículas', 'baixa', 2],
  [3, 'Relatório de novembro', 'media', -3], [3, 'Stories de fim de ano', 'baixa', -4], [3, 'Ajuste de públicos', 'media', -6],
].map(([c, title, priority, due], i) => ({ id: id('4', i + 1), board_id: B, column_id: cols[c].id, title, description: null, priority, due_date: date(due), position: i, assignee_id: U, completed_at: c === 3 ? day(-2) : null, created_by: U, created_at: day(-12), updated_at: day(-1) }));
const LB = [['Vídeo', 'purple'], ['Design', 'blue'], ['Texto', 'yellow'], ['Tráfego', 'orange'], ['Site', 'green'], ['Urgente', 'red']];
const labels = cards.flatMap((c, i) => [LB[i % 6]].concat(i % 4 === 0 ? [LB[5]] : []).map(([name, color], k) => ({ id: id('3', i * 10 + k), card_id: c.id, name, color, created_at: day(-10) })));
const checks = cards.flatMap((c, i) => [0, 1, 2].slice(0, 1 + (i % 3)).map((k) => ({ id: id('2', i * 10 + k), card_id: c.id, title: 'Etapa ' + (k + 1), done: k === 0, position: k, created_at: day(-9) })));
// calendário do mês
const evT = ['postagem', 'reuniao', 'campanha_paga', 'tarefa', 'reels'];
const events = Array.from({ length: 26 }, (_, i) => { const c = i % 6; const off = -12 + i; const ti = ['Postagem · ' + ['Dica da semana', 'Oferta do mês', 'Bastidores', 'Depoimento'][i % 4], 'Reunião · ' + C[c].name, 'Início de campanha', 'Entrega de criativos', 'Gravação de vídeo'][i % 5];
  return { id: id('1', i + 1), title: ti, type: evT[i % 5], event_date: date(off), event_time: ['09:00', '14:00', '10:30', '16:00', '11:00'][i % 5] + ':00', end_date: null, status: off < 0 ? 'concluido' : 'pendente', priority: ['media', 'alta', 'baixa'][i % 3], channel: i % 2 ? 'instagram' : null, client_id: C[c].id, clients: cn(c), description: null, notes: null, attachments: [], banner_url: null, banner_position: null, assigned_to: U, created_by: U, recurrence_group_id: null, recurrence_rule: null, link_campaign_id: null, link_meeting_id: null, link_post_id: null, link_task_id: null, created_at: day(-20), updated_at: day(-2) }; });
const mk = (m, d, name, category, com = false) => ({ id: id('0', m * 100 + d), month: m, day: d, year: null, name, category, type: 'data', description: null, marketing_suggestion: null, recommended_segments: [], is_commercial: com, is_default_active: true, is_national_holiday: false, image_url: null, image_generated_at: null, created_at: day(-300) });
module.exports = {
  user: { id: U, email: 'equipe@agenciaeternal.com.br', user_metadata: { full_name: 'Equipe ETERNAL' } },
  tables: {
    user_roles: [{ id: id('a', 900), user_id: U, role: 'admin' }], client_members: [],
    profiles: [{ id: U, full_name: 'Equipe ETERNAL', avatar_url: null, theme_preference: 'dark', created_at: day(-300), updated_at: day(-1) }],
    clients: C, campaigns, tasks, creatives, posts, meetings, meta_ads_reports: reports, client_playbooks: playbooks, client_contracts: contracts,
    boards: [{ id: B, client_id: null, name: 'Produção da semana', description: 'Tudo o que a equipe entrega nesta semana', position: 0, created_by: U, created_at: day(-40), updated_at: day(-1) }],
    board_columns: cols, board_cards: cards, card_labels: labels, card_checklist_items: checks, card_comments: [],
    calendar_events: events,
    marketing_dates: [mk(12, 8, 'Dia da Família', 'comemorativa'), mk(12, 13, 'Dia do Marinheiro', 'comemorativa'), mk(12, 24, 'Véspera de Natal', 'feriado', true), mk(12, 25, 'Natal', 'feriado', true), mk(12, 31, 'Véspera de Ano-Novo', 'feriado', true), mk(1, 1, 'Ano-Novo', 'feriado', true)],
    client_marketing_dates: [], notifications: [], ideas: [], notes: [], note_folders: [], client_files: [], creative_decisions: [], production_items: [], metrics: [], client_invoices: [], agency_services: [], strategic_plans: [],
  },
  rpc: { has_role: true, is_internal: true },
};
