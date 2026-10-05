# 03 — Technical Stack

## Declaração oficial

> **Velocity será construída com Next.js + React + TypeScript + Tailwind CSS, priorizando UI/UX, motion design e frontend moderno. Motion será a biblioteca principal de animação, com GSAP reservado para experiências avançadas de scroll.**

## Stack

| Área | Tecnologia |
| --- | --- |
| Framework | Next.js |
| UI | React |
| Linguagem | TypeScript |
| Roteamento | Next.js App Router |
| Estilização | Tailwind CSS |
| Animações UI | Motion |
| Scroll avançado | GSAP |
| Ícones | Lucide React |
| Carousel | Embla Carousel |
| Deploy | Vercel |

## Next.js

Foi escolhido porque a Velocity deve se aproximar da arquitetura de um site comercial real, com:

- rotas dinâmicas;
- product pages;
- metadata;
- SEO;
- otimização de imagens;
- renderização estática/server quando apropriada;
- sitemap;
- organização escalável.

## Motion

Usar como padrão para:
- hover;
- reveal;
- transições;
- entrada em viewport;
- microinterações;
- pequenos movimentos de produto/interface.

## GSAP

Usar somente quando houver benefício real para:
- pinning;
- timelines complexas;
- storytelling sincronizado com scroll;
- sequências especiais de produto.

Não utilizar GSAP para tarefas que Motion resolve com simplicidade.

## UI components

Componentes próprios são preferidos para preservar personalidade.

`shadcn/ui` pode ser utilizado pontualmente, mas não deve determinar a aparência do projeto nem fazê-lo parecer um dashboard.

## Unidades e responsividade

Regra aprovada:

> evitar medidas rígidas em `px` na implementação sempre que possível.

Preferir:
- `rem`;
- `em`;
- `%`;
- `fr`;
- `vw`;
- `vh` / `svh`;
- `clamp()`;
- `min()`;
- `max()`.

Exemplos:

```css
font-size: clamp(3.5rem, 8vw, 9rem);
max-width: 80rem;
gap: 1.5rem;
padding-inline: 3vw;
border-radius: 0.5rem;
```
