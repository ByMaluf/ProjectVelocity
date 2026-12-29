# Home — especificação visual e funcional v1

**29/12/2026 · Baseline de implementação.** Direção acordada em conversa, detalhamento delegado ao Claude sob estas restrições. Esta é a especificação executável da Home, refinando a sequência conceitual histórica de [02 — Site Architecture](../02-site-architecture.md). Não é uma composição pixel-perfect. As três experiências centrais são hero cinematográfico, exploração dos quatro modelos e narrativa de engenharia com scroll. Trail é contraponto editorial. Usar [Brand Guidelines](../04-brand-guidelines.md), [Design System](../05-design-system.md), [Motion](../motion-guidelines.md), [Photography](../photography/photography-bible.md), [copy](../content-v1.md) e [manifesto de assets](../asset-manifest.md).

> **Movimento:** as [Motion Guidelines v2](../motion-guidelines.md) descrevem o que foi implementado. Onde este texto fala em crossfade ou pin do GSAP, valem o corte inclinado e o `position: sticky`.

## Sistema de composição

- Header e hero formam uma entrada única; estética editorial, não cards em todo lugar. 12/8/4 colunas, conteúdo 80rem/90rem, full bleed apenas em hero e campanha. Interface Velocity Black #0A0A0A, White #F5F5F3, lime #D7FB04 (raridade). Barlow Condensed display, Inter UI. Espaçamento fluido; headlines de alto contraste, no máx. 2–3 linhas no primeiro fold. Tipografia/padding relativos, nada de largura desktop rígida.
- Desktop: composição assimétrica, texto em 4–5 colunas, fotografia em 7–8 colunas; reservar área para navegação, sem sobrepor texto aos componentes. Alternar intensidade e respiro, não repetir cards escuros iguais.
- Tablet: 8 colunas e menor escala de títulos. Mobile: 4 colunas, texto em fluxo natural acima/abaixo das imagens, sem pinning longo, sem corte dos pneus; CTA sempre visível e legível. Não forçar 100svh se conteúdo não couber.
- Fundo grafite e luz controlada, sem vídeo, overlay legível em gradiente neutro e poucas divisórias. Logo oficial SVG no header e footer. Nenhum selo decorativo ou numeração sem função.

## Ordem e comportamento

### 1. Header global (sticky)
Logo à esquerda, Bikes (mega menu editorial das quatro linhas), Technology, Stories, About; Search e Cart (botões reais). Account fora do escopo inicial sem autenticação; não incluir ícone sem função. Mobile: drawer/dialog acessível com links, busca e cart. Header inicialmente transparente na Home; ao sair do hero torna-se grafite sólido/levemente translúcido, sem blur excessivo. Links diretos entre páginas e anchors reais, sem hijack de scroll. Menu deve fechar por Escape, clique externo, seleção e mudança de rota; foco devolvido ao acionador. Logo abre /; CTA ou links legíveis também sem JS.

### 2. Hero — Velocity Aero Vector
Full bleed, aproximadamente 100svh no desktop (mínimo conforme conteúdo, header sobreposto). Stage escuro arquitetônico, luz lateral difusa, produto em vista 3/4 com frente para a direita, grande mas inteiro, camada de bicicleta transparente sobre o stage; sombra elíptica difusa sob rodas. Layout: texto branco/lime controlado no lado esquerdo: título Built for Motion. / texto e CTA conforme copy; secundário Learn about Vector. Rodapé do hero pode exibir Carbon monocoque • 2×12 electronic • 55 mm carbon rims, apenas se couber e houver clareza. Não usar painel de números, ícones ou badges decorativos. O header e o H1 não devem ficar ocultos por carregamento ou animação. CTA primário /bikes, secundário /bikes/aero-vector. Entrada Motion com fade/translate discreto, parallax de pequena amplitude independente entre fundo e produto. Stage + recorte (se disponível), fallback imediato para Front 3/4 Master com fundo grafite e layout em duas colunas. Não esperar vídeo, renderização 3D ou sequência de frames. 
- Desktop: cenário ao fundo, bicicleta à direita (aprox. 65% largura do palco), texto à esquerda com respiro e contraste. Desktop 16:9; produto sem clipping; suporte 16:10 e ultrawide via object-fit contain na camada bike.
- Mobile: hero em pilha, H1 e CTAs primeiro, bicicleta completa em palco abaixo; texto em fundo sólido, sem parallax se prejudicar composição; imagem landscape contida com margem.

