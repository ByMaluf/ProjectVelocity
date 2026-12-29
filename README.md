<p align="center">
  <img src="src/app/opengraph-image.jpg" alt="Aero Vector, a bicicleta de estrada da Velocity, em um estúdio escuro ao lado do logo da marca" width="100%">
</p>

# Velocity — Built for Motion.

Site de uma fabricante premium de bicicletas que não existe. A marca, os quatro modelos, o design system e o frontend foram criados do zero para este projeto de portfólio.

Design e desenvolvimento: [Brenno Maluf](https://portfolio-by-maluf.vercel.app/)

**Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · GSAP**

## O projeto

A ideia foi fugir da loja virtual comum e construir a experiência de marca que uma fabricante de verdade teria: a bicicleta como protagonista, narrativa guiada pela rolagem e movimento com função. Tudo isso sem abrir mão de um site rápido, acessível e completo no celular.

A interface está em inglês, como seria a de uma marca global. A documentação está em português.

## As bicicletas

| | |
| :---: | :---: |
| <img src="public/og/aero-vector.jpg" alt="Detalhe do quadro de carbono da Aero Vector"><br>**Aero Vector**<br>Estrada · carbono · 2×12 eletrônico | <img src="public/og/trail-rift.jpg" alt="Detalhe da suspensão traseira da Trail Rift"><br>**Trail Rift**<br>Trilha · suspensão 150/140 mm · 1×12 sem fio |
| <img src="public/og/urban-flow.jpg" alt="Detalhe do quadro prata da Urban Flow"><br>**Urban Flow**<br>Cidade · alumínio 6061 · correia | <img src="public/og/e-line-pulse.jpg" alt="Detalhe do quadro azul e do motor da E-Line Pulse"><br>**E-Line Pulse**<br>Elétrica · motor de 250 W · bateria de 500 Wh |

Cada modelo tem uma Vehicle Bible, documento que fixa geometria, materiais, cores e especificações ([veja a da Aero Vector](docs/vehicle-bibles/aero-vector.md)). O site só mostra o que está nela.

## O que tem no site

- **Home cinematográfica:** hero com profundidade no ponteiro, seletor dos quatro modelos, história de engenharia em quatro capítulos e a campanha da Trail Rift em vídeo.
- **Catálogo:** busca, filtros e ordenação guardados na URL, então o link pode ser compartilhado e sobrevive a recarregar a página.
- **Páginas de produto:** galeria com oito vistas, destaques técnicos e especificações.
- **Bike Finder:** três perguntas, uma recomendação e o motivo dela.
- **Conteúdo:** Technology, dois artigos em Stories e About.
- **Carrinho e checkout de demonstração:** funcionam no navegador, sem pagamento, conta ou coleta de dados.

<p align="center">
  <a href="public/videos/campaigns/home/trail-rift-fpv.mp4"><img src="assets/campaigns/home/web/trail-rift-fpv-poster.webp" alt="Ciclista descendo uma trilha de pedras na Trail Rift, com montanhas ao fundo" width="100%"></a>
  <br>
  <sub>Primeiro quadro do filme da campanha "Beyond the road." Clique para ver o vídeo.</sub>
</p>

## Decisões que valem a leitura

- **Uma forma para todo o movimento.** O corte inclinado do logo é a aresta por onde fotos, seções e páginas entram em cena. Animações diferentes parecem parte da mesma marca.
- **A rolagem conduz, nunca prende.** Na seção de engenharia, a posição da rolagem define o corte entre as fotos. Dá para parar no meio, voltar ou pular, e a imagem acompanha.
- **`position: sticky` no lugar do pin do GSAP.** O pin deslocava o layout em rolagem rápida. O GSAP continua calculando a animação, mas quem segura o painel é o CSS.
- **Busca que não perde letras.** O campo lia o texto da URL, que o Next atualiza com baixa prioridade, e uma digitação rápida se atropelava. O estado passou para a memória e a URL virou um espelho dele.
- **Vídeo sob controle.** O filme só é baixado quando a seção se aproxima e respeita economia de dados, rede lenta e movimento reduzido. Uma pausa feita pela pessoa vale até ela apertar Play.
- **Movimento reduzido de verdade.** Com essa preferência ligada, nenhuma animação roda sozinha, e todo o conteúdo continua na página.

Os motivos e as medições estão no [Decisions Log](docs/11-decisions-log.md). O comportamento de cada animação está nas [Motion Guidelines](docs/motion-guidelines.md).

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Base | Next.js (App Router), React, TypeScript em modo estrito |
| Estilo | Tailwind CSS com tokens próprios da marca, CSS Modules nas cenas mais complexas |
| Movimento | Motion para a interface, GSAP ScrollTrigger só na seção de engenharia, View Transitions entre páginas |
| Componentes | Embla Carousel, Lucide React |
| Qualidade | Vitest, Playwright, axe, ESLint |

## Rodar localmente

Requer Node.js 22.12 ou superior.

```bash
git clone https://github.com/ByMaluf/ProjectVelocity.git
cd ProjectVelocity
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

| Comando | O que faz |
| --- | --- |
| `npm run build` e `npm start` | build de produção e execução local |
| `npm run check` | lint, TypeScript, testes unitários e build |
| `npm run test:e2e` | testes no navegador contra o build de produção (rode `npm run build` antes) |
| `node scripts/build-social-images.mjs` | refaz as imagens de compartilhamento e o ícone Apple |

Os testes de navegador usam o Google Chrome instalado. Para usar o Chromium do Playwright, rode `npx playwright install chromium` e defina `PW_CHANNEL=chromium`.

No deploy, defina `NEXT_PUBLIC_SITE_URL` com o domínio. Sem essa variável, o site se comporta como prévia: não gera URLs canônicas nem sitemap e pede para não ser indexado.

## Qualidade

Os testes de navegador rodam contra o build de produção, em desktop e celular, e cobrem:

- todas as páginas, com verificação automática de acessibilidade (axe, regras WCAG 2.2 AA), erros no console e links internos;
- os fluxos principais, com teclado, foco e botão Voltar;
- as animações, incluindo rolagem rápida, interrupções e movimento reduzido;
- telas de 320 px até ultrawide, sem rolagem horizontal;
- conteúdo e navegação sem JavaScript.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `src/app` | rotas, metadata, 404 e erro |
| `src/components` | `home`, `bike`, `layout`, `motion` e `ui` |
| `src/features` | carrinho, catálogo, busca e Bike Finder |
| `src/data` | bicicletas, histórias e tecnologia |
| `src/lib` | mapa de assets, fontes e utilitários |
| `tests` | `unit` (Vitest) e `e2e` (Playwright e axe) |
| `assets` | imagens oficiais, marca e campanha |
| `docs` | marca, design system, produto e decisões |

## Documentação

- **Marca e interface:** [Brand Guidelines](docs/04-brand-guidelines.md), [Design System](docs/05-design-system.md), [Component System](docs/06-component-system.md), [Motion Guidelines](docs/motion-guidelines.md), [Photography Bible](docs/photography/photography-bible.md)
- **Produto:** [Project Brief](docs/01-project-brief.md), [Catálogo](docs/07-product-catalog.md), [Home](docs/pages/home-page.md), [Páginas e fluxos](docs/pages/site-page-specs.md), [Conteúdo](docs/content-v1.md)
- **Vehicle Bibles:** [Aero Vector](docs/vehicle-bibles/aero-vector.md), [Trail Rift](docs/vehicle-bibles/trail-rift.md), [Urban Flow](docs/vehicle-bibles/urban-flow.md), [E-Line Pulse](docs/vehicle-bibles/e-line-pulse.md)
- **Imagens oficiais:** [Aero Vector](assets/bikes/aero/vector/master/README.md), [Trail Rift](assets/bikes/trail/rift/master/README.md), [Urban Flow](assets/bikes/urban/flow/master/README.md), [E-Line Pulse](assets/bikes/e-line/pulse/master/README.md), [manifesto de assets](docs/asset-manifest.md)
- **Técnica e histórico:** [Stack](docs/03-technical-stack.md), [Arquitetura](docs/02-site-architecture.md), [Plano de implementação](docs/implementation-plan.md), [Decisions Log](docs/11-decisions-log.md), [Roadmap](docs/10-roadmap.md), [Changelog](CHANGELOG.md)

## Sobre as imagens e a marca

A Velocity é fictícia e não tem relação com nenhuma empresa real. As bicicletas não estão à venda, e as especificações são conceituais.

As imagens das bicicletas foram geradas com IA a partir das Vehicle Bibles e revisadas uma a uma. São 32 imagens oficiais, oito por modelo. O logo e os grafismos vêm dos SVGs da marca, [aplicados sobre as imagens](docs/13-brand-application-workflow.md) em vez de desenhados pelo gerador.

## Uso

O código e as imagens estão públicos para leitura e avaliação. O projeto não tem licença aberta, então fale comigo antes de reutilizar qualquer parte. As fontes Barlow Condensed e Inter seguem a SIL Open Font License, com os textos em [`src/fonts`](src/fonts).

---

Feito por [Brenno Maluf](https://portfolio-by-maluf.vercel.app/).
