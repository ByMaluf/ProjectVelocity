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

## 3D Product Master Pipeline — decisão oficial

Em 2026-10-14, após repetidas falhas de consistência durante a produção da Trail Rift, o projeto mudou a fonte de verdade para os Masters estruturais das linhas ainda não concluídas.

Decisão:

> **Trail Rift, Urban Flow e E-Line Pulse passam a usar um 3D Product Master reutilizável como fonte física oficial para os Master Assets.**

Consequências:

- Blender é a ferramenta de referência para o primeiro pipeline 3D;
- uma bicicleta é construída/adaptada uma vez e reutilizada em múltiplas câmeras;
- branding oficial entra no material/decal 3D a partir dos SVGs oficiais;
- geometria, componentes, logos, materiais e model graphics não devem mudar entre vistas;
- Side Profile, Front 3/4, Rear 3/4, Front View e detalhes passam a ser principalmente câmeras/renders do mesmo Product Master;
- AI image generation deixa de ser autoridade física do produto e passa a ser prioritariamente uma ferramenta de campaign/editorial/storytelling;
- bases 3D de terceiros podem ser adquiridas/adaptadas quando a licença permitir e quando isso for mais eficiente que modelar do zero;
- a origem/licença de qualquer base 3D deve ser documentada;
- o source 3D de terceiros não deve ser redistribuído no repositório se a licença não permitir;
- `docs/15-3d-product-master-pipeline.md` é o workflow oficial;
- `docs/14-master-asset-production-pipeline.md` permanece como workflow legacy/fallback de imagem/composição.

### Ordem de migração

1. Trail Rift — piloto;
2. Urban Flow;
3. E-Line Pulse;
4. Aero Vector somente se houver necessidade futura.

A Aero Vector mantém os 8/8 Masters já aprovados e não precisa ser refeita agora.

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

> **Trail Rift 3D Product Master pilot**

## Component System

A versão atual é considerada **v1 provisória** e pode ser refinada durante páginas reais.
