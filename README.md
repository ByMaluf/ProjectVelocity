# ProjectVelocity

Projeto fictício de portfólio para uma fabricante premium de bicicletas chamada **Velocity**.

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
- **Vehicle Bible 01 — Velocity Aero Vector v1.0 oficial.**
- **Aero Vector — Side Profile Master aprovado e salvo no repositório.**
- Próxima etapa: **Aero Vector — Front 3/4 Master**.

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
- [Master Asset — Aero Vector Side Profile](docs/master-assets/aero-vector-side-profile-master.md)
- [Prompt — Aero Vector Front 3/4 Master](docs/prompts/aero-vector-front-3-4-master.md)

## Master Asset oficial atual

- `assets/bikes/aero/vector/master/aero-vector-side-profile-master.webp`

Esse asset é referência visual obrigatória para as próximas gerações da Aero Vector, junto da Vehicle Bible.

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
