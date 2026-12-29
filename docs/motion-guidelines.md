# Motion Guidelines — Velocity v1

**29/12/2026 · Requisitos de implementação.** Este documento concretiza a stack e a Home. A experiência deve comunicar movimento, precisão e qualidade, e não se resumir a fades. Motion é a base; GSAP/ScrollTrigger reservado à narrativa e parallax avançados. Usar somente dependências necessárias; APIs conforme versões escolhidas e travadas no lockfile.

## Vocabulário e parâmetros iniciais

| Padrão | Uso | Duração / comportamento |
| --- | --- | --- |
| Hover / press | botões, links, miniaturas, tabs | 160–240 ms, ease-out, scale mínimo (0.98 press), indicação de foco independente |
| Reveal | headings, linhas editoriais | 350–650 ms, opacity + translateY de 0.5–1.25rem; stagger 50–100 ms quando útil |
| Hero | produto, H1, CTAs | 550–900 ms, início imediato; conteúdo deve existir desde SSR, fallback visível; não esperar todas as imagens |
| Troca de modelo/galeria | selector, gallery | 250–450 ms, crossfade + deslocamento curto, preserva layout |
| Header | estado on-scroll | 180–280 ms, fundo/borda e tradução mínima; sem flicker |
| Scroll storytelling | Engineering desktop | ScrollTrigger pin + timeline vinculada à posição; 4 capítulos, cerca de 2.5–3.5 alturas de viewport de avanço total |
| Campanha | parallax / imagem editorial | magnitude baixa, deslocamento até ~6–10% da imagem; não usar em mobile estreito |

Valores são pontos de partida, ajustar em browser sem descaracterizar. Usar easing consistente (ex.: cubic-bezier(0.22,1,0.36,1)); não animar cada elemento por padrão. Nunca animação infinita sem botão de pausa e intenção clara.

## Hero e narrativa

- Hero: fundo em camada decorativa e produto em camada independente; título e botão em fluxo/layer legível. Respeitar focal point; usar translate/scale e opacity, sem simular rotação 3D de fotografia ou deslizar o produto fora da área. Preferir transform compositing; não animar blur/box-shadow grandes em loop. Se só houver Master, usar composição sem recorte e entrada suave.
- Engineering: DOM contém 4 capítulos e imagens reais; desktop >=64rem (ajuste conforme conteúdo) usar GSAP matchMedia, pin do painel, progressão com scrub e crossfade de imagens sem salto. Não interceptar wheel/touch nem usar scroll-jacking, scroll virtual ou body lock durante narrativa. Mapear cada capítulo a 25% do avanço; botão de capítulo desloca ao ponto de scroll (sem manipular foco automaticamente); link/hotspot funciona também fora do pin. Pin apenas se viewport e conteúdo permitirem. Mobile/landscape baixo/reduced-motion: fluxo vertical sem pin, imagem e texto por capítulo.
- Campanha: foreground/background parallax leve ao entrar/sair, imagem continua inteira onde relevantes, transform contida no wrapper (overflow somente local), texto independente. Não clipar atleta/roda com scale. Sem loop de partículas/vídeo fake.
- Transições de rota: link Next e pequenos reveals de conteúdo; não atrasar navegação ou navegação por histórico. Não depender de API experimental sem fallback.

## Implementação robusta

- Componentes server por padrão; islands client apenas para estado, Motion e GSAP; carregar GSAP/ScrollTrigger na seção que usa, registrar no client, limpar context/timelines/listeners no unmount/matchMedia/rebuild, refresh ao mudar tamanho/imagens/fontes quando necessário; não globalizar scroll listeners. Embla só onde há galeria/selection e controles de teclado; não depender de swipe.
- Preferir transform/opacity e evitar reflow a cada frame. will-change só durante animação, não em dezenas de elementos. Não atualizar estado React a cada pixel de scroll; usar timeline/motion values e mudanças discretas de capítulo.
- Respeitar prefers-reduced-motion e estados sem JS: sem pin/parallax/autoplay; conteúdo e foco visíveis; transição instantânea/leve, nunca aria-hidden em conteúdo essencial. WCAG 2.2 AA como meta; controles com rótulos, focus-visible, contraste, foco estável, não prender teclado/scroll.
- Responsividade: testar orientação e viewport baixa, mobile touch real, sem overflow horizontal/pin residual. Animações não devem ser barreira para compra/demo, leitura ou acesso via deep link.

## Critérios de aceitação

Hero reveal e selector realmente funcionando; Engineering com quatro capítulos em scroll desktop e mobile estático; campanha com parallax moderado, microinterações úteis. Testar mudança de rota, resize, redução de movimento, teclado, scroll reverso, imagens carregando e volta pelo histórico. Reportar qualquer degradado/fallback. Não inventar assets ou usar animação como razão para atrasar a primeira entrega.
