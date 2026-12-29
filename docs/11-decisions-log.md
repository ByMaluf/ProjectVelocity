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


## Trail Rift — exceção operacional para Masters por imagem (2026-11-16)

Após testar o pipeline 3D, o usuário optou por continuar a produção da **Trail Rift** mediante geração/edição de imagens e aprovou um Side Profile como referência visual de trabalho, posteriormente enviado ao repositório.

- Referência principal: `assets/bikes/trail/rift/master/trail-rift-side-profile-master.png`.
- O arquivo é a **base visual aprovada** para consistência física entre vistas, sem implicar que toda tipografia e marcas reproduzidas no PNG sejam geometricamente exatas.
- A Vehicle Bible v1.1 permanece a autoridade para especificação física; os SVGs oficiais permanecem a autoridade superior para marca.
- Próximo asset: **Front 3/4 drive-side**, com PNG aprovado anexado como imagem de referência direta; prompt em `docs/prompts/trail-rift-front-3-4-master.md`.
- Text-only sem a imagem como referência não atende ao padrão de continuidade.
- Falhas de wordmark ou marks em imagem generativa não devem ser propagadas como novas regras oficiais e não justificam regenerações ilimitadas.
- Esta decisão cria uma exceção operacional para a Rift e não determina automaticamente o método de Urban Flow ou E-Line Pulse. A diretriz 3D documentada permanece como opção de produção caso seja necessária para maior consistência futura.

## Trail Rift — encerramento dos Master Assets (2026-12-28)

O usuário aprovou o oitavo Master, [Drivetrain Detail](../assets/bikes/trail/rift/master/trail-rift-drivetrain-detail-master.png), concluindo os oito Masters da Rift. O [registro de assets](../assets/bikes/trail/rift/master/README.md) identifica os PNGs oficiais e as referências de geração. A Vehicle Bible v1.1 segue congelada e os SVGs oficiais mantêm autoridade sobre a marca. As imagens aprovadas são referências fotográficas, com as ressalvas individuais registradas na documentação.

A próxima etapa prevista no roadmap é a Vehicle Bible 03 — Urban Flow. O método de produção dos modelos seguintes permanece a definir, respeitando as decisões já documentadas para cada modelo.

## Urban Flow — aprovação do Side Profile (2026-12-28)

O usuário aprovou a direção Urban Minimalist + Urban Performance, a cor prata acetinada, o estúdio de grafite arquitetônico e o [Side Profile final](../assets/bikes/urban/flow/master/urban-flow-side-profile-master.png) com os dois pedais corrigidos e a identidade vetorial aplicada. A [Vehicle Bible 03 v1.0](vehicle-bibles/urban-flow.md) passa a reger a identidade do modelo. O perfil aprovado é a referência visual para as demais vistas. A geração da base seguida de edição localizada e aplicação dos SVGs foi validada para este primeiro Master. A decisão não pressupõe validação dimensional ou funcionamento mecânico, nem altera automaticamente o método de produção da E-Line Pulse. Próxima vista: Front 3/4 Master.


## Urban Flow — aprovação da Front 3/4 (2026-12-28)

O usuário aprovou a [Front 3/4 Master](../assets/bikes/urban/flow/master/urban-flow-front-3-4-master.png), produzida com o Side Profile oficial de referência e aplicação geométrica dos SVGs originais. O PNG aprovado é preservado sem alterações. A Flow tem 2/8 Masters; as duas imagens são referência visual para a Rear 3/4, sem alterar a Vehicle Bible v1.0. A oclusão do pedivela distante não permite comprovar sua posição mecânica exata. A próxima vista será preparada conforme o [prompt específico](prompts/urban-flow-rear-3-4-master.md).


## Urban Flow — aprovação da Rear 3/4 (2026-12-28)

O usuário aprovou a [Rear 3/4 Master](../assets/bikes/urban/flow/master/urban-flow-rear-3-4-master.png), com o PNG original preservado e grafismos dos SVGs oficiais. A perspectiva mais acentuada e a oclusão parcial do pedivela foram aceitas como características fotográficas da vista, sem modificar a especificação física. Agora são 3/8 Masters aprovados. A próxima vista será a [Front View](prompts/urban-flow-front-view-master.md), usando os três Masters aprovados e mantendo a marca nas superfícies laterais, mesmo quando ocultas.


## Urban Flow — aprovação da Front View (2026-12-28)

