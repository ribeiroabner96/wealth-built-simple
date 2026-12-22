# Wealth Built Simple — Site v2 (Amazon EUA via Pinterest)

Nova versão do site intermediário, construída em 2026-12-21 a pedido do Abner e
**publicada em 2026-12-21 com aprovação explícita dele** em
https://wealth-built-simple.ribeiroabner96.workers.dev/ (push no repo
`ribeiroabner96/wealth-built-simple`, branch `main`, que dispara o Cloudflare Worker
`wealth-built-simple`). A pasta oficial publicada é `../site/` (cópia desta v2, sem
`templates/`); esta pasta `site-v2/` guarda também o modelo interno de produto.
Nenhuma página antiga foi apagada; todas as URLs antigas continuam existindo.

## O que mudou na v2

- Visual profissional americano, celular primeiro: verde-pinho profundo + creme quente,
  verde-moeda de assinatura, botão âmbar bem visível, tipografia editorial nos títulos.
- Página inicial de marca: hero com promessa clara, áreas de foco (cozinha, geladeira,
  pia/bancada, organização), "como funciona" transparente (Pin → página do produto → Amazon),
  grade das 10 categorias, guias salváveis e captura de e-mail.
- Página `/us/` e as 10 páginas de categoria com texto de dor real, checklist
  "o que procuramos" e estado vazio honesto ("primeiros produtos a caminho").
- Guias salváveis (conteúdo real, sem produto falso):
  `/us/guides/small-kitchen-counter-reset/` e `/us/guides/fridge-zones-that-stick/`,
  prontos para receber Pin salvável.
- Modelo de página de produto em `templates/product-template.html` (noindex, interno):
  foto em uso, benefício curto, caixa de compra com botão fixo no celular ao rolar,
  divulgação de afiliado junto ao botão, "por que escolhemos" e "antes de comprar, confira".
- Páginas legais mantidas e reestilizadas: About, Contact, Affiliate Disclosure,
  Privacy Policy (atualizada para a captura de e-mail), Terms of Use.
- Captura de e-mail na home, categorias, guias e modelo de produto.
  **Provedor de e-mail ainda não conectado**: `EMAIL_FORM_ENDPOINT` em `js/main.js`
  está vazio e o formulário avisa honestamente que o cadastro abre em breve —
  ele não finge cadastro. Ao conectar um provedor (ex.: Buttondown, ConvertKit,
  MailerLite), preencher o endpoint e atualizar a Privacy Policy na mesma mudança.
- Sem dependências externas, sem rastreamento, sem imagem gerada: só HTML/CSS/JS próprios
  e ícones SVG embutidos. Imagens de produto/Pin virão do Nano Banana 3 do Abner.

## v2.1 — mais chamativa (2026-12-21, pedido do Abner)

Ele achou a v2 simples demais e pediu visual que segure a pessoa na página
até clicar no produto. Mudanças só em código (CSS/SVG/JS próprios, nenhuma
imagem gerada, nenhum crédito consumido), publicada depois, com a v2.2 clara:

- Home: hero com promessa forte ("Your kitchen is stealing your evenings"),
  moedas flutuantes, **antes/depois arrastável** da bancada em SVG puro,
  faixa de dores em movimento, seção "comece pela sua maior dor", seção dos
  **3 testes de curadoria** (prova de curadoria sem número inventado),
  cards de categoria coloridos com seta, guias com selo "SAVE THIS IDEA"
  e captura de e-mail com benefícios visíveis.
- Página de produto (modelo): selos de curadoria no topo, título de dor,
  foto grande com chips de benefício + espaços de fotos de detalhe,
  benefícios em cards, **caixa de compra com borda animada e botão âmbar
  grande com pulso sutil e brilho ao passar o dedo/mouse**, linha de
  confiança (preço atual/reviews/devolução conferidos na Amazon),
  urgência honesta sem estoque/desconto/prazo inventado, comparativo
  "sem × com", perguntas frequentes, guias relacionados, CTA final e
  botão fixo no celular com o nome do produto.
- Movimento: cards sobem ao aparecer na tela, hover com elevação em tudo,
  respeito a `prefers-reduced-motion`, conteúdo legível sem JavaScript.
- Validação refeita: 21 páginas, links internos resolvem, divulgação de
  afiliado em todas, nenhum preço/desconto/estoque, botão com texto exato
  (3× no modelo), `products.json` continua vazio.

## Estrutura de URLs (Pin → página → Amazon)

- Home: `/`
- Loja EUA: `/us/`
- Categoria: `/us/<categoria>/` (kitchen, home-organization, home-living, furniture,
  beauty, fashion, electronics, garden, pet-supplies, baby-kids)
