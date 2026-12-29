# ProjectVelocity

Projeto fictício de portfólio para uma fabricante premium de bicicletas chamada **Velocity**.

Design e desenvolvimento: [Brenno Maluf](https://portfolio-by-maluf.vercel.app/).

> **Velocity — Built for Motion.**

O objetivo é construir uma experiência digital de fabricante premium — não apenas uma loja — com forte foco em **frontend moderno, UI/UX, motion design, storytelling de produto, arquitetura realista de catálogo e consistência visual de marca**.

## Status atual

- Identidade visual principal definida.
- Logo oficial e ícones em SVG definidos.
- Paleta e tipografia aprovadas.
- Layout System v1 aprovado.
- Component System v1 aprovado provisoriamente.
- Stack técnica definida.
- Quatro linhas e quatro modelos iniciais definidos.
- Processo de Vehicle Bible definido.
- **Vehicle Bible 01 — Velocity Aero Vector v1.2 oficial / frozen baseline.**
- **Aero Vector — conjunto completo de 8/8 Master Assets aprovado e salvo no repositório.**
- **Trail Rift — conjunto completo de 8/8 Master Assets aprovado e salvo no repositório**. A [Vehicle Bible v1.1](docs/vehicle-bibles/trail-rift.md) registra o [Side Profile](assets/bikes/trail/rift/master/trail-rift-side-profile-master.png), a [Front 3/4](assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png), a [Rear 3/4](assets/bikes/trail/rift/master/trail-rift-rear-3-4-master.png), a [Front View](assets/bikes/trail/rift/master/trail-rift-front-view-master.png), o [Frame / Suspension Detail](assets/bikes/trail/rift/master/trail-rift-frame-suspension-detail-master.png), o [Cockpit Detail](assets/bikes/trail/rift/master/trail-rift-cockpit-detail-master.png), o [Wheel / Brake Detail](assets/bikes/trail/rift/master/trail-rift-wheel-brake-detail-master.png) e o [Drivetrain Detail](assets/bikes/trail/rift/master/trail-rift-drivetrain-detail-master.png). Consulte o [registro dos oito Masters](assets/bikes/trail/rift/master/README.md).
- **Urban Flow — 8/8 Masters aprovados**. [Vehicle Bible 03 v1.0](docs/vehicle-bibles/urban-flow.md) oficial; [Side Profile Master](assets/bikes/urban/flow/master/urban-flow-side-profile-master.png) e [Front 3/4 Master](assets/bikes/urban/flow/master/urban-flow-front-3-4-master.png), [Rear 3/4 Master](assets/bikes/urban/flow/master/urban-flow-rear-3-4-master.png), [Front View Master](assets/bikes/urban/flow/master/urban-flow-front-view-master.png), [Frame Detail Master](assets/bikes/urban/flow/master/urban-flow-frame-detail-master.png), [Cockpit Detail Master](assets/bikes/urban/flow/master/urban-flow-cockpit-detail-master.png) e [Wheel / Brake Detail Master](assets/bikes/urban/flow/master/urban-flow-wheel-brake-detail-master.png) e [Drivetrain Detail Master](assets/bikes/urban/flow/master/urban-flow-drivetrain-detail-master.png) aprovados. [Registro de Masters](assets/bikes/urban/flow/master/README.md). Conjunto completo.
- **E-Line Pulse — 8/8 Masters aprovados**. [Vehicle Bible v1.0](docs/vehicle-bibles/e-line-pulse.md) oficial; [Side Profile Master](assets/bikes/e-line/pulse/master/e-line-pulse-side-profile-master.png), [Front 3/4 Master](assets/bikes/e-line/pulse/master/e-line-pulse-front-3-4-master.png), [Rear 3/4 Master](assets/bikes/e-line/pulse/master/e-line-pulse-rear-3-4-master.png), [Front View Master](assets/bikes/e-line/pulse/master/e-line-pulse-front-view-master.png), [Frame / Motor & Battery Detail Master](assets/bikes/e-line/pulse/master/e-line-pulse-frame-motor-battery-detail-master.png), [Cockpit Detail Master](assets/bikes/e-line/pulse/master/e-line-pulse-cockpit-detail-master.png), [Wheel / Brake Detail Master](assets/bikes/e-line/pulse/master/e-line-pulse-wheel-brake-detail-master.png) e [Drivetrain Detail Master](assets/bikes/e-line/pulse/master/e-line-pulse-drivetrain-detail-master.png) aprovados. [Registro de Masters](assets/bikes/e-line/pulse/master/README.md). Conjunto completo.
- **Fase de Master Assets concluída: 4/4 bicicletas, 32/32 Masters oficiais.** Photography Bible, direção da Home, motion, escopo de páginas, conteúdo inicial e quatro assets complementares preparados para implementação.
- **Primeira versão do site implementada** na branch `feature/initial-implementation`, em avaliação. Home, catálogo, quatro páginas de produto e páginas complementares funcionam localmente; ainda sem merge na `main` e sem deploy. Veja [Rodar o projeto](#rodar-o-projeto).

## Produtos da primeira versão

| Linha | Categoria | Modelo inicial |
| --- | --- | --- |
| **Velocity Aero** | Road / Performance | **Vector** |
| **Velocity Trail** | MTB / Trail | **Rift** |
| **Velocity Urban** | Urbana | **Flow** |
| **Velocity E-Line** | Elétrica | **Pulse** |

### Regra de escopo

A primeira versão oficial terá **4 linhas + 4 modelos + 4 bicicletas**. Variantes como `Vector RS`, `Vector Pro`, `Rift X` etc. ficam reservadas para uma fase posterior, depois de a primeira versão do projeto estar pronta.

## Stack oficial

> **Velocity será construída com Next.js + React + TypeScript + Tailwind CSS, priorizando UI/UX, motion design e frontend moderno. Motion será a biblioteca principal de animação, com GSAP reservado para experiências avançadas de scroll.**

- Next.js / App Router
- React
- TypeScript
- Tailwind CSS
- Motion
- GSAP, apenas para scroll avançado
- Lucide React
- Embla Carousel
- Vercel

## Rodar o projeto

Requer Node.js 22.12 ou superior.

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
```

| Comando | O que faz |
| --- | --- |
| `npm run build` e `npm start` | build de produção e execução local |
| `npm run check` | lint, TypeScript, testes unitários e build |
| `npm run test:e2e` | testes no navegador contra o build de produção (rode `npm run build` antes) |
| `node scripts/build-social-images.mjs` | refaz as imagens de compartilhamento e o ícone Apple a partir dos assets oficiais |

Os testes e2e usam o Google Chrome instalado. Para usar o Chromium do Playwright: `npx playwright install chromium` e `PW_CHANNEL=chromium`.

No deploy, defina `NEXT_PUBLIC_SITE_URL` com o domínio. Sem essa variável o site se comporta como prévia: não gera URLs canônicas nem sitemap e pede para não ser indexado.

### Estrutura do código

| Pasta | Conteúdo |
| --- | --- |
| `src/app` | rotas, metadata, 404 e erro |
| `src/components` | `home`, `bike`, `layout`, `motion` e `ui` |
| `src/features` | carrinho demo, catálogo, busca e Bike Finder |
| `src/data` | bicicletas, histórias e tecnologia, a partir das Vehicle Bibles e do conteúdo v1 |
| `src/lib` | mapa de assets ligado ao manifesto, fontes e utilitários |
| `tests` | `unit` (Vitest) e `e2e` (Playwright e axe) |

## Referências da implementação

[CLAUDE.md](CLAUDE.md) é a instrução central do agente de implementação.

- [Home Page v1](docs/pages/home-page.md)
- [Motion Guidelines](docs/motion-guidelines.md)
- [Photography Bible](docs/photography/photography-bible.md)
- [Especificação de páginas e fluxos](docs/pages/site-page-specs.md)
- [Conteúdo v1](docs/content-v1.md)
- [Registro de assets](docs/asset-manifest.md) / [JSON](docs/asset-manifest.json)
- [Plano de implementação](docs/implementation-plan.md)

## Documentação

- [01 — Project Brief](docs/01-project-brief.md)
- [02 — Site Architecture](docs/02-site-architecture.md)
- [03 — Technical Stack](docs/03-technical-stack.md)
- [04 — Brand Guidelines](docs/04-brand-guidelines.md)
- [05 — Design System](docs/05-design-system.md)
- [06 — Component System](docs/06-component-system.md)
- [07 — Product Catalog](docs/07-product-catalog.md)
- [08 — Asset Strategy](docs/08-asset-strategy.md)
- [09 — Vehicle Bible Process](docs/09-vehicle-bible-process.md)
- [10 — Roadmap](docs/10-roadmap.md)
- [11 — Decisions Log](docs/11-decisions-log.md)
- [Vehicle Bible 01 — Aero Vector](docs/vehicle-bibles/aero-vector.md)
- [Vehicle Bible 02 — Trail Rift](docs/vehicle-bibles/trail-rift.md)
- [Vehicle Bible 03 — Urban Flow](docs/vehicle-bibles/urban-flow.md)
- [Vehicle Bible 04 — E-Line Pulse](docs/vehicle-bibles/e-line-pulse.md)
- [Master Asset Registry — E-Line Pulse](assets/bikes/e-line/pulse/master/README.md)
- [Master Asset Registry — Urban Flow](assets/bikes/urban/flow/master/README.md)
- [Master Asset Registry — Trail Rift](assets/bikes/trail/rift/master/README.md)
- [Master Asset Registry — Aero Vector](assets/bikes/aero/vector/master/README.md)
- [Master Asset — Aero Vector Side Profile](docs/master-assets/aero-vector-side-profile-master.md)
- [Master Asset — Aero Vector Drivetrain Detail](docs/master-assets/aero-vector-drivetrain-detail-master.md)

## Aero Vector — Master Asset Set

A Aero Vector possui **8 Masters oficiais**:

1. `aero-vector-side-profile-master.png`
2. `aero-vector-front-3-4-master.png`
3. `aero-vector-rear-3-4-master.png`
4. `aero-vector-front-view-master.png`
5. `aero-vector-frame-detail-master.png`
6. `aero-vector-cockpit-detail-master.png`
7. `aero-vector-wheel-brake-detail-master.png`
8. `aero-vector-drivetrain-detail-master.png`

Todos os source PNGs estão em:

`assets/bikes/aero/vector/master/`

Esses assets, em conjunto com a Vehicle Bible e os assets oficiais de marca, formam a referência visual obrigatória da Aero Vector.

## Princípio de implementação responsiva

Evitar medidas rígidas em `px` como regra de implementação. Preferir unidades fluidas/relativas como:

- `rem`
- `em`
- `%`
- `fr`
- `vw`
- `vh` / `svh`
- `clamp()`
- `min()`
- `max()`

O layout responsivo deve **recompor** a interface, não apenas reduzir o desktop.