O usuário aprovou a segunda [Front View Master](../assets/bikes/urban/flow/master/urban-flow-front-view-master.png), com edição generativa dos pedais e sem grafismos deslocados para a frontal. A oclusão do pedivela e a pequena variação de pixels da edição estão registradas no prompt. Agora são 4/8 Masters. Próxima imagem: [Frame Detail](prompts/urban-flow-frame-detail-master.md), com as quatro vistas oficiais e aplicação de marca vetorial conforme a Vehicle Bible v1.0.


## Urban Flow — aprovação da Frame Detail (2026-12-28)

O usuário aprovou a [Frame Detail Master](../assets/bikes/urban/flow/master/urban-flow-frame-detail-master.png), com a geometria original da marca grafite aplicada após limpeza generativa das inscrições. O PNG final foi preservado sem alterações. A Flow tem 5/8 Masters, a Vehicle Bible v1.0 segue como autoridade física e os grafismos seguem seus SVGs. Próximo asset: [Cockpit Detail](prompts/urban-flow-cockpit-detail-master.md), com os cinco PNGs oficiais.


## Urban Flow — aprovação da Cockpit Detail (2026-12-28)

O usuário aprovou a [Cockpit Detail Master](../assets/bikes/urban/flow/master/urban-flow-cockpit-detail-master.png), incluindo a inscrição FLOW. O PNG final foi preservado sem alterações, com ressalva da oclusão do comando de marchas e da impossibilidade de verificar conexões internas do cabeamento. A Flow tem 6/8 Masters, sem alterar a Vehicle Bible v1.0. Próxima imagem: [Wheel / Brake Detail Master](prompts/urban-flow-wheel-brake-detail-master.md).

## Urban Flow — aprovação da Wheel / Brake Detail (2026-12-28)

O usuário aprovou a [Wheel / Brake Detail Master](../assets/bikes/urban/flow/master/urban-flow-wheel-brake-detail-master.png), com símbolo do aro aplicado diretamente do SVG original e preservação dos demais pixels. A projeção do rotor é ligeiramente maior que a proporção nominal; a aprovação é fotográfica. A Flow chega a 7/8 Masters, sem alterar a Vehicle Bible v1.0. Próxima e última imagem: [Drivetrain Detail](prompts/urban-flow-drivetrain-detail-master.md), usando os sete Masters oficiais.

## Urban Flow — aprovação da Drivetrain Detail v02 (2026-12-28)

O usuário aprovou a segunda [Drivetrain Detail Master](../assets/bikes/urban/flow/master/urban-flow-drivetrain-detail-master.png). Polia traseira mais distinguível, cubo compacto e correia com dentes menos exagerados. A foto não certifica montagem ou funcionamento. O PNG original foi preservado, completando os 8/8 Masters de Urban Flow. Próxima etapa: [Vehicle Bible 04 — E-Line Pulse](vehicle-bibles/e-line-pulse.md), proposta ainda não aprovada.

## E-Line Pulse — aprovação do Side Profile (2026-12-28)

O usuário aprovou a candidata V01 refinada com juntas suavizadas, Ion Blue e grafismos oficiais. [Side Profile](../assets/bikes/e-line/pulse/master/e-line-pulse-side-profile-master.png) preservado sem alterações, [Vehicle Bible v1.0](vehicle-bibles/e-line-pulse.md) oficial como referência visual. A geração fotográfica e composição vetorial são o fluxo operacional aceito para esta bicicleta, sem certificação mecânica. Conferir o pedal distante nas próximas vistas. Próximo asset: [Front 3/4](prompts/e-line-pulse-front-3-4-master.md).

## E-Line Pulse — aprovação da Front 3/4 (2026-12-28)

O usuário aprovou a [Front 3/4 Master](../assets/bikes/e-line/pulse/master/e-line-pulse-front-3-4-master.png). O PNG candidato v01 de 1536 × 1024 foi preservado exatamente, com aplicação vetorial dos SVGs oficiais. Ambos os pedais visíveis, braço distante parcialmente oculto; margem inferior menor que a prevista, sem corte. Aprovação visual, não mecânica. 2/8 Masters; Vehicle Bible v1.0 permanece congelada. Próxima vista: [Rear 3/4](prompts/e-line-pulse-rear-3-4-master.md) com os dois PNGs oficiais.

## E-Line Pulse — aprovação da Rear 3/4 (2026-12-28)