- **Produto: `/us/<categoria>/<slug>/`** — é este endereço que vai no Pin, nunca o link
  direto da Amazon e nunca redirecionamento automático.
- Guias salváveis: `/us/guides/<slug>/`
- Imagem do produto: `/images/us/<categoria>/<slug>.jpg` (imagem própria, em uso,
  nunca a foto da Amazon, sem preço na imagem)

## Como publicar o primeiro produto real

1. Abner manda print do produto no app da Amazon + link de afiliado gerado na
   Amazon Associates (computador). Nada de preço, desconto ou estoque na página.
2. Abner gera a imagem no Nano Banana 3: produto fiel e reconhecível, em uso real
   numa casa americana, sem texto de preço. Salvar como
   `images/us/<categoria>/<slug>.jpg` (leve, ideal abaixo de 300 KB).
3. Copiar `templates/product-template.html` para `us/<categoria>/<slug>/index.html`
   e trocar todos os campos `[entre colchetes]`: título com palavra-chave primeiro,
   descrição em inglês, benefícios conferidos no anúncio, botão
   `Check Current Price on Amazon` (texto exato) apontando para o link de afiliado,
   aviso `As an Amazon Associate I earn from qualifying purchases.` junto ao botão.
   Remover a meta `noindex` e ajustar canonical/OG para a URL do produto.
4. Registrar o produto em `products.json` e ligar o card na página da categoria
   (trocar o estado vazio pelo primeiro card real).
5. Só então, com aprovação do Abner: push no GitHub / deploy no Cloudflare,
   testar a página no celular, tocar no botão e conferir se abre o produto certo
   na Amazon EUA. Depois criar o Pin (imagem do Nano Banana, título/descrição em
   inglês com palavra-chave, link = página do produto neste site).
6. Misturar Pin salvável (guia) + Pin de produto, palavra-chave pesquisada antes
   do produto. Nunca apagar página antiga de produto.

## Regras obrigatórias (Amazon Associates)

- Nunca preço fixo, desconto ou estoque na página, na imagem ou no Pin.
- Botão sempre com o texto exato `Check Current Price on Amazon`.
- Aviso `As an Amazon Associate I earn from qualifying purchases.` junto ao link.
- Fluxo Pin → página do produto no site → Amazon. Sem redirect automático,
  sem foto da Amazon, sem link direto do Pin para a Amazon.
- Nunca inventar produto, preço, avaliação, teste ou link de afiliado.
- Quando o domínio próprio chegar: apontar o mesmo site para o domínio do Abner
  e redirecionar o endereço antigo, mantendo as URLs `/us/...` iguais.

## Pré-visualizar localmente

```sh
cd site-v2 && python3 -m http.server 8765
# abrir http://localhost:8765/ e http://localhost:8765/templates/product-template.html
```

## v2.2 — clara e neutra (2026-12-21, aprovação do Abner)

Ele abriu o arquivo local no celular, viu página escura (CSS não carregado fora do
site publicado) e pediu psicologia das cores: ambiente claro para a pessoa querer
ficar. Ajuste publicado: branco/creme bem claro dominante, texto escuro legível,
verde-pinho só em título, faixa de destaque e botão, botão âmbar chamativo,
`color-scheme: light` + `theme-color` claro para o celular não escurecer a página.

## v2.3 — ajuste para celular (2026-12-21, print do Abner)

No celular dele o hero cortava na direita (texto, botões e selos fora da
leitura) e os títulos do antes/depois se sobrepunham na divisão. Causa: o
trecho do título com `white-space:nowrap` forçava a coluna do hero mais
larga que a tela, e os paddings de `.hero-inner`/`.footer-inner` zeravam o
respiro lateral do `.wrap`. Correção publicada no mesmo endereço: título
quebra linha, grades com `minmax(0,1fr)`, respiro lateral restaurado,
botões do hero empilham em largura total no celular, selos quebram linha,
antes/depois sem título sobreposto e sem rotação no celular, categorias em
2 colunas, `overflow-x:clip` e CSS com versão na URL para não ficar preso
em cache antigo.

## v2.4 — botão fixo desde a entrada (2026-12-21, pedido do Abner)

Na página de produto, a barra fixa do celular com o botão
`Check Current Price on Amazon` agora aparece **desde que a pessoa entra**,
sem precisar descer a página (antes só surgia depois que a caixa de compra
saía da tela). É CSS puro, sem gatilho de rolagem; o fim da página ganhou
respiro para a barra não cobrir texto nem rodapé, e o aviso de afiliado vai
junto na própria barra. Vale para o modelo de produto: os próximos já
nascem assim. No computador a barra continua oculta (a caixa de compra fica
visível ao lado da foto).
