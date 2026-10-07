# 11 — Decisions Log

Este arquivo registra decisões que não devem ser confundidas com ideias provisórias.

## Marca

- Nome: **Velocity**.
- Tagline: **Built for Motion.**
- Conceito visual 01: direção principal.
- Conceito visual 03: direção secundária, mais agressiva/cinematográfica.

## Paleta

- Velocity Black `#0A0A0A`
- Velocity White `#F5F5F3`
- Velocity Lime `#D7FB04`
- Graphite `#181818`
- Carbon `#242629`
- Steel `#8A8F93`
- Muted `#5C6166`

## Tipografia

- Barlow Condensed: display/headings.
- Inter: UI/body.

## Layout

- Desktop: 12 colunas.
- Tablet: 8 colunas.
- Mobile: 4 colunas.
- Layout responsivo deve recompor a página.
- Preferir unidades relativas/fluidas e evitar `px` como padrão.

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- GSAP apenas para scroll avançado
- Lucide React
- Embla Carousel
- Vercel

## Produtos v1

Somente quatro bicicletas:
- Aero Vector
- Trail Rift
- Urban Flow
- E-Line Pulse

## Famílias futuras

A possibilidade de variantes/famílias está aprovada conceitualmente, mas fica fora da primeira versão.

## Assets

- não gerar campanhas finais antes de congelar a Vehicle Bible;
- criar Master Assets primeiro;
- usar referências oficiais em gerações posteriores;
- logo SVG oficial não deve ser reinventada por IA;
- prompts de geração são documentos oficiais no GitHub: se um prompt precisar mudar, ele deve ser atualizado no repositório **antes** da nova geração;
- assets aprovados devem ser salvos como PNG source/master no repositório antes de serem promovidos a fonte de verdade;
- quando um detalhe de branding gerado divergir do asset oficial, o SVG oficial continua sendo a autoridade superior para geometria da marca.

## Aero Vector v1.2

A Vehicle Bible da **Velocity Aero Vector** está congelada como baseline oficial `v1.2`.

Decisões principais:

- categoria Road / Performance;
- quadro monocoque de carbono;
- geometria aero baixa, longa e agressiva;
- top tube quase horizontal;
- down tube profundo/aero;
- dropped seat stays;
- seat tube aero próximo à roda traseira;
- garfo aero;
- cockpit one-piece totalmente integrado;
- cabeamento invisível;
- rodas 700c;
- aros de carbono com **55 mm**;
- pneus slick pretos de aparência aproximada de 28 mm;
- freios hidráulicos a disco;
- drivetrain eletrônico road 2x12;
- front derailleur presente;
- pedal road clipless preto como parte da identidade mecânica congelada;
- componentes brand-neutral e predominantemente escuros;
- Carbon Graphite matte/satin como base;
- **logo completa oficial Velocity** aplicada tonalmente em dark/graphite no down tube;
- `VECTOR` pequeno no top tube próximo ao seat tube;
- Vector Line lime como assinatura gráfica direcional do frame;
- slashes lime bilaterais/simétricos nas faces externas do garfo, visíveis conforme câmera/oclusão;
- canote aero e selim estreito de performance;
- nenhum branding real de terceiros inventado.

### Hierarquia oficial de branding da bicicleta

1. **Logo completa Velocity:** down tube, aplicação principal da marca.
2. **VECTOR:** identificação pequena do modelo no top tube.
3. **Velocity Mark:** aplicações secundárias pequenas, principalmente rodas.
4. **Vector Line:** assinatura gráfica exclusiva do modelo.

A logo completa não deve ser removida do design oficial apenas para facilitar geração por IA. Limitações de ferramenta não definem o produto.

### Master Asset Set — concluído

A **Velocity Aero Vector possui 8/8 Master Assets oficiais aprovados**:

1. **Side Profile Master** — `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`
2. **Front 3/4 Master** — `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`
3. **Rear 3/4 Master** — `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`
4. **Front View Master** — `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`
5. **Frame Detail Master** — `assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png`
6. **Cockpit Detail Master** — `assets/bikes/aero/vector/master/aero-vector-cockpit-detail-master.png`
7. **Wheel / Brake Detail Master** — `assets/bikes/aero/vector/master/aero-vector-wheel-brake-detail-master.png`
8. **Drivetrain Detail Master** — `assets/bikes/aero/vector/master/aero-vector-drivetrain-detail-master.png`

O Drivetrain Detail Master foi o oitavo e último asset desta sequência. Seu source PNG foi verificado no `main` com blob SHA:

`8388d6ec651199b07d98ea7b1460225a8a7a66bb`

A fase de Master Assets da Aero Vector está encerrada.

### Regras de autoridade visual

A partir do encerramento do conjunto:

- a Vehicle Bible define as invariantes do produto;
- os oito PNGs aprovados materializam essas invariantes visualmente;
- o Side Profile Master continua sendo a principal referência lateral/global;
- Masters de detalhe devem ser usados para suas áreas específicas;
- `assets/brand/velocity-logo.svg` e `assets/brand/velocity-mark.svg` permanecem autoridades superiores para geometria exata da marca;
- artefatos generativos não devem criar novos componentes, logos, grafismos ou regras de produto.

### Próxima etapa

> **Vehicle Bible 02 — Velocity Trail Rift**

## Component System

A versão atual é considerada **v1 provisória** e pode ser refinada durante páginas reais.