O usuário aprovou a [Rear 3/4 Master](../assets/bikes/e-line/pulse/master/e-line-pulse-rear-3-4-master.png), produzida com os dois PNGs oficiais, limpeza generativa das inscrições e aplicação geométrica dos SVGs originais. O PNG aprovado foi publicado sem nenhuma alteração; as ressalvas da limpeza e da oclusão do pedivela distante seguem registradas. A Pulse chega a 3/8 Masters, sem alterar a Vehicle Bible v1.0. Próxima vista: [Front View](prompts/e-line-pulse-front-view-master.md), com três referências oficiais.

## E-Line Pulse — aprovação da Front View v03 (2026-12-28)

O usuário aprovou a terceira candidata da [Front View Master](../assets/bikes/e-line/pulse/master/e-line-pulse-front-view-master.png), com o par de pedais abaixo do eixo dianteiro em posição aproximadamente horizontal, preservada sem alterações. A projeção lateral algo ampla e oclusão estão registradas como ressalvas fotográficas. A Pulse chega a 4/8 Masters e Vehicle Bible v1.0 permanece congelada. Próximo asset [Frame / Motor & Battery Detail](prompts/e-line-pulse-frame-motor-battery-detail-master.md). O usuário pediu evitar múltiplas versões para economizar tokens, priorizando o objetivo final na primeira geração e revisão objetiva, sem regenerar por detalhes menores.

## E-Line Pulse — aprovação de Frame / Motor & Battery Detail (2026-12-28)

O usuário aprovou o [Frame / Motor & Battery Detail Master](../assets/bikes/e-line/pulse/master/e-line-pulse-frame-motor-battery-detail-master.png), gerado uma única vez e marcado com o SVG grafite e grafismos oficiais. PNG publicado sem alterações; a bateria integrada e o motor central são referências visuais, não certificação funcional. 5/8 Masters, Vehicle Bible v1.0 preservada. Próximo: [Cockpit Detail](prompts/e-line-pulse-cockpit-detail-master.md), com os cinco PNGs aprovados.

## E-Line Pulse — aprovação de Cockpit Detail (2026-12-28)

O usuário aprovou o [Cockpit Detail Master](../assets/bikes/e-line/pulse/master/e-line-pulse-cockpit-detail-master.png), com display desligado e controles vistos pelo ciclista, inscrição PULSE aplicada na face lateral do tubo. PNG preservado sem alterações, ressalva de conexões internas não verificáveis. 6/8 Masters, Vehicle Bible v1.0 preservada. Próximo: [Wheel / Brake Detail](prompts/e-line-pulse-wheel-brake-detail-master.md), com seis referências aprovadas.


## E-Line Pulse — aprovação da Wheel / Brake Detail V02 (2026-12-28)

O usuário reprovou a V01 pelo disco e aprovou a [V02 da Wheel / Brake Detail Master](../assets/bikes/e-line/pulse/master/e-line-pulse-wheel-brake-detail-master.png), gerada do zero, com símbolo SVG oficial e sem nova edição após aprovação. Proporção aparente do rotor e oclusão parcial de parafusos registradas como ressalvas fotográficas. A Pulse chega a 7/8 Masters, Vehicle Bible v1.0 preservada. Última imagem: [Drivetrain Detail](prompts/e-line-pulse-drivetrain-detail-master.md), documentada com as sete referências oficiais antes da geração.


## E-Line Pulse — aprovação da Drivetrain Detail e conclusão dos Masters (2026-12-28)

O usuário aprovou a [Drivetrain Detail Master V01](../assets/bikes/e-line/pulse/master/e-line-pulse-drivetrain-detail-master.png), produzida em uma geração com as sete referências aprovadas e publicada sem alterações. A oclusão parcial da roldana superior e dos dentes torna a aprovação fotográfica, não mecânica; a Vehicle Bible v1.0 permanece congelada. Pulse 8/8 concluída. As quatro bicicletas possuem 32/32 Masters oficiais no repositório, encerrando a fase de Master Assets. Próxima etapa prevista no roadmap: Photography Bible global, seguida de assets ambientais/campanhas e especificação final das páginas.


## Handoff v1 — priorizar implementação (2026-12-29)

