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
- prompts de geração são documentos oficiais no GitHub: se um prompt precisar mudar, ele deve ser atualizado no repositório **antes** da nova geração.

## Aero Vector v1.0

A Vehicle Bible da **Velocity Aero Vector** está congelada como baseline oficial `v1.0`.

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
- componentes brand-neutral e predominantemente escuros;
- Carbon Graphite matte/satin como base;
- **logo completa oficial Velocity** aplicada tonalmente em dark/graphite no down tube;
- `VECTOR` pequeno no top tube próximo ao seat tube;
- Vector Line lime como assinatura gráfica direcional do frame;
- pequeno accent lime no garfo;
- canote aero e selim estreito de performance;
- nenhum branding real de terceiros inventado.

### Hierarquia oficial de branding da bicicleta

1. **Logo completa Velocity:** down tube, aplicação principal da marca.
2. **VECTOR:** identificação pequena do modelo no top tube.
3. **Velocity Mark:** aplicações secundárias pequenas, principalmente componentes como rodas.
4. **Vector Line:** assinatura gráfica exclusiva do modelo.

A logo completa não deve ser removida do design oficial apenas para facilitar geração por IA. Limitações de ferramenta não definem o produto.

### Side Profile Master

O **Velocity Aero Vector — Side Profile Master** foi aprovado oficialmente em 2026-10-05.

Asset:

`assets/bikes/aero/vector/master/aero-vector-side-profile-master.webp`

Documentação:

`docs/master-assets/aero-vector-side-profile-master.md`

A partir desta aprovação, qualquer novo asset deve representar **a mesma bicicleta física**, usando simultaneamente a Vehicle Bible e o Side Profile Master como referências.

### Próximo Master Asset

> **Velocity Aero Vector — Front 3/4 Master**

Prompt oficial:

`docs/prompts/aero-vector-front-3-4-master.md`

## Component System

A versão atual é considerada **v1 provisória** e pode ser refinada durante páginas reais.
