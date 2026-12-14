# Prumo

Um tema da vitrine nova da Yampi para catálogos grandes e técnicos: ferramentas, material de construção, elétrica,
hidráulica, autopeças, utilidades e atacado. Denso e organizado, com a informação em primeiro lugar, busca em destaque e
compra em quantidade. São as seções, os modelos de página e os componentes que desenham as páginas da loja.

## Usar numa loja

Instale o Prumo pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código do painel
ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Cabeçalho** em três andares (barra de atendimento com telefone, WhatsApp e CNPJ da loja; logo, busca grande, conta
  e carrinho; barra de departamentos), em dois andares ou compacto, com o botão "Todos os departamentos" abrindo um
  mega menu em lista com painel ou em colunas.
- **Página inicial:** banner com destaques ao lado, banner largo ou busca em destaque; departamentos com ícones, em
  lista com subcategorias ou em cartões; ofertas do dia com contagem regressiva; vitrine com abas; compra em
  quantidade; ranking de mais vendidos; para empresas; marcas; perguntas frequentes.
- **Card** em ficha (código, disponibilidade, Pix, parcelas e quantidade com botão), vitrine ou simples, com compra
  rápida e segunda foto. Na listagem, o cliente troca entre grade e lista.
- **Produto** em três colunas (fotos, compra e garantias), duas colunas ou técnico (especificações ao lado das fotos),
  com a tabela de preço por quantidade, variações em tabela, especificações técnicas, downloads, compre junto,
  avaliações e dúvidas, relacionados e barra de compra fixa.
- **Landing pages:** o kit de conversão com o desenho do tema e as seções tabela de preço por quantidade,
  especificações em destaque, comparativo, confiança para empresas, perguntas técnicas e barra de compra fixa, com o
  estilo das seções, da compra, da contagem, das garantias e das avaliações nas configurações globais.
- **Presets:** Obra (o padrão: amarelo-segurança, preto e concreto), Aço (azul-aço e laranja) e Oficina
  (verde-industrial e branco), cada um com as cores, as fontes e os estilos de um tema completo.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as miniaturas do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos latin e
latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [IBM Plex Sans Condensed](https://fonts.google.com/specimen/IBM+Plex+Sans+Condensed), da IBM, desenhada por Mike
  Abbink com a Bold Monday.
- [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans), da mesma família.
- [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), da mesma família.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