O usuário solicitou não criar séries extensivas de assets adicionais por modelo e autorizou prosseguir com a preparação completa, criar CLAUDE.md e passar a implementação ao Claude, com revisão posterior das preferências na UI. Adotou-se Aero Vector protagonista do hero e engineering, Trail Rift da campanha. Flow/Pulse usam Masters. Quatro complementares (stage, cutout, landscape, action) produzidos em uma tentativa cada; são candidatas editoriais não aprovadas individualmente, WebP derivados e PNGs origem, fallback Masters. O hero é composto em camadas animáveis, não exige vídeo/3D ou uma geração adicional com a bike inserida no ambiente. 
A [Home](pages/home-page.md) refina a antiga arquitetura conceitual; [Motion](motion-guidelines.md) define narrativa scroll + microinterações; [Page Specs](pages/site-page-specs.md) coloca foco em Home, catálogo/produto, demais rotas demo; [Content v1](content-v1.md) mantém inglês como padrão inicial e ficha nominal sem alegação comercial. Decisões operacionais delegadas: não inventar preços/tamanhos, local demo cart/checkout sem cobrança, vídeo/3D e autenticação fora do caminho crítico até necessidade concreta. O [CLAUDE.md](../CLAUDE.md) é instrução central. Nenhuma alteração nas quatro Vehicle Bibles ou Masters. Código e validação browser ainda pendentes para Claude.

## Implementação v1 (2026-12-29)

- **Linha da Vector como motivo da interface.** A linha lime do quadro, horizontal e depois diagonal, orienta a narrativa de engenharia, o seletor de modelos e o hover dos botões.
- **Pin com `position: sticky`.** O pin do GSAP deslocava o painel em rolagem rápida (CLS medido de 1,3 a 3,5). O ScrollTrigger segue controlando linha, imagem e capítulo ativo; o CSS apenas segura o painel.
- **Crossfade por tempo.** O scroll decide o capítulo e a transição sempre termina, para ninguém parar entre duas fotos sobrepostas. *Substituído no mesmo dia pelo corte guiado pela rolagem; veja a seção seguinte.*
- **Categoria e produto dividem `/bikes/[slug]`.** Um teste garante que os slugs não colidem.
- **Newsletter omitida**, como a especificação da Home permite. Não há formulário que colete dados.
- **Assistência só aparece como prioridade no Bike Finder** depois que a pessoa pede motor. O resultado avisa que a Pulse não é indicada para trilhas técnicas.
- **TypeScript 6 e ESLint 9**, porque os plugins usados ainda não suportam as versões seguintes.
- **Imagens servidas em WebP** pelo otimizador do Next a partir dos PNGs oficiais, que permanecem intactos. Um teste compara os 32 Masters com o manifesto, byte a byte.

## Refinamento visual e motion (2026-12-29)

- **O corte do logo como aresta única.** Toda foto, seção, capítulo e página entra pela mesma inclinação. Isso dá unidade a movimentos diferentes sem repetir o fade da primeira versão. O comportamento completo está nas [Motion Guidelines v2](motion-guidelines.md).
- **Busca do catálogo em memória, URL como espelho.** O campo era controlado por `useSearchParams`. O Next aplica `history.replaceState` em uma transição de baixa prioridade, então o React devolvia o texto antigo ao campo e a tecla seguinte partia dele. Atrasar só a escrita na URL não bastaria, porque a leitura continuaria defasada. O estado passou a ser síncrono (`search-state.ts`), com as escritas na URL agrupadas em 180 ms, e só navegações reais voltam da URL para o campo.
- **Corte guiado pela rolagem na Engineering.** O crossfade por tempo separava a imagem do gesto. Com o corte, parar no meio mostra duas fotos lado a lado, nunca sobrepostas, e a volta é idêntica à ida. O texto continua com tempo próprio, porque meia frase não se lê.
- **`clip-path` aceito, apesar da preferência por `transform` e `opacity`.** O corte não existe sem ele. Em GPU integrada, a rolagem da Home manteve média de 8,3 a 8,5 ms por quadro, sem deslocar o layout.
- **Transições de página com a View Transitions API**, pelo `<ViewTransition>` do React. A alternativa com Motion exigiria manter a página antiga montada e atrasar a rota. Onde a API não existe, a página apenas troca. Voltar e Avançar não animam: é o comportamento do React, e preserva a posição de rolagem.
- **Hero parado por CSS, não por script.** A próxima seção sobe sobre ele com `position: sticky`, sem trilho extra de rolagem.
- **Uma ferramenta por elemento.** CSS nas entradas, Motion em rolagem e ponteiro, GSAP só na Engineering. Quando dividem uma cena, cada uma escreve no próprio elemento.
- **Entrada do hero encurtada depois de medir.** A primeira versão da sequência deixava a tela pronta mais tarde que a página anterior. Os tempos foram reduzidos até ficar mais rápida que ela, no desktop e no celular.
- **Luz da página de produto feita com a própria foto.** O fundo ao redor da imagem usa a prévia desfocada que o Next já gera, sem arquivo novo e sem tocar nos Masters.
- **Nenhuma dependência adicionada.** A reordenação de listas usa a Web Animations API em um hook próprio (`use-flip.ts`).

