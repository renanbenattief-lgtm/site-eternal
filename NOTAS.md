# Site da ETERNAL: notas de trabalho

Este arquivo e a pasta `tools/` não vão para o site no ar (ver `.vercelignore`).

## Como o site é publicado

- O site no ar sai deste repositório: cada envio para a `main` publica na Vercel.
- `vercel.json` usa endereços limpos (`/escritorio`, `/portfolio`, `/#secao`).
- **Não apagar nem mexer**: `relatorio.html`, `assets/relatorio/` e as regras de `/relatorio` e `/r/:token`
  em `vercel.json`. São da página de relatórios, que mora no mesmo repositório e é mantida à parte.
- Antes de enviar: `git pull --rebase origin main` (outras frentes também enviam para cá).

## Páginas

| Página | Arquivos próprios |
| --- | --- |
| Inicial (`index.html`) | `assets/js/main.js`, `particles.js`, `demo.js`, `city.js` (cidade 3D, carregada só perto da seção) |
| Escritório (`escritorio.html`) | `assets/css/office.css`, `assets/js/office.js`, `assets/office/` |
| Portfólio (`portfolio.html`) | `assets/css/portfolio.css`, `assets/js/portfolio.js` |

`assets/css/site.css` é comum a todas (cores, fontes, cabeçalho, rodapé, botões).

## Regras que valem para o site inteiro

- Os efeitos rodam em qualquer aparelho, mesmo com "reduzir movimento" ligado. A versão parada
  (`.reduced`) só entra se a biblioteca de animação não carregar ou com `?estatico` no endereço.
- O nome de nenhuma ferramenta de IA aparece no site: usar "inteligência artificial".
- A ETERNAL não faz "publicidade": o assunto é presença no digital. Texto claro, sem exagero e sem promessa.
- Não desenhar os logos oficiais de redes sociais.
- Contato do site: WhatsApp (41) 99697-4910.

## Portfólio

- **Sem marcas de clientes à vista.** Cada trabalho aparece pelo tipo de projeto e pelo segmento da empresa.
  Só os trabalhos da própria ETERNAL (ETERNAL HUB e relatórios online) aparecem com nome.
  Sem link para site de cliente e sem número de resultado.
- Cada trabalho é um `<article class="pf-case">` em `portfolio.html`. O índice, a numeração, os filtros e a
  constelação da abertura são montados sozinhos a partir desses blocos: para incluir ou tirar um trabalho,
  basta incluir ou tirar o bloco.
- A página apresenta "alguns dos trabalhos que já fizemos": não mostrar quantidade de trabalhos nem
  contagem nos filtros.
- **Telas reais** (pedido do Renan, dez/2026): 9 dos 11 trabalhos mostram telas de verdade, trocando sozinhas
  enquanto o trabalho está à vista: `data-shots="nome-1,nome-2,nome-3"` no `.pf-frame__screen` aponta para
  `assets/portfolio/nome-N.webp` (1440x900, WebP). Painel do ouro e Símbolo lapidado continuam com a ilustração
  (`data-art`), por não haver tela que dê para mostrar.
- Regras das telas: logo e nome do cliente sempre desfocados; nos sistemas, só dados de exemplo (nomes,
  telefones e valores inventados). Nada de dado real de cliente. Conferir cada imagem ampliada antes de publicar.
- Como as telas foram feitas: cada projeto do GitHub do Renan rodou aqui, com um banco de mentira
  (`tools/capturas/mocksb.js` + os dados de `tools/capturas/exemplos/`), e o navegador automático tirou as
  fotos já com a marca desfocada (`tools/capturas/lib.js`). `finish.py` aplica borrões extras por região e
  gera o WebP. As fotos de bateria dos anúncios de exemplo são renderizadas com marcas inventadas
  (`tools/capturas/bateria/`). Para refazer: `cd tools/capturas && npm install`; nos projetos em TanStack,
  rodar `python3 tools/capturas/pin.py <projeto>` antes do `npm install` (fixa as versões do bun.lock).
- Sem tela real, a capa é uma ilustração desenhada em código (`ART` em `assets/js/portfolio.js`, uma por `data-art`).
- Filtros: `data-cat` aceita `site`, `sistema`, `tech`, `marca` (pode ter mais de um).

## Cabeçalho

O menu tem um conjunto de itens para cada faixa de largura (bloco "cabeçalho por largura" no fim de
`site.css`). Nada ali pode encolher nem quebrar linha. Ao incluir ou tirar um item do menu, rodar
`node tools/test/header.js` e ajustar as faixas até passar nas três páginas.

## Ferramentas (`tools/`)

```
python3 tools/serve.py 8765            # site local, com os mesmos endereços limpos da Vercel
python3 tools/stamp.py                 # atualiza o ?v= dos css/js nas páginas (rodar depois de editar)
node tools/test/header.js [fotos]      # cabeçalho em todas as larguras, nas três páginas
node tools/test/portfolio.js <fotos> desktop|iphone|android [reduzido]
python3 tools/build_preview.py [pasta] # monta a prévia de aprovação (páginas com tudo embutido)
node tools/test/preview.js <pasta> [fotos]   # confere a prévia montada, navegando entre as páginas
```

Os testes usam o Playwright já instalado e precisam do `serve.py` rodando na porta 8765
(menos o `preview.js`, que sobe o próprio servidor).

## Prévia de aprovação

Mudança grande passa primeiro pela prévia privada, e só vai para a `main` depois do "ok".
A prévia leva três páginas (`index.html` como principal, `escritorio.html` e `portfolio.html`) e os
arquivos de `assets/` usados por elas (imagens, vídeos, sons, `assets/js/city.js`), que só precisam ser
reenviados quando mudam.
