# tema-prumo

O Prumo é o tema da vitrine nova da Yampi para catálogos grandes e técnicos. A plataforma da Yampi monta o modelo de
cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso;
este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  quantidade com botão do card (`buy.tsx`, uma ilha), a barra de compra fixa (`buybar.tsx`), a vitrine que a
  categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`), os traçados dos
  ícones (`icons.ts`), o código do navegador e as ilhas (`client.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas das opções do editor (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, mega menu, filtros e ordenação são popover;
   abas, grade ou lista e as informações do produto são `input` de rádio com CSS; carrosséis são scroll-snap, com
   setas do próprio CSS (`::scroll-button`) onde o navegador tem. Uma ilha é um componente `'use client'`, exportado
   pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. A do tema é a `QtyBuy` (`src/buy.tsx`).
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--btn`, `--mark`), que o esquema de cores (`data-scheme`)
   de cada seção troca. O destaque como texto sobre fundo escuro usa `--c-accent-ink`. Cor fixa no CSS, só no que fica
   sobre foto.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as configurações globais.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, menu, carrinho, rodapé, card,
   banner principal, departamentos, página de produto, galeria, filtros e landing page) moram nas configurações
   globais, e não nas seções: preset só muda o que é global.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. A classe da seção (`Block`, pelo `name`) não
    repete a de um elemento de dentro dela.
12. **Dado do lojista não se passa por dado da loja.** Número que o lojista escreve (prazo, faixas, números da
    empresa, linhas do comparativo) leva o aviso `manual` no schema da seção e nunca vem preenchido no padrão.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, tabela de preço por quantidade, especificações em destaque, comparativo, imagem e texto, confiança para
  empresas, avaliações, perguntas técnicas, perguntas frequentes e barra de compra fixa), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão. Cada uma desenha só com `model.page === 'landing'`, leva só o
  `index.tsx` e tem o invólucro do tema (`lp-*`), com o estilo escolhido no grupo "Landing page" das configurações
  globais: estilo das seções (`lp_style`, no `<main>`), bloco de compra, contagem, garantias, avaliações, barra fixa e
  a cor do botão de compra.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  tamanho das fotos e os textos da página de produto (`sections/product-main/`).
- Seções do tema que valem na landing page: `price-table` (faixas reais do produto), `spec-highlights` (as primeiras
  linhas das especificações do produto ou itens escritos), `compare` (o produto da página e outros modelos, ou ele e
  uma alternativa), `business-proof` (os dados da empresa do cadastro da loja), `tech-faq` (as dúvidas respondidas do
  produto e perguntas escritas), `buy-bar`, `product-specs`, `product-variants`, `product-downloads`, `bulk`,
  `brands` e as de conteúdo (`banners`, `faq`, `image-text`, `products`, `rich-text`, `testimonials`, `trust-bar`).
- A barra de compra fixa aparece quando o bloco de compra sai da tela, por animação ligada à rolagem
  (`view-timeline` no `.buy` e `timeline-scope` no `<main>` ou no `.pdp`); sem esse recurso no navegador, ela fica
  escondida.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- A escolha entre grade e lista são dois rádios fora dessa área (`.listing-shell`): ela fica ao filtrar e ao paginar.
  A lista usa container queries no `.products`, então a mesma linha serve à vitrine, ao ranking e à compra em
  quantidade.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca. No estilo
  de barra no topo, o `FilterBar` fica no computador e o painel, no celular.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e as vitrines ganham uma coluna.
- O layout do produto (`product_layout`) arruma as peças da `ProductView` com `display: contents` no `.product`:
  três colunas (fotos, compra e a coluna de garantias e atendimento), duas colunas ou técnico (as especificações entre
  as fotos e a compra). A tabela de preço por quantidade é a lista de faixas da própria `ProductView`, desenhada como
  tabela; quem aplica o desconto é o carrinho.
- As especificações passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto.
- "Downloads" lista os links para PDF, planilha ou desenho que o lojista põe na descrição ou nas especificações do
  produto, mais os arquivos fixos da seção.
- O card lê da listagem a referência (`sku`, quando não é a lista das variações) e a marca, que o tipo do card não
  declara; sem elas, o card fica sem a linha.

## Estilo do tema

- **Segmento:** catálogos grandes e técnicos: ferramentas, material de construção, elétrica, hidráulica, autopeças,
  utilidades e atacado, para quem compra para a obra ou para a empresa.
- **Tom:** utilitário e direto, de balcão de quem entende: a informação vem antes do adjetivo ("Busque por produto,
  marca ou código", "Compre em quantidade e economize", "Dúvida técnica?"). Os textos falam de departamento, código,
  faixa de preço, nota fiscal, CNPJ e entrega, sem prometer o que a loja não cadastrou.
- **Tipografia:** IBM Plex Sans Condensed nos títulos (700), estreita, para caber muito na linha; IBM Plex Sans no
  texto, em 15px; IBM Plex Mono para código, referência, rótulos e números de apoio. Preço em condensada com
  algarismos tabulares. O editor oferece ainda a Plex Sans larga e a Mono nos títulos.
- **Cores (Obra):** branco e cinza-concreto (`--c-surface`), preto quase puro no texto, no cabeçalho e no rodapé, e o
  amarelo-segurança (`--c-accent`) na barra de departamentos, nos botões e nas marcações. `--c-sale` vermelho só no
  selo de desconto, `--c-save` verde no Pix, na economia e na disponibilidade. A faixa zebrada (`--hazard`) marca
  banner, rodapé e ofertas.
- **Formas e ritmo:** cantos de 2px, linhas de 1px e a grade de cards colada (contorno de 1px, sem vão), como uma
  folha de catálogo; sombra só no que flutua. Página de até 1440px e seções de 36 a 68px vezes `spacing`.
- **Variações:** cabeçalho em três andares, dois andares ou compacto; mega menu em lista com painel ou em colunas;
  carrinho em gaveta, janela ou sob o ícone; rodapé em colunas com contato, com faixa de ajuda ou compacto; card em
  ficha, vitrine ou simples, com quantidade e botão, compra rápida ou sem compra; galeria com miniaturas ao lado,
  embaixo ou em grade; filtros na lateral, numa barra no topo ou num painel; banner com destaques ao lado, largo ou
  com a busca em destaque; departamentos com ícones, em lista com subcategorias ou em cartões; produto em três
  colunas, duas colunas ou técnico; landing page em quadros, aberta ou em faixas.
- **Presets:** Obra (o padrão), Aço (azul-aço e laranja, Plex Sans larga nos títulos, cantos de 6px, dois andares,
  banner largo, card de vitrine, produto em duas colunas, filtros no topo) e Oficina (verde-industrial sobre branco,
  Plex Mono em maiúsculas nos títulos, cantos retos, cabeçalho compacto e claro, busca em destaque, card simples,
  produto técnico, filtros num painel).
- **Fotos:** produto recortado em fundo branco, inteiro no card (o ajuste padrão não corta); banners com o produto em
  uso, na obra ou na bancada, sem rosto identificável nem logo de fabricante. Sem foto, o banner desenha o prumo sobre
  uma grade técnica.
- **Evite:** ar demais, tipografia delicada, cantos redondos e pílulas no padrão, amarelo em texto sobre fundo claro e
  número de prova social sem fonte.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768, 1440 e 1920 px de largura e nos três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