## Estabilização antes do merge (2026-12-29)

- **Token próprio para a opção não escolhida.** Os nomes inativos do seletor usavam `--color-muted` (3,16:1 sobre o preto). O novo `--color-idle` (`#767B80`, 4,63:1) fica entre Muted e Steel, para o hover em Steel continuar mais claro. O Muted da marca não mudou.
- **Header espera a troca de página para clarear.** A página nova começa no topo, então ele ficava transparente com a anterior ainda embaixo. O atraso é de CSS, vale só com uma transição de página ativa e usa o tempo do corte.
- **Movimento reduzido sem exceção.** Um fade curto costuma ser aceito nesse modo, mas a regra do projeto é página parada. O `MotionProvider` desliga todas as animações do Motion, e não apenas os deslocamentos.
- **O teste registra o percurso, não o instante.** A cada navegação o React cria dois registros de duração zero (`::view-transition` e o grupo `root`) para esconder a imagem da raiz. Eles duram até a transição terminar e às vezes eram contados como animação. O teste agora ignora o que não tem duração e anota, a cada quadro, tudo o que tem.

## Filme da campanha na Home (2026-12-29)

O vídeo da Trail Rift foi fornecido e pedido para a Home. Isso substitui, só nesta seção, a orientação de não usar vídeo por padrão.

- **Sem parar na tela.** Segurar o filme com `position: sticky`, como no hero, cortaria até um quarto da altura em notebooks comuns, e a bicicleta ocupa quase toda ela. A página rola pelo quadro, que segue em 16:9 até o limite da altura da janela. No celular, o corte é 4:3: o ciclista fica entre 24% e 87% da largura durante o filme, então a bicicleta aparece inteira em todas as cenas.
- **Corte planejado em janelas largas.** A bicicleta inteira não cabe em proporções próximas de 21:9 sem faixas pretas. Nelas, o corte guarda capacete, tronco, quadro e as rodas até perto dos cubos, e perde o chão. Antes o quadro podia ter 125% da altura da janela, e nenhuma posição da rolagem mostrava a cena toda.
- **Título menor no desktop.** De 190 para 125 px em uma tela de 1440. No tamanho original ele cobria as costas do ciclista; com 133 px, o ponto final ainda encostava nele entre 5 e 8 s.
- **Distância entre título e ciclista.** Reduzir só o título custaria impacto. A imagem ficou 5% mais larga que o quadro no desktop, presa à esquerda, o que leva o ciclista para a direita sem distorcer. Na abertura, as duas linhas chegam de lados opostos: a mais longa vem da margem e não passa sobre ele. No pior momento do filme sobram de 3,8% a 6,3% da largura, conforme a tela.
- **Sombra só onde há texto.** O escurecimento lateral caiu de 70% para 44%, e uma sombra acompanha o título. O contraste, medido na tela a cada meio segundo do filme, nunca fica abaixo de 3,29:1. O mínimo para texto grande é 3:1.
- **Foto complementar em corte vertical.** A `trail-action` mostra a mesma cena do primeiro quadro do filme, e as duas ficavam repetidas em sequência. O arquivo é o mesmo; mudou o enquadramento.
- **Três perguntas separadas para tocar.** O que a pessoa escolheu, o que o filme pode fazer sozinho e o que está na tela ficam em variáveis distintas, combinadas em um só lugar (`mayPlay`). Antes, uma única variável guardava as três, e a mudança de movimento reduzido apagava a pausa feita à mão.
- **Corte e opacidade nunca são soltos.** Ao tirar um valor animado do `style`, o Motion limpa o `transform`, mas deixa o último `clip-path` e a última `opacity` no elemento. Na Home, esses dois ficam sempre ligados e o próprio valor volta ao repouso quando o layout largo termina.
- **Botão sobre imagem é uma variante.** `cn()` só junta nomes de classe: com dois fundos no mesmo elemento, vence a ordem do CSS, não a do componente. O `IconButton` agora tem `plain` e `media`, cada um com um único fundo. Evita `!important` e uma dependência só para resolver conflitos.
- **Recomeço com um só vídeo.** Dois vídeos alternados poderiam baixar o arquivo duas vezes. Um `canvas` guarda o último quadro durante a passagem.
- **Esperar em vez de engasgar.** O filme pede cerca de 5 Mbit/s. Abaixo disso ele começava e engasgava; agora a foto fica até haver vídeo suficiente.
- **`trail-landscape` continua em uso** na capa da história "Beyond the road".