### 3. Explore the Lineup — quatro modelos
Seção contida ampla. Título e subtítulo curtos; 4 escolhas por modalidade (Aero, Trail, Urban, E-Line). Desktop: visual dominante com imagem Side Profile do modelo ativo em 7–8 colunas, nome, categoria, descrição curta, uma especificação identificadora e CTA em 4–5; seleção por tabs ou botões com teclado, estado aria-selected e navegação manual. Miniaturas das quatro categorias independentes do visual principal ou lista compacta que não duplica todas as imagens em outra seção. Transição Motion crossfade/translate, manter alturas estáveis e respeitar reduced motion. Sem autoplay. Mobile: lista/carousel Embla com swipe, controles e indicadores anunciáveis; navegação por teclado e alternativa de links. Os cards de catálogo usam Front 3/4, mas o seletor usa Side Profile para comparar silhuetas. Links /bikes/aero-vector, /bikes/trail-rift, /bikes/urban-flow, /bikes/e-line-pulse e View all bikes /bikes.

### 4. Engineering — Scroll storytelling Aero Vector
Seção escura com texto e fotos técnicas grandes. Usar somente quatro Masters: frame-detail (carbono/Vector Line), cockpit-detail (integração), wheel-brake-detail (55 mm e hidráulicos), drivetrain-detail (2×12 eletrônica). Desktop com largura confortável: GSAP ScrollTrigger pin de painel fotográfico e progressão de quatro capítulos com intervalo definido em motion guidelines; conteúdo dos quatro permanece sem JS/reduced motion. A cada capítulo troca de imagem (crossfade) e texto, não simular rotação física nem inventar 3D; progress visual discreto com botões de capítulo que navegam ao trecho e foco preservado. Abaixo CTA Explore the Vector /bikes/aero-vector e Explore technology /technology. Mobile/tablet estreito: capítulos empilhados, imagens inline, apenas reveal Motion sutil. Não travar scroll, não esconder conteúdo essencial.

### 5. Beyond the Road — Trail Rift
Campanha editorial full bleed em duas composições: landscape amplo (primeiro frame) e foto de ação como complemento editorial se útil, não obrigatória em mobile; usar master fallback se indisponível. Headline, descrição curta e CTA Explore the Rift em área negativa/overlay, gradiente de leitura; visual de contraste mineral com luz natural. Efeito de parallax/expansão moderada apenas a partir de viewport desktop, sem crop inseguro. Não adicionar nova paleta de marca. Links /bikes/trail-rift e, opcionalmente, story /stories/beyond-the-road.

**Atualização de 29/12/2026:** o primeiro frame passou a ser o filme oficial da Trail Rift, com o primeiro quadro como foto de espera e de falha. O filme não é pré-requisito: sem ele a seção continua completa. O parallax ficou só no título. Comportamento nas [Motion Guidelines](../motion-guidelines.md#filme-da-campanha), motivos no [Decisions Log](../11-decisions-log.md).

### 6. Manifesto / Stories
Seção gráfica escura de contenção, grande frase Barlow Condensed e texto Inter; uma faixa editorial com dois artigos reais (Vector: engineering; Rift: terrain) usando os assets já presentes. Evitar grade genérica ou segunda listagem dos quatro produtos. Link /stories e /about. A tipografia pode revelar palavras/linhas em scroll sem esconder sem JS. 
### 7. Newsletter (demo) e Footer
Newsletter somente quando a experiência for explicitamente demo: input email validado localmente, mensagem de que não foi enviado, não persistir email. Pode ser omitida em vez de uma função falsa. Footer reúne linhas de bike, technology, stories, about, finder, contato fictício sem endereço, cart, links de privacidade do demo; não criar redes, contato ou políticas inexistentes. Incluir indicação discreta "Velocity is a fictional portfolio project. No real orders or payments." Logo oficial e copyright sem inventar entidade legal.

## Definition of done Home
- Hero forte e legível com logo real e bicicleta inteira; sem stock/placeholder remoto, sem copiar interface de terceiros.
- Seleção dos 4 modelos funciona em desktop e mobile, links apontam para páginas reais.
- Pelo menos uma narrativa scroll-driven real e fluida no desktop, com alternativa empilhada para mobile e reduced motion; campanha com efeito intencional e sem bloqueio de scroll.
- Header e navegação acessíveis, CTAs funcionais; nenhum efeito esconde conteúdo em falhas de JS.
- Sem regressão visual nas cores, marca ou silhuetas. Testar desktop 1440 e 1920, tablet 768 e mobile 390/360 (referências de teste, não medidas CSS fixas) e ultrawide, foco e teclado, imagens, overflow, reflow, scroll e loading. Sem vídeo como pré-requisito.
