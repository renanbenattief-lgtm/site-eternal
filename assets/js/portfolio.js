/* =========================================================================
   ETERNAL — página de portfólio
   Cada trabalho é um ponto de luz: a abertura desenha a constelação, o índice
   lista e filtra, e a "tela" de cada projeto liga quando entra em cena.
   As telas são ilustrações em SVG geradas aqui (ART). Para usar um print real,
   coloque data-shot="assets/portfolio/arquivo.jpg" na .pf-frame__screen.
   ========================================================================= */
(function () {
  'use strict';

  const html = document.documentElement;
  const body = document.body;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, '0');

  const hasGSAP = !!window.gsap;
  // Efeitos em todo aparelho (mesma regra do resto do site): só fica estático sem GSAP ou com ?estatico.
  const forceStatic = /[?&]estatico\b/.test(location.search);
  if (forceStatic || !hasGSAP) html.classList.add('reduced');
  const reduced = html.classList.contains('reduced');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let sfx = () => {}; // efeitos sonoros (definidos junto com o som ambiente)

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------------------------------------------------------------------
     Ilustrações das telas (viewBox 640x400). Classes em portfolio.css:
     l/l2 linhas, b/bd caixas, s/s2/s3 barras de texto, a/af/ag/ab cor do projeto,
     dr desenha, up sobe, gr cresce, pu/halo/em/mv/tk2/dg/sp laços.
     --------------------------------------------------------------------- */
  const R = (x, y, w, h, c = 'b', rx = 4, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}" ${e}/>`;
  const L = (x1, y1, x2, y2, c = 'l', e = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${e}/>`;
  const C = (cx, cy, r, c = 'l', e = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${c}" ${e}/>`;
  const T = (x, y, s, c = '', e = '') => `<text x="${x}" y="${y}" class="${c}" ${e}>${s}</text>`;
  const P = (d, c = 'l', e = '') => `<path d="${d}" class="${c}" ${e}/>`;
  const G = (c, d, inner) => `<g class="${c}" style="--d:${d}s">${inner}</g>`;
  const dl = (s) => `style="--d:${s}s"`;
  const DR = 'pathLength="1"';
  const MID = 'text-anchor="middle"';
  const rng = (seed) => () => { // sorteio com semente: o desenho sai igual toda vez
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // barra lateral de sistema
  const side = (n, act) => R(0, 0, 62, 400, 'bd', 0) + R(18, 18, 26, 26, 'ab', 7)
    + Array.from({ length: n }, (_, i) => R(21, 70 + i * 36, 20, 20, i === act ? 'af' : 's', 5)).join('')
    + L(1, 68 + act * 36, 1, 92 + act * 36, 'a');

  const ART = {
    // MAXIMUS: de dentro da cabine, a estrada à frente
    road() {
      let s = '';
      [[90, 60], [210, 38], [470, 52], [560, 96], [150, 110], [388, 84]].forEach(([x, y], i) => { s += C(x, y, 1.3, 's2 pu', dl(i * 0.4)); });
      s += P('M0,176 L64,150 L112,166 L186,126 L246,160 L296,146 L352,168 L426,130 L498,158 L556,140 L640,172', 'l dr', DR);
      s += L(0, 176, 640, 176, 'l');
      s += `<path d="M296,176 L20,400 L620,400 L344,176 Z" class="ag" style="opacity:.07"/>`;
      s += P('M296,176 L20,400', 'l2 dr', `${DR} ${dl(0.15)}`) + P('M344,176 L620,400', 'l2 dr', `${DR} ${dl(0.15)}`);
      s += `<g class="gl">${L(320, 182, 320, 400, 'a mv')}</g>`;
      for (let i = 0; i < 5; i++) {
        const t = (i + 1) / 6, y = 176 + t * t * 224, k = (y - 176) / 224;
        s += L(290 - 276 * k, y, 290 - 276 * k, y - 4 - 12 * t, 'l2') + L(350 + 276 * k, y, 350 + 276 * k, y - 4 - 12 * t, 'l2');
      }
      s += P('M0,0 L44,330', 'l') + P('M640,0 L596,330', 'l') + R(276, 12, 88, 24, 'b', 7);
      s += P('M0,400 L0,338 Q320,286 640,338 L640,400 Z', 'bd');
      s += C(150, 410, 96, 'l2') + C(150, 410, 74, 'l') + L(150, 336, 150, 372, 'l2') + L(86, 398, 118, 404, 'l2') + L(214, 398, 182, 404, 'l2');
      s += P('M300,378 A34,34 0 0 1 368,378', 'l') + `<g class="gl">${P('M300,378 A34,34 0 0 1 344,347', 'a dr', `${DR} ${dl(0.6)}`)}</g>` + L(334, 378, 347, 354, 'l2');
      s += G('up', 0.7, R(452, 346, 132, 36, 'af gl', 18) + T(518, 369, 'LIGAR', 'tk', MID));
      s += G('up', 0.5, R(24, 24, 168, 24, 'b', 12) + C(38, 36, 3, 'af pu') + T(50, 39, 'VIAGEM EM ANDAMENTO'));
      return s;
    },
    // THE CHURRAS: site com brasa + página de acessos no celular
    ember(u) {
      const rnd = rng(7);
      let s = `<defs><linearGradient id="${u}g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--a)" stop-opacity=".5"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></linearGradient></defs>`;
      s += `<rect x="0" y="246" width="424" height="154" fill="url(#${u}g)"/>`;
      s += R(24, 24, 58, 10, 's2', 2) + R(250, 25, 36, 7, 's', 2) + R(296, 25, 36, 7, 's', 2) + R(342, 25, 36, 7, 's', 2);
      s += G('up', 0.1, R(24, 112, 262, 28, 's3', 3)) + G('up', 0.2, R(24, 148, 196, 28, 's2', 3));
      s += G('up', 0.3, R(24, 192, 170, 7, 's', 2) + R(24, 206, 130, 7, 's', 2));
      s += G('up', 0.4, R(24, 232, 118, 32, 'af gl', 16) + T(83, 252, 'RESERVAR', 'tk', MID));
      for (let i = 0; i < 30; i++) {
        const x = 10 + rnd() * 400, y = 330 + rnd() * 66, r = 1 + rnd() * 2.6;
        s += C(x.toFixed(1), y.toFixed(1), r.toFixed(1), 'af em', `style="--d:${(-rnd() * 5).toFixed(2)}s;--t:${(3 + rnd() * 3.5).toFixed(2)}s;--x:${((rnd() - 0.5) * 50).toFixed(0)}px"`);
      }
      for (let x = 14; x < 424; x += 27) s += L(x, 376, x, 400, 'l');
      s += L(0, 376, 424, 376, 'l2');
      s += R(446, 30, 158, 340, 'bd', 24) + R(503, 40, 44, 6, 's', 3);
      s += C(525, 88, 22, 'l2') + C(525, 88, 13, 'ag') + R(486, 120, 78, 7, 's2', 2) + R(499, 134, 52, 5, 's', 2);
      ['RESERVAS', 'CARDÁPIO', 'COMO CHEGAR', 'AVALIAR'].forEach((w, i) => {
        s += G('up', 0.5 + i * 0.1, R(466, 154 + i * 40, 118, 30, i === 0 ? 'ab' : 'b', 15) + T(525, 173 + i * 40, w, i === 0 ? 'ta' : '', MID));
      });
      [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1].forEach((v, i) => {
        if (v) s += R(504 + (i % 6) * 7, 320 + ((i / 6) | 0) * 7, 5.6, 5.6, 's3', 0.8);
      });
      return s;
    },
    // A10: o site apresenta a operação como um tour
    tour() {
      let s = R(24, 22, 26, 26, 'ab', 6) + R(60, 30, 70, 8, 's2', 2) + R(430, 31, 40, 7, 's', 2) + R(482, 31, 40, 7, 's', 2) + R(534, 24, 82, 22, 'b', 11);
      s += L(0, 66, 640, 66, 'l');
      s += G('up', 0.5, R(476, 84, 140, 66, 'b', 6) + P('M476,138 L514,108 L540,126 L566,102 L616,136', 'l') + C(592, 100, 6, 'l'));
      s += `<g class="gl">${P('M96,120 C250,120 230,196 380,196 S560,262 320,282 S150,340 420,352', 'a dr', DR)}</g>`;
      [[96, 120, '01', 'RECEBIMENTO'], [380, 196, '02', 'TRIAGEM'], [320, 282, '03', 'DADOS DESTRUÍDOS'], [420, 352, '04', 'RECICLAGEM']].forEach(([x, y, n, w], i) => {
        const lx = i === 3 ? x - 168 : x + 16;
        s += G('up', 0.3 + i * 0.25, C(x, y, 13, 'ag halo', dl(i * 0.5)) + C(x, y, 5, 'af pu', dl(i * 0.5))
          + R(lx, y - 36, 152, 24, 'bd', 12) + T(lx + 12, y - 20, n, 'ta tm') + T(lx + 30, y - 20, w));
      });
      s += `<g class="sp">${P('M556,300 A30,30 0 0 1 606,292', 'a') + P('M612,318 A30,30 0 0 1 574,350', 'a') + P('M558,344 A30,30 0 0 1 552,312', 'a')}</g>`;
      return s;
    },
    // identidade visual: construção do símbolo, cores, tipografia e aplicações
    brand(u, v) {
      let s = '';
      for (let x = 40; x < 640; x += 60) s += L(x, 0, x, 400, 'l', 'opacity=".35"');
      for (let y = 40; y < 400; y += 60) s += L(0, y, 640, y, 'l', 'opacity=".35"');
      const cx = 170, cy = 156;
      s += T(62, 46, 'SÍMBOLO') + T(338, 46, 'TIPOGRAFIA') + T(62, 280, 'CORES');
      s += C(cx, cy, 92, 'l dr', DR) + C(cx, cy, 58, 'l dr', `${DR} ${dl(0.15)}`) + R(cx - 92, cy - 92, 184, 184, 'l', 0);
      s += L(cx - 104, cy + 104, cx + 104, cy - 104, 'l') + L(cx - 104, cy - 104, cx + 104, cy + 104, 'l');
      s += `<g class="gl">${v === 'a'
        ? P(`M${cx},${cy - 62} L${cx + 52},${cy - 8} L${cx},${cy + 62} L${cx - 52},${cy - 8} Z M${cx - 52},${cy - 8} L${cx + 52},${cy - 8} M${cx - 20},${cy - 8} L${cx},${cy + 62} L${cx + 20},${cy - 8} L${cx},${cy - 62} Z`, 'a dr', `${DR} ${dl(0.4)}`)
        : P(`M${cx - 40},${cy + 40} A57,57 0 1 1 ${cx + 40},${cy + 40} M${cx - 58},${cy + 58} L${cx + 6},${cy - 6} M${cx + 14},${cy + 8} A22,22 0 0 0 ${cx + 44},${cy - 22} A22,22 0 0 0 ${cx + 14},${cy + 8} Z`, 'a dr', `${DR} ${dl(0.4)}`)}</g>`;
      ['af', 'ag', 's3', 's2', 's'].forEach((c, i) => { s += G('up', 0.5 + i * 0.08, R(62 + i * 44, 292, 36, 36, c, 5) + R(62 + i * 44, 336, 24, 4, 's', 1)); });
      s += G('up', 0.3, T(334, 150, 'Aa', 'big')) + R(338, 176, 250, 6, 's2', 2) + R(338, 192, 206, 6, 's', 2) + R(338, 208, 230, 6, 's', 2);
      s += G('up', 0.7, `<g style="transform:rotate(-7deg)">${R(352, 250, 156, 92, 'bd', 7) + C(378, 276, 10, 'ab') + R(396, 270, 62, 6, 's2', 2) + R(366, 310, 84, 5, 's', 2) + R(366, 322, 58, 5, 's', 2)}</g>`);
      s += G('up', 0.8, R(528, 236, 84, 122, 'bd', 4) + C(544, 252, 6, 'ab') + R(540, 276, 60, 4, 's', 1) + R(540, 288, 60, 4, 's', 1) + R(540, 300, 44, 4, 's', 1) + L(540, 344, 600, 344, 'a1'));
      return s;
    },
    // CRM: indicadores, funil em quadro e mapa de cobertura
    kanban() {
      const rnd = rng(11);
      let s = side(6, 1);
      [0, 1, 2].forEach((i) => {
        const x = 82 + i * 138;
        s += G('up', 0.1 + i * 0.08, R(x, 18, 126, 56, 'b', 8) + R(x + 12, 30, 50, 5, 's', 2) + R(x + 12, 46, 38, 12, i === 0 ? 'af' : 's3', 2) + P(`M${x + 68},60 l10,-8 l9,5 l10,-14 l12,6`, 'a1'));
      });
      const n = [3, 2, 2, 2];
      ['NOVO', 'EM CONTATO', 'NEGOCIAÇÃO', 'FECHOU'].forEach((w, i) => {
        const x = 82 + i * 102;
        s += R(x, 92, 94, 290, 'b', 8) + T(x + 10, 110, w, i === 3 ? 'ta' : '');
        for (let k = 0; k < n[i]; k++) {
          const y = 122 + k * 54;
          s += G('up', 0.25 + i * 0.08 + k * 0.06, R(x + 7, y, 80, 46, 'bd', 6) + C(x + 19, y + 13, 5, 's2') + R(x + 29, y + 10, 44, 5, 's2', 2) + R(x + 15, y + 26, 58, 4, 's', 2) + R(x + 15, y + 35, 36, 4, 's', 2));
        }
      });
      s += `<g class="dg gl">${R(191, 230, 80, 46, 'ab', 6) + C(203, 243, 5, 'af') + R(213, 240, 44, 5, 's3', 2) + R(199, 256, 58, 4, 's2', 2)}</g>`;
      s += R(498, 18, 126, 364, 'b', 8) + T(510, 38, 'COBERTURA');
      for (let r = 0; r < 16; r++) for (let c = 0; c < 6; c++) { if (rnd() < 0.22) continue; s += C(514 + c * 19, 58 + r * 20, 1.6, 's'); }
      [[533, 98], [571, 158], [552, 238], [590, 298], [533, 338]].forEach(([x, y], i) => { s += C(x, y, 12, 'ag halo', dl(i * 0.5)) + C(x, y, 4, 'af pu', dl(i * 0.5)); });
      return s;
    },
    // marketplace: busca, anúncios e lojas por proximidade
    market() {
      let s = R(24, 20, 26, 26, 'ab', 6);
      s += R(64, 18, 330, 30, 'b', 15) + C(82, 33, 5, 'l2') + L(86, 37, 90, 41, 'l2') + R(98, 30, 120, 6, 's', 2);
      s += R(404, 18, 104, 30, 'ab', 15) + T(456, 37, 'ATÉ 100 KM', 'ta', MID);
      s += R(518, 18, 98, 30, 'b', 15) + T(567, 37, 'ANUNCIAR', '', MID);
      const km = [2, 5, 8, 12, 18, 24];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        const x = 24 + c * 146, y = 66 + r * 162, i = r * 3 + c;
        s += G('up', 0.15 + i * 0.08, R(x, y, 134, 150, 'b', 8) + R(x + 8, y + 8, 118, 70, 'bd', 5)
          + R(x + 42, y + 30, 50, 30, 'l2', 4) + R(x + 50, y + 25, 10, 5, 's2', 1) + R(x + 74, y + 25, 10, 5, 's2', 1)
          + R(x + 10, y + 88, 84, 6, 's2', 2) + R(x + 10, y + 101, 56, 5, 's', 2) + R(x + 10, y + 120, 50, 16, 'af', 4)
          + T(x + 124, y + 132, 'A ' + km[i] + ' KM', '', 'text-anchor="end"'));
      }
      s += R(466, 66, 150, 312, 'b', 8);
      s += C(541, 222, 30, 'l dr', DR) + C(541, 222, 50, 'l dr', `${DR} ${dl(0.15)}`) + C(541, 222, 70, 'l', 'opacity=".5"');
      s += C(541, 222, 16, 'ag halo') + C(541, 222, 5, 'af pu');
      [[516, 196], [576, 208], [556, 268], [504, 258], [584, 152]].forEach(([x, y], i) => { s += G('up', 0.6 + i * 0.1, P(`M${x},${y} c-7,-9 -7,-16 0,-16 c7,0 7,7 0,16 z`, 'l2')); });
      return s;
    },
    // CRM de leads por filial: lista + mapa de calor
    heat() {
      const rnd = rng(23);
      let s = side(5, 0);
      const xs = [82, 178, 286, 406], ws = [88, 100, 112, 108];
      ['FILIAL SUL', 'FILIAL NORTE', 'FILIAL SUDESTE', 'CENTRO-OESTE'].forEach((w, i) => { s += R(xs[i], 18, ws[i], 26, i === 0 ? 'af' : 'b', 13) + T(xs[i] + ws[i] / 2, 35, w, i === 0 ? 'tk' : '', MID); });
      for (let k = 0; k < 5; k++) {
        const y = 62 + k * 64;
        s += G('up', 0.15 + k * 0.08, R(82, y, 214, 56, 'b', 8) + C(104, y + 28, 11, 's') + R(124, y + 17, 84, 6, 's2', 2) + R(124, y + 32, 58, 5, 's', 2)
          + R(224, y + 14, 28, 28, 'bd', 4) + P(`M228,${y + 36} l7,-8 l5,5 l5,-7 l4,10`, 'l') + R(260, y + 20, 28, 14, k < 2 ? 'af' : 's', 7));
      }
      s += R(308, 62, 316, 320, 'b', 8) + T(322, 82, 'DE ONDE VÊM OS CONTATOS');
      for (let r = 0; r < 14; r++) for (let c = 0; c < 15; c++) { if (rnd() < 0.2) continue; s += C(326 + c * 20, 100 + r * 20, 1.6, 's'); }
      [[386, 160, 22], [466, 140, 14], [526, 220, 26], [426, 260, 16], [566, 300, 18], [366, 320, 12]].forEach(([x, y, r], i) => {
        s += C(x, y, r, 'ag halo', dl(i * 0.4)) + C(x, y, (r * 0.55).toFixed(1), 'ag') + C(x, y, 4.5, 'af pu', dl(i * 0.4));
      });
      return s;
    },
    // painel do ouro: cotação, causa de cada movimento, indicadores e notícias
    gold(u) {
      let s = `<defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--a)" stop-opacity=".28"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></linearGradient></defs>`;
      s += T(28, 36, 'XAU/USD', 'ta') + R(28, 46, 150, 22, 's3', 3) + R(188, 50, 58, 16, 'ab', 8) + T(217, 62, 'HOJE', 'ta', MID);
      s += R(452, 22, 160, 26, 'b', 13) + C(468, 35, 3.5, 'af pu') + T(480, 38, 'ATUALIZADO HOJE');
      [110, 160, 210, 260].forEach((y) => { s += L(28, y, 612, y, 'l', 'opacity=".6"'); });
      const d = 'M28,236 L70,228 L104,240 L150,212 L196,220 L246,176 L290,190 L336,160 L388,172 L446,128 L500,140 L552,112 L612,96';
      s += `<path d="${d} L612,300 L28,300 Z" fill="url(#${u}g)" class="up" style="--d:.8s"/>`;
      s += `<g class="gl">${P(d, 'a dr', DR)}</g>`;
      [[246, 176, 'JUROS'], [446, 128, 'DÓLAR']].forEach(([x, y, w], i) => {
        s += G('up', 0.9 + i * 0.25, L(x, y, x, 300, 'a1', 'stroke-dasharray="3 4" opacity=".7"') + C(x, y, 9, 'ag halo', dl(i * 0.6)) + C(x, y, 4, 'af')
          + R(x - 34, y - 42, 68, 22, 'bd', 11) + T(x, y - 27, w, 'ta', MID));
      });
      ['DXY', 'US10Y', 'US02Y', 'VIX'].forEach((w, i) => {
        const x = 28 + i * 148;
        s += G('up', 0.5 + i * 0.08, R(x, 312, 138, 42, 'b', 7) + T(x + 12, 330, w) + R(x + 12, 338, 46, 7, 's2', 2) + P(i % 2 ? `M${x + 104},342 l8,-9 l8,9` : `M${x + 104},333 l8,9 l8,-9`, 'a1'));
      });
      const news = ['PAYROLL', 'DECISÃO DO FED', 'INFLAÇÃO', 'JUROS DOS EUA', 'GEOPOLÍTICA'];
      let tk = '';
      for (let i = 0; i < 10; i++) { const x = 16 + i * 128; tk += C(x, 383, 2.5, 'af') + T(x + 10, 386, news[i % 5]); }
      s += R(0, 366, 640, 34, 'bd', 0) + `<g class="tk2">${tk}</g>`;
      return s;
    },
    // sistema da agência: cliente, quadro de tarefas, calendário e notas
    hub() {
      let s = side(8, 2);
      s += R(82, 18, 38, 38, 'ab', 9) + R(130, 24, 120, 8, 's3', 2) + R(130, 40, 76, 6, 's', 2);
      const tx = [82, 162, 234, 336, 416];
      ['PLAYBOOK', 'QUADROS', 'MAPA MENTAL', 'ARQUIVOS', 'CALENDÁRIO'].forEach((w, i) => { s += T(tx[i], 84, w, i === 1 ? 'ta' : ''); });
      s += L(82, 92, 624, 92, 'l') + L(162, 92, 218, 92, 'a');
      const n = [3, 2, 3];
      ['A FAZER', 'FAZENDO', 'CONCLUÍDO'].forEach((w, i) => {
        const x = 82 + i * 104;
        s += R(x, 104, 96, 278, 'b', 8) + T(x + 10, 122, w);
        for (let k = 0; k < n[i]; k++) {
          const y = 132 + k * 58;
          s += G('up', 0.2 + i * 0.1 + k * 0.06, R(x + 7, y, 82, 50, 'bd', 6) + R(x + 15, y + 10, 30, 5, (i + k) % 3 === 0 ? 'af' : 's2', 2) + R(x + 15, y + 22, 60, 4, 's', 2) + R(x + 15, y + 31, 44, 4, 's', 2) + C(x + 76, y + 40, 5, 's'));
        }
      });
      s += R(400, 104, 224, 172, 'b', 8) + T(412, 122, 'CALENDÁRIO');
      for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
        const x = 412 + c * 29, y = 132 + r * 27, i = r * 7 + c;
        s += R(x, y, 25, 23, 'bd', 3);
        if ([3, 9, 16, 24, 30].includes(i)) s += R(x + 3, y + 14, 19, 5, i === 16 ? 'af' : 's2', 2);
      }
      s += C(412 + 4 * 29 + 12.5, 132 + 1 * 27 + 8, 6, 'ab');
      s += G('up', 0.6, R(400, 288, 224, 94, 'b', 8) + T(412, 306, 'NOTAS') + R(412, 318, 150, 5, 's2', 2) + R(412, 331, 190, 4, 's', 2) + R(412, 342, 170, 4, 's', 2) + R(412, 353, 120, 4, 's', 2) + C(606, 304, 4, 'af pu'));
      return s;
    },
    // relatório online: indicadores, antes x agora e origem dos resultados
    report() {
      let s = R(24, 20, 84, 24, 'b', 6) + R(34, 29, 64, 6, 's3', 2) + T(118, 36, '×', 'ta') + R(134, 20, 84, 24, 'b', 6) + R(144, 29, 50, 6, 's2', 2);
      s += R(442, 20, 174, 24, 'ab', 12) + T(529, 36, 'LINK DO RELATÓRIO', 'ta', MID);
      ['ALCANCE', 'CLIQUES', 'CONTATOS', 'CUSTO POR CONTATO'].forEach((w, i) => {
        const x = 24 + i * 150;
        s += G('up', 0.1 + i * 0.08, R(x, 62, 142, 70, 'b', 8) + T(x + 12, 80, w) + R(x + 12, 90, 64, 14, i === 2 ? 'af' : 's3', 3) + P(`M${x + 12},122 l18,-6 l16,4 l18,-10 l16,3 l18,-9 l20,-4`, 'a1'));
      });
      s += R(24, 146, 368, 236, 'b', 8) + T(36, 166, 'ANTES × AGORA');
      [60, 84, 72, 110, 96, 130, 118, 150].forEach((h, i) => {
        const x = 44 + i * 42;
        s += R(x, (360 - h * 0.7).toFixed(1), 12, (h * 0.7).toFixed(1), 's gr', 2, dl(i * 0.05)) + R(x + 15, 360 - h, 12, h, 'af gr', 2, dl(0.1 + i * 0.05));
      });
      s += L(36, 360, 380, 360, 'l2');
      s += R(404, 146, 212, 236, 'b', 8) + T(416, 166, 'DE ONDE VEIO');
      s += C(510, 258, 56, 'l', 'style="stroke-width:14px"');
      s += P('M510,202 A56,56 0 1 1 471.7,298.8', 'a dr', `${DR} style="stroke-width:14px;stroke-linecap:butt;--d:.5s"`);
      s += C(432, 354, 4, 'af') + R(442, 351, 56, 6, 's2', 2) + C(522, 354, 4, 's2') + R(532, 351, 50, 6, 's', 2);
      return s;
    },
  };
  let artSeq = 0;
  function artSVG(name, variant) {
    const fn = ART[name];
    if (!fn) return '';
    return `<svg class="pf-art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${fn('pfa' + (artSeq++), variant)}</svg>`;
  }
  /* telas reais: data-shots="nome-1,nome-2" → assets/portfolio/nome-1.webp ... (1440x900).
     A primeira carrega com a página; as outras só quando o trabalho chega perto da tela. */
  const SHOT = (n) => 'assets/portfolio/' + n + '.webp';
  function mountScreen(el) {
    const shots = (el.dataset.shots || '').split(',').map((s) => s.trim()).filter(Boolean);
    el.classList.toggle('has-shots', shots.length > 0);
    el._k = 0;
    if (shots.length) {
      el.innerHTML = '<div class="pf-shots">' + shots.map((s, i) => (i === 0
        ? `<img class="is-on" src="${SHOT(s)}" alt="" loading="lazy" decoding="async">`
        : `<img data-src="${SHOT(s)}" alt="" decoding="async">`)).join('') + '</div>'
        + (shots.length > 1 ? '<span class="pf-shots__dots">' + shots.map((_, i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`).join('') + '</span>' : '')
        + '<span class="pf-frame__glare"></span>';
      return;
    }
    const shot = el.dataset.shot;
    el.innerHTML = (shot ? `<img src="${shot}" alt="" loading="lazy" decoding="async">` : artSVG(el.dataset.art, el.dataset.variant)) + '<span class="pf-frame__glare"></span>';
  }
  function loadShots(el) {
    $$('img[data-src]', el).forEach((img) => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
  }
  function showShot(el, k) {
    const imgs = $$('.pf-shots img', el);
    if (!imgs.length) return;
    k = (k + imgs.length) % imgs.length;
    const next = imgs[k];
    if (!next.getAttribute('src') || !next.complete || !next.naturalWidth) { loadShots(el); return; }
    imgs.forEach((im, i) => im.classList.toggle('is-on', i === k));
    $$('.pf-shots__dots i', el).forEach((d, i) => d.classList.toggle('is-on', i === k));
    el._k = k;
  }

  /* ---------------------------------------------------------------------
     Trabalhos: telas, índice e filtro (a lista do índice nasce dos blocos,
     então tirar ou incluir um trabalho no HTML já acerta tudo)
     --------------------------------------------------------------------- */
  const cases = $$('.pf-case');
  const list = $('#pfList');
  const ARROW = '<svg class="pf-list__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7l10 10M17 8.5V17H8.5"/></svg>';
  const items = cases.map((el) => {
    const screen = $('.pf-frame__screen', el);
    if (screen) mountScreen(screen);
    const li = document.createElement('li');
    li.innerHTML = `<a href="#${el.id}"><span class="pf-list__n"></span><span class="pf-list__name">${el.dataset.name}</span><span class="pf-list__kind">${el.dataset.kind}</span>${ARROW}</a>`;
    if (list) list.appendChild(li);
    $$('.pf-case__copy > *', el).forEach((c, i) => { c.setAttribute('data-rv', ''); c.style.setProperty('--rd', (i * 0.07).toFixed(2) + 's'); });
    return { el, li, cats: (el.dataset.cat || '').split(/\s+/), frame: $('.pf-frame', el), screen, flip: false };
  });
  function applyFilter(cat) {
    let n = 0;
    items.forEach((it) => {
      const ok = cat === 'all' || it.cats.includes(cat);
      it.el.hidden = !ok;
      it.li.hidden = !ok;
      if (!ok) return;
      n++;
      it.flip = n % 2 === 0;
      it.el.classList.toggle('is-flip', it.flip);
      const num = $('.pf-case__meta b', it.el);
      if (num) num.textContent = pad(n);
      $('.pf-list__n', it.li).textContent = pad(n);
    });
    $$('.pf-filter button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat ? 'true' : 'false'));
    requestAnimationFrame(updateTilt);
  }
  $$('.pf-filter button').forEach((b) => {
    const cat = b.dataset.cat;
    // a página mostra alguns trabalhos, sem dizer quantos: o filtro não leva contagem
    if (cat !== 'all' && !items.some((it) => it.cats.includes(cat))) b.hidden = true;
    b.addEventListener('click', () => { sfx('whoosh', 0.35); applyFilter(cat); });
  });

  // a tela liga quando entra em cena; os laços só rodam perto da janela
  function updateTilt() {
    if (reduced) return;
    const vh = window.innerHeight;
    const wide = window.innerWidth >= 1100;
    items.forEach((it) => {
      if (it.el.hidden || !it.el.classList.contains('is-near') || !it.frame) return;
      const r = it.frame.parentNode.getBoundingClientRect();
      const t = clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
      const sideK = wide ? (it.flip ? 1 : -1) : 0;
      it.frame.style.transform = 'translate3d(0,' + (t * -22).toFixed(1) + 'px,0) rotateX(' + (t * (wide ? 6 : 3)).toFixed(2) + 'deg) rotateY(' + (sideK * (2 + Math.abs(t) * 5)).toFixed(2) + 'deg)';
    });
  }
  if ('IntersectionObserver' in window && !reduced) {
    const lit = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.closest('.pf-case').classList.add('is-lit');
      lit.unobserve(e.target);
    }), { threshold: 0.3 });
    const near = new IntersectionObserver((es) => {
      es.forEach((e) => {
        e.target.classList.toggle('is-near', e.isIntersecting);
        if (e.isIntersecting) { const s = $('.pf-frame__screen.has-shots', e.target); if (s) loadShots(s); }
      });
      updateTilt();
    }, { rootMargin: '45% 0px 45% 0px' });
    const rv = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      rv.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((it) => { lit.observe($('.pf-case__visual', it.el)); near.observe(it.el); });
    $$('[data-rv]').forEach((el) => rv.observe(el));
  } else {
    items.forEach((it) => { it.el.classList.add('is-lit', 'is-near'); if (it.screen) loadShots(it.screen); });
    $$('[data-rv]').forEach((el) => el.classList.add('is-in'));
  }

  /* troca as telas de cada trabalho em sequência, só enquanto ele está à vista */
  if (!reduced) {
    let tick = 0;
    setInterval(() => {
      if (document.hidden) return;
      tick++;
      items.forEach((it, i) => {
        const s = it.screen;
        if (!s || !s.classList.contains('has-shots') || it.el.hidden) return;
        if (!it.el.classList.contains('is-lit') || !it.el.classList.contains('is-near')) return;
        if ((tick + i) % 2) return;            /* um compasso de diferença entre trabalhos vizinhos */
        if (s.matches(':hover')) return;       /* parado enquanto o mouse está em cima */
        showShot(s, (s._k || 0) + 1);
      });
    }, 1900);
  }
  // reflexo que segue o mouse dentro da moldura
  if (finePointer) {
    items.forEach((it) => {
      if (!it.frame) return;
      it.frame.addEventListener('pointermove', (e) => {
        const r = it.frame.getBoundingClientRect();
        it.frame.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        it.frame.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      });
    });
  }

  /* ---------------------------------------------------------------------
     Abertura: a constelação dos trabalhos (um ponto de luz por projeto)
     --------------------------------------------------------------------- */
  const hero = $('#inicio');
  const sky = $('#pfSky');
  const Sky = { k: 0, t0: 0, on: false, hover: -1, px: 0, py: 0, stars: [], dust: [], w: 0, h: 0 };
  if (sky && sky.getContext) {
    const ctx = sky.getContext('2d');
    const SPOTS = [[0.06, 0.6], [0.17, 0.24], [0.3, 0.7], [0.42, 0.34], [0.53, 0.86], [0.6, 0.1], [0.7, 0.56], [0.79, 0.28], [0.89, 0.74], [0.97, 0.42], [0.24, 0.98], [0.48, 0.0], [0.12, 0.9], [0.84, 0.98]];
    const rnd = rng(42);
    Sky.dust = Array.from({ length: 70 }, () => ({ x: rnd(), y: rnd(), r: 0.4 + rnd() * 1.1, p: rnd() * 6.28, z: 0.2 + rnd() * 0.6 }));
    const layout = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = sky.getBoundingClientRect();
      Sky.w = r.width; Sky.h = r.height;
      sky.width = Math.round(r.width * dpr); sky.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const narrow = r.width < 700 || r.height > r.width * 1.1;
      const box = narrow ? [0.1, 0.9, 0.12, 0.42] : [0.46, 0.95, 0.14, 0.5];
      Sky.narrow = narrow;
      Sky.stars = items.map((it, i) => {
        const s = SPOTS[i % SPOTS.length];
        return { it, x: (box[0] + s[0] * (box[1] - box[0])) * r.width, y: (box[2] + s[1] * (box[3] - box[2])) * r.height, z: 0.5 + ((i * 37) % 10) / 14, name: it.el.dataset.name };
      }).sort((a, b) => a.x - b.x);
    };
    const draw = (now) => {
      if (!Sky.on) return;
      const t = now / 1000;
      const k = reduced ? 1 : clamp((now - Sky.t0) / 2600);
      const { w, h, stars } = Sky;
      ctx.clearRect(0, 0, w, h);
      Sky.dust.forEach((d) => {
        ctx.globalAlpha = 0.16 + 0.2 * (0.5 + 0.5 * Math.sin(t * 0.9 + d.p));
        ctx.fillStyle = '#C5D2D6';
        ctx.beginPath(); ctx.arc(d.x * w + Sky.px * d.z * 14, d.y * h * 0.86 + Sky.py * d.z * 14, d.r, 0, 6.2832); ctx.fill();
      });
      const pos = stars.map((s) => ({ s, x: s.x + Sky.px * s.z * 22, y: s.y + Sky.py * s.z * 22 }));
      // o traço de luz que liga os pontos
      const seg = k * (pos.length - 1);
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(9,239,241,0.26)'; ctx.globalAlpha = 1;
      ctx.beginPath();
      for (let i = 0; i < pos.length - 1; i++) {
        const f = clamp(seg - i);
        if (f <= 0) break;
        const a = pos[i], b = pos[i + 1];
        if (i === 0) ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f);
      }
      ctx.stroke();
      ctx.font = '500 9px Montserrat, Arial, sans-serif';
      ctx.textBaseline = 'middle';
      pos.forEach((p, i) => {
        const on = clamp(seg - i + 1);
        if (on <= 0) return;
        const hot = Sky.hover === i;
        const tw = 0.72 + 0.28 * Math.sin(t * 1.3 + i * 1.7);
        const R0 = (hot ? 34 : 22) * (0.6 + 0.4 * on);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R0);
        g.addColorStop(0, 'rgba(9,239,241,' + (0.5 * on * tw).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(9,239,241,0)');
        ctx.globalAlpha = 1; ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, R0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = '#F2FFFF'; ctx.globalAlpha = on;
        ctx.beginPath(); ctx.arc(p.x, p.y, hot ? 3.2 : 2.1, 0, 6.2832); ctx.fill();
        if (!Sky.narrow || hot) {
          ctx.globalAlpha = on * (hot ? 1 : 0.5);
          ctx.fillStyle = hot ? '#09EFF1' : '#B9C0C5';
          const label = p.s.name.toUpperCase().split('').join(' ');
          const tw2 = ctx.measureText(label).width;
          const right = p.x + 14 + tw2 < w - 12;
          ctx.fillText(label, right ? p.x + 12 : p.x - 12 - tw2, p.y + 1);
        }
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    };
    Sky.start = () => { if (Sky.on) return; Sky.on = true; requestAnimationFrame(draw); };
    Sky.stop = () => { Sky.on = false; };
    Sky.ignite = () => { Sky.t0 = performance.now(); };
    layout();
    window.addEventListener('resize', layout);
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? Sky.start() : Sky.stop()))).observe(hero);
    else Sky.start();
    if (finePointer) {
      const near = (e) => {
        const r = sky.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        let best = -1, bd = 30 * 30;
        Sky.stars.forEach((s, i) => { const d = (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y); if (d < bd) { bd = d; best = i; } });
        return best;
      };
      hero.addEventListener('pointermove', (e) => {
        Sky.px = (e.clientX / window.innerWidth - 0.5) * -1;
        Sky.py = (e.clientY / window.innerHeight - 0.5) * -1;
        Sky.hover = near(e);
        hero.classList.toggle('is-star', Sky.hover >= 0);
      });
      hero.addEventListener('pointerleave', () => { Sky.hover = -1; hero.classList.remove('is-star'); });
      hero.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        const i = near(e);
        if (i >= 0) jumpTo(Sky.stars[i].it.el);
      });
    }
  }

  /* ---------------------------------------------------------------------
     Carregamento (a mesma logo que se acende do site)
     --------------------------------------------------------------------- */
  const loader = $('#loader');
  const loaderCount = $('#loaderCount');
  const ldClip = $('#ldClipRect');
  const ldFront = $('#ldFront');
  const ldHot = $('#ldHotRect');
  const paintLoader = (p) => {
    const x = -12 + 1364 * p;
    if (ldClip) ldClip.setAttribute('width', Math.max(0, x + 20).toFixed(1));
    if (ldFront) ldFront.setAttribute('x', (x - 1.5).toFixed(1));
    if (ldHot) ldHot.setAttribute('x', (x - 170).toFixed(1));
    if (loaderCount) loaderCount.textContent = String(Math.round(p * 100)).padStart(3, '0');
  };
  const load = { fonts: 0, page: 0 };
  let shown = 0;
  let loaderDone = false;
  const t0 = performance.now();
  function loaderTick() {
    if (loaderDone) return;
    const target = load.fonts * 0.5 + load.page * 0.5;
    shown += (target - shown) * 0.1 + 0.002;
    shown = Math.min(shown, target);
    paintLoader(shown);
    if (shown >= 0.999 && performance.now() - t0 > 900) {
      loaderDone = true;
      paintLoader(1);
      if (loader) loader.classList.add('is-full');
      setTimeout(finishLoading, reduced ? 0 : 480);
    } else requestAnimationFrame(loaderTick);
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => (load.fonts = 1));
  if (document.readyState === 'complete') load.page = 1;
  else window.addEventListener('load', () => (load.page = 1));
  setTimeout(() => { load.fonts = load.page = 1; }, 5000); // nunca prender ninguém
  requestAnimationFrame(loaderTick);

  function finishLoading() {
    loaderDone = true;
    paintLoader(1);
    if (loader) loader.classList.add('is-done');
    body.classList.remove('is-loading');
    window.scrollTo(0, 0);
    if (lenis) lenis.start();
    header.classList.add('show-brand');
    if (hero) hero.classList.add('is-in');
    if (Sky.ignite) Sky.ignite();
    const label = $('.pf-hero__label');
    if (label) scramble(label);
    // veio de outra página apontando para um trabalho: vai direto nele
    const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) setTimeout(() => jumpTo(target), 500);
  }

  /* ---------------------------------------------------------------------
     Rolagem suave
     --------------------------------------------------------------------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.3,
    });
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    window.__lenis = lenis;
  }

  /* ---------------------------------------------------------------------
     Rótulos: as letras se decodificam quando entram em cena
     --------------------------------------------------------------------- */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>_';
  function scramble(el) {
    if (el.__busy || reduced) return;
    const node = Array.from(el.childNodes).reverse().find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!node) return;
    const final = el.__final || (el.__final = node.textContent);
    el.__busy = true;
    const start = performance.now();
    const dur = 700;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const reveal = Math.floor(t * final.length);
      let out = '';
      for (let i = 0; i < final.length; i++) {
        const ch = final[i];
        out += i < reveal || /\s/.test(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      node.textContent = out;
      if (t < 1) requestAnimationFrame(tick);
      else { node.textContent = final; el.__busy = false; }
    };
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && !reduced) {
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { scramble(e.target); so.unobserve(e.target); } }), { threshold: 0.6 });
    $$('[data-scramble]').forEach((el) => so.observe(el));
  }

  /* ---------------------------------------------------------------------
     Cabeçalho, barra de progresso e botões flutuantes
     --------------------------------------------------------------------- */
  const header = $('#header');
  const progress = $('#progressBar');
  const waFloat = $('#waFloat');
  const soundFloat = $('#soundFloat');
  const toTop = $('#toTop');
  const ctaEl = $('#conversa');
  let ctaInView = false;
  let lastY = 0;
  if ('IntersectionObserver' in window && ctaEl) {
    // na chamada final o WhatsApp flutuante sai (o botão de lá já leva ao WhatsApp)
    new IntersectionObserver((es) => es.forEach((e) => { ctaInView = e.isIntersecting; onScroll(lenis ? lenis.scroll : window.scrollY); }), { threshold: 0.2 }).observe(ctaEl);
  }
  function onScroll(y) {
    const vh = window.innerHeight;
    header.classList.toggle('is-solid', y > 40);
    if (y > vh * 1.1 && y > lastY + 4) header.classList.add('is-hidden');
    else if (y < lastY - 4 || y < vh) header.classList.remove('is-hidden');
    lastY = y;
    const max = document.documentElement.scrollHeight - vh;
    if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (waFloat) waFloat.classList.toggle('is-on', y > vh * 0.7 && !ctaInView);
    if (soundFloat) soundFloat.classList.toggle('is-shown', y > vh * 1.1);
    if (toTop) {
      toTop.classList.toggle('is-shown', y > vh * 1.8);
      toTop.classList.toggle('is-high', !!waFloat && waFloat.classList.contains('is-on'));
    }
    updateTilt();
  }
  if (lenis) lenis.on('scroll', (e) => onScroll(e.scroll));
  else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  window.addEventListener('resize', updateTilt);
  onScroll(0);

  /* ---------------------------------------------------------------------
     Pulos longos: cortina rápida, pula direto e abre de novo
     --------------------------------------------------------------------- */
  const curtain = $('#curtain');
  function goTo(y, done) {
    const from = lenis ? lenis.scroll : window.scrollY;
    const far = Math.abs(y - from) > window.innerHeight * 1.6;
    const land = () => onScroll(y);
    if (reduced || !curtain || !far) {
      if (lenis) lenis.scrollTo(y, reduced ? { immediate: true, force: true } : { duration: 1.1 });
      else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
      setTimeout(() => { land(); if (done) done(); }, reduced ? 30 : 1150);
      return;
    }
    curtain.classList.add('is-on');
    setTimeout(() => {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
      land();
      setTimeout(() => { curtain.classList.remove('is-on'); if (done) done(); }, 320);
    }, 420);
  }
  function jumpTo(el) {
    if (!el || el.hidden) return;
    const y = el.getBoundingClientRect().top + (lenis ? lenis.scroll : window.scrollY);
    goTo(Math.max(0, y), () => { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); });
  }
  if (toTop) toTop.addEventListener('click', () => goTo(0, () => { const a = $('#header .brand'); if (a) a.focus({ preventScroll: true }); }));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const el = id.length > 1 && document.getElementById(id.slice(1));
    if (!el) return;
    e.preventDefault();
    if (id === '#inicio') goTo(0); else jumpTo(el);
  });

  /* ---------------------------------------------------------------------
     Índice: prévia do trabalho acompanhando o cursor
     --------------------------------------------------------------------- */
  const peek = $('#pfPeek');
  if (peek && finePointer && !reduced && list) {
    const screen = $('.pf-frame__screen', peek);
    let tx = 0, ty = 0, x = 0, y = 0, cur = null;
    const show = (it) => {
      if (cur !== it) {
        cur = it;
        peek.style.setProperty('--acc', getComputedStyle(it.el).getPropertyValue('--acc'));
        screen.dataset.art = it.screen.dataset.art || '';
        screen.dataset.variant = it.screen.dataset.variant || '';
        if (it.screen.dataset.shot) screen.dataset.shot = it.screen.dataset.shot; else delete screen.dataset.shot;
        if (it.screen.dataset.shots) screen.dataset.shots = it.screen.dataset.shots.split(',')[0]; else delete screen.dataset.shots;
        mountScreen(screen);
        peek.classList.remove('is-lit');
        void peek.offsetWidth;
        peek.classList.add('is-lit', 'is-near');
      }
      peek.classList.add('is-on');
    };
    items.forEach((it) => {
      const a = $('a', it.li);
      a.addEventListener('pointerenter', () => show(it));
      a.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
    });
    list.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    gsap.ticker.add(() => {
      if (!peek.classList.contains('is-on')) { x = tx; y = ty; return; }
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      const w = peek.offsetWidth, h = peek.offsetHeight;
      const lr = list.getBoundingClientRect();
      const px = lr.right - w - 64 + (x / window.innerWidth - 0.5) * 60;
      peek.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + (y - h / 2).toFixed(1) + 'px,0) rotate(' + clamp((ty - y) * 0.05, -4, 4).toFixed(2) + 'deg)';
    });
  }

  /* ---------------------------------------------------------------------
     Cursor próprio e botões magnéticos
     --------------------------------------------------------------------- */
  if (finePointer && !reduced) {
    body.classList.add('has-cursor');
    const cursor = $('#cursor');
    const dot = $('.cursor__dot', cursor);
    const ring = $('.cursor__ring', cursor);
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      cursor.style.opacity = '1';
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => (cursor.style.opacity = '0'));
    gsap.ticker.add(() => {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      cursor.classList.toggle('is-hover', cursor.__hover || (hero && hero.classList.contains('is-star')));
    });
    const hoverSel = 'a, button, label, input, textarea, [data-magnetic]';
    document.addEventListener('pointerover', (e) => { if (e.target.closest(hoverSel)) cursor.__hover = true; });
    document.addEventListener('pointerout', (e) => { if (e.target.closest(hoverSel)) cursor.__hover = false; });
    $$('[data-magnetic]').forEach((el) => {
      const qx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
      const qy = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * 0.28);
        qy((e.clientY - r.top - r.height / 2) * 0.4);
      });
      el.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  applyFilter('all');

  /* ---------------------------------------------------------------------
     Som ambiente (o mesmo do site)
     --------------------------------------------------------------------- */
  const soundBtn = $('#soundToggle');
  if (soundBtn) {
    const LOOP_START = 24.04, LOOP_END = 64.01, VOL = 0.7;
    let ac = null, gain = null, loading = null, started = false, on = false;
    const prepare = () => {
      if (loading) return loading;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return Promise.reject(new Error('sem Web Audio'));
      ac = new AC();
      gain = ac.createGain();
      gain.gain.value = 0;
      gain.connect(ac.destination);
      loading = fetch('assets/media/ambient.mp3')
        .then((r) => r.arrayBuffer())
        .then((buf) => new Promise((ok, err) => ac.decodeAudioData(buf, ok, err)));
      return loading;
    };
    const SFX = { whoosh: 'assets/media/whoosh.mp3' };
    const sfxBuf = {};
    const loadSfx = (name) => {
      if (!sfxBuf[name]) {
        sfxBuf[name] = fetch(SFX[name])
          .then((r) => r.arrayBuffer())
          .then((buf) => new Promise((ok, err) => ac.decodeAudioData(buf, ok, err)));
        sfxBuf[name].catch(() => { delete sfxBuf[name]; });
      }
      return sfxBuf[name];
    };
    // clique do interruptor: sintetizado na hora (curto e seco)
    const click = (vol) => {
      const n = Math.floor(ac.sampleRate * 0.03);
      const b = ac.createBuffer(1, n, ac.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
      const src = ac.createBufferSource();
      src.buffer = b;
      const f = ac.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 0.9;
      const g = ac.createGain();
      g.gain.value = vol;
      src.connect(f); f.connect(g); g.connect(ac.destination);
      src.start();
    };
    // luzes acendendo: clique + zumbido elétrico que pisca junto com os LEDs na tela
    const lightsOnSound = (vol) => {
      const t = ac.currentTime + 0.005;
      click(vol * 0.9);
      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = 0.7;
      const g = ac.createGain();
      g.gain.value = 0;
      const o1 = ac.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 120;
      const o2 = ac.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 240;
      const g2 = ac.createGain(); g2.gain.value = 0.5;
      o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(ac.destination);
      const G = 0.07 * vol;
      [[0.05, 0.95], [0.12, 0.12], [0.17, 1], [0.26, 0.3], [0.33, 1]].forEach(([dt, a]) => g.gain.setTargetAtTime(G * a, t + dt, 0.006));
      g.gain.setTargetAtTime(G * 0.3, t + 0.42, 0.12);
      g.gain.setTargetAtTime(0, t + 0.85, 0.3);
      o1.start(t); o2.start(t); o1.stop(t + 2.8); o2.stop(t + 2.8);
    };
    sfx = (name, vol = 0.8) => {
      if (!on || !ac) return;
      if (name === 'click') { click(vol); return; }
      if (name === 'lights') { lightsOnSound(vol); return; }
      if (!SFX[name]) return;
      loadSfx(name).then((buffer) => {
        if (!on) return;
        const src = ac.createBufferSource();
        src.buffer = buffer;
        const g = ac.createGain();
        g.gain.value = vol;
        src.connect(g);
        g.connect(ac.destination);
        src.start();
      }).catch(() => {});
    };
    const setUI = () => {
      [soundBtn, soundFloat].forEach((b) => {
        if (!b) return;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.setAttribute('aria-label', on ? 'Desligar o som ambiente' : 'Ligar o som ambiente');
      });
      if (soundFloat) soundFloat.dataset.tip = on ? 'Desligar o som' : 'Ligar o som';
    };
    if (soundFloat) soundFloat.addEventListener('click', () => soundBtn.click());
    soundBtn.addEventListener('click', () => {
      on = !on;
      setUI();
      if (on) {
        const ready = prepare();
        loadSfx('whoosh').catch(() => {});
        ready.then((buffer) => {
          if (!on) return;
          if (!started) {
            const src = ac.createBufferSource();
            src.buffer = buffer;
            src.loop = true;
            src.loopStart = LOOP_START;
            src.loopEnd = Math.min(LOOP_END, buffer.duration);
            src.connect(gain);
            src.start(0, LOOP_START);
            started = true;
          }
          ac.resume();
          gain.gain.cancelScheduledValues(ac.currentTime);
          gain.gain.setTargetAtTime(VOL, ac.currentTime, 0.8);
        }).catch(() => { on = false; setUI(); });
      } else if (ac) {
        gain.gain.cancelScheduledValues(ac.currentTime);
        gain.gain.setTargetAtTime(0, ac.currentTime, 0.25);
        setTimeout(() => { if (!on) ac.suspend(); }, 1400);
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (!ac || !on) return;
      if (document.hidden) ac.suspend(); else ac.resume();
    });
  }

  /* ---------------------------------------------------------------------
     Rodapé: um míssil de luz cruza a logo e vai preenchendo as letras
     --------------------------------------------------------------------- */
  const footLogo = $('#footLogo');
  if (footLogo) {
    const clipRect = $('#flClipRect');
    const hotRect = $('#flHotRect');
    const missile = $('#flMissile');
    const sparksG = $('#flSparks');
    const FULL = 2400;
    const START = -170;
    const END = 1340 + 560;
    const DUR = 1350;
    const ease = (t) => 0.16 * t + 0.84 * t * t;
    const fillTo = (x) => clipRect.setAttribute('width', Math.max(0, x + 400).toFixed(1));
    const ghost = () => {
      fillTo(-400); hotRect.setAttribute('x', '-900');
      missile.setAttribute('transform', 'translate(-900 0)'); missile.style.opacity = '0';
      footLogo.classList.remove('is-done');
    };
    const done = () => {
      fillTo(FULL); hotRect.setAttribute('x', '-900'); missile.style.opacity = '0';
      footLogo.classList.remove('is-done'); void footLogo.getBoundingClientRect(); footLogo.classList.add('is-done');
    };
    if (reduced || !('IntersectionObserver' in window)) fillTo(FULL);
    else {
      ghost();
      const NS = 'http://www.w3.org/2000/svg';
      const sparks = Array.from({ length: 26 }, () => {
        const el = document.createElementNS(NS, 'circle');
        el.setAttribute('fill', '#BFFCFD'); el.setAttribute('r', '2'); el.style.opacity = '0';
        sparksG.appendChild(el);
        return { el, life: 0, x: 0, y: 0, vx: 0, vy: 0 };
      });
      let running = false;
      let ft0 = 0;
      let last = 0;
      const render = (t, dt) => {
        const x = START + (END - START) * ease(t);
        missile.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
        missile.style.opacity = String(Math.min(1, t / 0.05));
        fillTo(Math.min(x, FULL));
        hotRect.setAttribute('x', (x - 180).toFixed(1));
        if (t < 1 && x > -60 && x < 1420) {
          for (let k = 0; k < 2; k++) {
            const s = sparks.find((p) => p.life <= 0);
            if (!s) break;
            s.life = 0.35 + Math.random() * 0.2;
            s.x = x - 10 - Math.random() * 30; s.y = 63.5 + (Math.random() - 0.5) * 16;
            s.vx = -(90 + Math.random() * 240); s.vy = (Math.random() - 0.5) * 90;
            s.el.setAttribute('r', (1.4 + Math.random() * 2.2).toFixed(1));
          }
        }
        sparks.forEach((s) => {
          if (s.life <= 0) { s.el.style.opacity = '0'; return; }
          s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
          s.el.setAttribute('cx', s.x.toFixed(1)); s.el.setAttribute('cy', s.y.toFixed(1));
          s.el.style.opacity = Math.max(0, Math.min(1, s.life / 0.3)).toFixed(2);
        });
      };
      const frame = (now) => {
        const t = Math.min(1, (now - ft0) / DUR);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        render(t, dt);
        if (t < 1 || sparks.some((s) => s.life > 0)) requestAnimationFrame(frame);
        else { running = false; done(); }
      };
      window.__footMissile = { seek: (t) => { for (let i = 0; i < 12; i++) render(Math.max(0, t - (11 - i) * 0.012), 1 / 60); } };
      const launch = () => {
        if (running) return;
        running = true;
        footLogo.classList.remove('is-done');
        sfx('whoosh');
        ft0 = last = performance.now();
        requestAnimationFrame(frame);
      };
      new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.intersectionRatio >= 0.6) launch();
        else if (!e.isIntersecting && !running) ghost();
      }), { threshold: [0, 0.6] }).observe(footLogo);
    }
  }

  window.addEventListener('load', updateTilt);
})();
