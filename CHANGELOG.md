# Changelog

## 2026-12-29

- **Correção: toque perdido nos carrosséis.** Em conexões lentas, um toque nas setas antes de a página terminar de carregar não fazia nada. No seletor de modelos do celular e na galeria do produto, os controles agora aparecem apagados até funcionarem.
- **Correção: a Home ficava presa no layout largo.** Ao girar um tablet, estreitar a janela ou ligar o movimento reduzido no meio da rolagem, o filme da Trail Rift continuava cortado pela diagonal, e o texto e os botões do hero podiam sumir até recarregar a página. Agora os dois voltam ao estado completo na hora.
- **Ajustes no filme da Trail Rift antes do merge.**
  - **Enquadramento:** o título encostava no ciclista nas cenas de perfil. Agora sobram pelo menos 3,8% da largura da tela entre os dois durante todo o filme. O quadro nunca passa da altura da janela, então capacete, tronco e quadro da bicicleta aparecem juntos também em janelas baixas e ultrawide.
  - **Play/Pause:** o fundo clareava ao passar o mouse e o ícone sumia sobre cenas claras. O botão ganhou uma variante própria para uso sobre imagem, que escurece no hover.
  - **Pausa manual:** ligar e desligar o movimento reduzido desfazia a pausa feita pela pessoa. Agora ela vale até a pessoa apertar Play.
  - **Testes:** novos casos de navegador cobrem os três pontos, incluindo o enquadramento em 11 tamanhos de tela.
- **Filme da Trail Rift em "Beyond the road.".** A paisagem estática da campanha deu lugar ao vídeo oficial de 15 s. O quadro ainda abre pela diagonal, da noite para o dia, e o filme já está em movimento quando a luz chega. Ele só é baixado quando a seção se aproxima, toca enquanto está na tela e recomeça por uma passagem suave, na inclinação do logo. Há um botão de Play/Pause. Com movimento reduzido, economia de dados ou falha no vídeo, a seção mostra o primeiro quadro como foto. A foto complementar ganhou corte vertical, porque repetia a cena que abre o filme.
- **Header opaco durante a rolagem.** O conteúdo da página aparecia por trás da logo e dos controles. O fundo sólido deixou de ter transparência e, na troca de página, o header só clareia depois que a página nova cobre a anterior. A transparência sobre o hero e a transição de cor foram mantidas.
- **Modelos inativos mais legíveis no seletor da Home.** O contraste dos nomes passou de 3,16:1 para 4,63:1 com o novo token `--color-idle`. Hover, foco e modelo escolhido continuam distintos.
- **Correção: movimento reduzido ainda deixava animações.** O menu de bicicletas, o texto do seletor, as etapas do Bike Finder e o fundo dos diálogos continuavam animando. Agora trocam de estado na hora.
- **Testes de navegador mais confiáveis.** O teste de movimento reduzido passou a registrar cada quadro, em vez de olhar um único instante, e o de links visita cada página uma vez só.
- **Refinamento visual e de motion.** O corte inclinado do logo passou a ser a aresta de tudo o que entra em cena, e a luz de estúdio, o segundo recurso. Na Home, cada seção ganhou um movimento com função própria: o hero acende e fica parado enquanto a próxima seção sobe sobre ele, os capítulos da Engineering trocam por um corte guiado pela rolagem e a campanha abre da noite para o dia. As trocas de página têm transição, e a foto da bicicleta viaja até a página do produto. Seletor, cards, navegação, galeria, carrinho e Bike Finder receberam respostas próprias. Movimento reduzido, toque e navegadores sem suporte recebem a página completa. Nenhuma dependência ou imagem nova. Detalhes nas [Motion Guidelines v2](docs/motion-guidelines.md).
- **Correção: a busca do catálogo perdia letras em digitação rápida.** O campo lia o valor da URL, que o Next atualiza com baixa prioridade, e cada tecla podia partir de um texto antigo. O estado da busca agora vive em memória e a URL o acompanha. Recarregar, Voltar, Avançar e os outros filtros continuam funcionando.
- **Ajustes de layout.** Categoria encostada na borda em 320 px, botão do seletor em duas linhas em 1024 px, miniaturas da galeria em duas linhas em 768 px e rodas da Rift cortadas nas capas de Stories em telas pequenas.
- **Autoria creditada no site.** Logo ByMaluf, copiada sem alterações do portfólio para `assets/author/`, no rodapé de todas as páginas e na About, com link para o portfólio. Autor incluído também na metadata e no README.
- **Primeira versão do site implementada** na branch `feature/initial-implementation`, aguardando avaliação antes de qualquer merge. Next.js 16, React 19, TypeScript strict, Tailwind 4, Motion e GSAP ScrollTrigger. Home completa, catálogo com filtros na URL, quatro categorias, quatro produtos com oito vistas, Technology, Stories, About, Bike Finder, busca, carrinho e checkout demo, privacidade e 404. Testes unitários e de navegador incluídos; as escolhas técnicas estão no [Decisions Log](docs/11-decisions-log.md). Masters e documentos aprovados não foram alterados.
- **Handoff de implementação concluído.** [CLAUDE.md](CLAUDE.md) orienta o agente a começar o frontend imediatamente pela Home. [Photography Bible](docs/photography/photography-bible.md), [Home](docs/pages/home-page.md), [Motion Guidelines](docs/motion-guidelines.md), [Page Specs](docs/pages/site-page-specs.md), [Content v1](docs/content-v1.md), [Implementation Plan](docs/implementation-plan.md), [Asset Manifest](docs/asset-manifest.md) e [JSON](docs/asset-manifest.json) publicados.
- Quatro referências complementares da Home: stage cinematográfico vazio e recorte Aero em alpha, landscape e ação Trail Rift; PNGs fonte e WebP web verificados em `assets/campaigns/home/`. Candidatas editoriais para avaliar na implementação, não novos Masters. [Produção/revisão](docs/photography/home-asset-production.md). Os 32 Masters oficiais foram preservados; sem novas imagens para Flow/Pulse, vídeo opcional após v1.
- Roadmap simplificado a pedido do usuário para acelerar portfólio. UI inglesa, escopo fictício/demonstração sem e-commerce real, prioridade Home com Motion/GSAP, catálogo e páginas de produto. Código ainda não iniciado; implementação com Claude.

## 2026-12-28

- **E-Line Pulse — Drivetrain Detail Master V01 aprovado (8/8); 32/32 Master Assets oficiais concluídos.** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-drivetrain-detail-master.png) 1774 × 887, blob `c8534f3ac48f0df8a16de4dd8978eb735c5426bd`, preservado sem alterações. Gerado com as sete referências oficiais; ressalvas de oclusão registradas no [prompt e revisão](docs/prompts/e-line-pulse-drivetrain-detail-master.md). As quatro Vehicle Bibles e seus oito Masters por modelo estão aprovados. Próxima etapa prevista: Photography Bible global.

- **E-Line Pulse — Wheel / Brake Detail Master V02 aprovado (7/8).** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-wheel-brake-detail-master.png) 1448 × 1086, blob `bfbc5c3835cc30a6437fe29864c556bb0a612d7d`, preservado sem alterações. Rotor regenerado e marca original aplicada; ressalva de proporção nominal registrada no [prompt e revisão](docs/prompts/e-line-pulse-wheel-brake-detail-master.md). Próximo e último: [Drivetrain Detail](docs/prompts/e-line-pulse-drivetrain-detail-master.md), documentado antes da geração com sete referências oficiais.

- **E-Line Pulse — Cockpit Detail Master aprovado (6/8).** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-cockpit-detail-master.png) 1672 × 941, blob `a8260a0dad038cf88a27544ae9cb2dbc0dbbc648`, preservado sem alterações. Uma geração e aplicação de PULSE, conforme [prompt e revisão](docs/prompts/e-line-pulse-cockpit-detail-master.md). Próximo: [Wheel / Brake Detail](docs/prompts/e-line-pulse-wheel-brake-detail-master.md), documentado antes da geração com seis Masters oficiais.

- **E-Line Pulse — Frame / Motor & Battery Detail Master aprovado (5/8).** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-frame-motor-battery-detail-master.png) 1536 × 1024, blob `82ab0c3cb169ccc621d7c033989a1c289ace648b`, preservado sem alterações. Uma geração e aplicação vetorial, conforme [prompt e revisão](docs/prompts/e-line-pulse-frame-motor-battery-detail-master.md). Próximo: [Cockpit Detail](docs/prompts/e-line-pulse-cockpit-detail-master.md), documentado antes da geração com cinco Masters oficiais.

- **E-Line Pulse — Front View Master v03 aprovado (4/8).** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-front-view-master.png) 1448 × 1086, blob `d8409c01147f96a36afdca0f6750de37538d3448`, preservado sem alterações. O [prompt e revisão](docs/prompts/e-line-pulse-front-view-master.md) registram rotação das pedivelas e ressalva de projeção lateral. Próximo asset: [Frame / Motor & Battery Detail](docs/prompts/e-line-pulse-frame-motor-battery-detail-master.md) documentado antes da geração com os quatro Masters oficiais.

- **E-Line Pulse — Rear 3/4 Master aprovado (3/8).** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-rear-3-4-master.png) de 1536 × 1024, blob `87b7b3d96fda86a748c25ed1c79afafc1f7631dc`, preservado sem alterações. A [revisão](docs/prompts/e-line-pulse-rear-3-4-master.md) registra a limpeza generativa, aplicação dos SVGs e oclusão do braço distante. [Front View](docs/prompts/e-line-pulse-front-view-master.md) documentada antes da geração com os três Masters oficiais.

- **E-Line Pulse — Front 3/4 Master aprovado (2/8).** [PNG oficial](assets/bikes/e-line/pulse/master/e-line-pulse-front-3-4-master.png) 1536 × 1024, blob `af42689263444ffb63c1110b5b95cb8124ef7278`, preservado sem alterações. A [revisão](docs/prompts/e-line-pulse-front-3-4-master.md) registra aplicação vetorial oficial e oclusão parcial do pedivela distante. Próxima imagem: [Rear 3/4](docs/prompts/e-line-pulse-rear-3-4-master.md), documentada antes da geração com os dois Masters aprovados.

- **E-Line Pulse — Side Profile Master (1/8) e Vehicle Bible v1.0 aprovados.** [Side Profile Master](assets/bikes/e-line/pulse/master/e-line-pulse-side-profile-master.png), PNG original 1536 × 1024, blob `07cf57d7b23b7ed0cfeb96565236748a4d354be2`. Próxima imagem: [Front 3/4](docs/prompts/e-line-pulse-front-3-4-master.md), documentada antes da geração.

- **E-Line Pulse — candidata inicial refinada com marca.** Vehicle Bible v0.2 registra acabamento visual de soldas suavizadas; primeira candidata com grafismos oficiais aguardando aprovação. [Revisão](docs/prompts/e-line-pulse-side-profile-concept.md).

- **Velocity Urban Flow — Drivetrain Detail Master v02 aprovado; 8/8 Masters concluídos.** PNG original [oficial](assets/bikes/urban/flow/master/urban-flow-drivetrain-detail-master.png), 1774 × 887, blob `92c00574e8dfae2ea534f78e357207ec520b6895`, sem novas alterações. O conjunto completo preserva a Vehicle Bible v1.0. Ressalvas mecânicas registradas no [prompt e revisão](docs/prompts/urban-flow-drivetrain-detail-master.md).
- **E-Line Pulse — proposta de Vehicle Bible 04 v0.1** e [prompt de exploração](docs/prompts/e-line-pulse-side-profile-concept.md) documentados antes da geração; ainda sem aprovação.

- **Velocity Urban Flow — Wheel / Brake Detail Master aprovado (7/8).**
- [PNG oficial](assets/bikes/urban/flow/master/urban-flow-wheel-brake-detail-master.png) de 1448 × 1086 px publicado sem alterações após aprovação. Blob Git: `9ec925cc16b659b022dd9757c38f59cc80a6a3bc`. Símbolo SVG aplicado junto à válvula; ressalva da proporção aparente do rotor registrada no [prompt e revisão](docs/prompts/urban-flow-wheel-brake-detail-master.md).
- Último Master: Drivetrain Detail, documentado antes da geração com sete referências oficiais.

- **Velocity Urban Flow — Cockpit Detail Master aprovado (6/8).**
- [PNG oficial](assets/bikes/urban/flow/master/urban-flow-cockpit-detail-master.png) de 1672 × 941 px publicado sem alterações após aprovação. Blob Git: `a5a150c918c4c7ae7167b1c8a930791e899f26c5`. Inscrição FLOW aplicada separadamente e ressalvas de cabeamento/comando de marchas registradas no [prompt e revisão](docs/prompts/urban-flow-cockpit-detail-master.md).
- Próxima imagem: Wheel / Brake Detail Master, documentada antes da geração com seis referências oficiais.

- **Velocity Urban Flow — Frame Detail Master aprovado (5/8).**
- [PNG oficial](assets/bikes/urban/flow/master/urban-flow-frame-detail-master.png) de 1536 × 1024 px publicado sem alterações. Blob Git: `6f5c53e3c9629e81d6b0981b635fc045cfb714fc`. Wordmark aplicado com paths do SVG oficial e inscrição FLOW, conforme [prompt e revisão](docs/prompts/urban-flow-frame-detail-master.md). A aplicação vetorial alterou apenas as duas regiões de inscrição na base limpa.
- Próxima imagem: Cockpit Detail Master, documentada antes da geração com cinco referências oficiais.

- **Velocity Urban Flow — Front View Master aprovada (4/8).**
- [PNG oficial](assets/bikes/urban/flow/master/urban-flow-front-view-master.png) da segunda versão, 1448 × 1086 px, publicado sem alterações após a aprovação. Blob Git: `a0a0368e5bbb405cd20fb09413b9a87b2f14c051`. Pedais revisados por edição generativa; oclusão do pedivela e pequenas diferenças de pixels fora da região revisada registradas no [prompt](docs/prompts/urban-flow-front-view-master.md).
- Próxima imagem: Frame Detail Master, documentada antes da geração com quatro referências oficiais.

- **Velocity Urban Flow — Rear 3/4 Master aprovado (3/8).**
- [PNG oficial](assets/bikes/urban/flow/master/urban-flow-rear-3-4-master.png) publicado sem alterações, 1536 × 1024 px. Blob Git: `f14b8d67bc81b27acfcf9264e1befe46b99a2e0d`. Aplicação de marca e ressalva de perspectiva registradas no [prompt da Rear 3/4](docs/prompts/urban-flow-rear-3-4-master.md).
- Próxima vista: Front View Master, documentada antes da geração com três referências oficiais.

- **Velocity Urban Flow — Front 3/4 Master aprovado (2/8).**
- [PNG oficial](assets/bikes/urban/flow/master/urban-flow-front-3-4-master.png) publicado sem alterações após a aprovação, 1536 × 1024 px, blob Git `973f459c250153b1a5c79a72231229083161ff24`. Aplicação dos SVGs oficiais e filete lime registrada no [prompt](docs/prompts/urban-flow-front-3-4-master.md). O braço esquerdo parcialmente oculto impede a confirmação dimensional da posição exata dos pedais.
- Próxima vista: Rear 3/4 Master, documentada antes da geração.

- **Velocity Urban Flow — Vehicle Bible 03 v1.0 e primeiro Master (1/8) aprovados.**
- [Side Profile Master](assets/bikes/urban/flow/master/urban-flow-side-profile-master.png) publicado no PNG aprovado de 1536 × 1024, com ajuste localizado do pedal esquerdo e aplicação dos SVGs de marca. A comparação confirmou a preservação dos demais pixels.
- Identificador Git do PNG: `6258793fa2405a3c5a34027e4c46db8d0adb8ab3`.
- README, roadmap, registro de Masters e decisões atualizados. Próxima vista: Front 3/4 Master.

- **Velocity Trail Rift — conjunto de Master Assets concluído em 8/8.**
- [Drivetrain Detail Master](assets/bikes/trail/rift/master/trail-rift-drivetrain-detail-master.png) aprovado na primeira versão e publicado em PNG original de 1774 × 887. A imagem conserva a leitura da transmissão e o estúdio das referências. A oclusão parcial da roldana superior limita a verificação do percurso da corrente.
- Identificador Git do PNG: `bb4ae4289268245911a8cf21f57550040c904bbf`.
- Vehicle Bible, README, roadmap, registro de Masters e Decisions Log atualizados. Próxima etapa prevista: Vehicle Bible 03 — Urban Flow.

- [Wheel / Brake Detail Master da Trail Rift](assets/bikes/trail/rift/master/trail-rift-wheel-brake-detail-master.png) aprovada pelo usuário na segunda versão e publicada em PNG original de 1448 × 1086. A revisão reduziu o rotor, regularizou as perfurações e preservou o símbolo branco e verde-limão no aro. A escala visual do rotor continua ligeiramente superior à especificação nominal, mas próxima do perfil lateral aprovado. O conjunto chegou a **7/8 Masters**.
- Identificador Git do PNG: `9656a70d7c9e211551315e68433bdfc2b5244580`.
- Próxima entrega: Drivetrain Detail Master.

- [Cockpit Detail Master da Trail Rift](assets/bikes/trail/rift/master/trail-rift-cockpit-detail-master.png) aprovada pelo usuário na segunda versão e publicada em PNG original de 1672 × 941. A revisão removeu a linha extra do comando sem fio, preservando a leitura dos demais componentes e grafismos. O conjunto chegou a **6/8 Masters**.
- Identificador Git do PNG: `23027809da551e439045710dd2942426cb3e4e96`.

- [Frame / Suspension Detail Master da Trail Rift](assets/bikes/trail/rift/master/trail-rift-frame-suspension-detail-master.png) aprovada e publicada em PNG de 1536 × 1024. Comparação com as vistas lateral e em três quartos confirma a continuidade visual do percurso do cabo sob o top tube e da arquitetura da suspensão. O conjunto chegou a **5/8 Masters**.
- Identificador Git do PNG: `0382126e7550b43726b62186deb3815c0abdd98a`.

- [Front View Master da Trail Rift](assets/bikes/trail/rift/master/trail-rift-front-view-master.png) aprovada e publicada em PNG de 1448 × 1086. Pedais de plataforma corrigidos localmente, preservando o restante da imagem. O conjunto chegou a **4/8 Masters**.
- Identificador Git do PNG: `7f69c403482d260e1de922ea959b6c66c91b0fcd`.

- [Rear 3/4 Master da Trail Rift](assets/bikes/trail/rift/master/trail-rift-rear-3-4-master.png) publicada após aprovação do usuário, em PNG original de 1536 × 1024. O conjunto chegou a **3/8 Masters**.
- Identificador Git do PNG: `88bd3e94a7379f9aa8aebc6722d68c59b67e02ac`.

## 2026-12-27

- [Front 3/4 Master da Trail Rift](assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png) aprovada e adicionada em PNG original de 1536 × 1024. O conjunto chegou a **2/8 Masters**.
- O identificador Git do PNG é `1464690efd71dbffd9364b1034c1abc6f84cce7b`.

## 2026-10-07

- **Velocity Aero Vector — conjunto de Master Assets concluído oficialmente em 8/8.**
- Drivetrain Detail Master aprovado e salvo em `assets/bikes/aero/vector/master/aero-vector-drivetrain-detail-master.png`.
- Blob SHA verificado no `main`: `8388d6ec651199b07d98ea7b1460225a8a7a66bb`.
- Drivetrain Detail final consolidado com drivetrain road 2x12, front derailleur, pedal road clipless, cassette/rear derailleur brand-neutral e ambientação dark/graphite alinhada aos demais Masters.
- Documentação oficial criada em `docs/master-assets/aero-vector-drivetrain-detail-master.md`.
- Audit do Drivetrain Detail encerrado como `APPROVED / OFFICIAL`.
- `assets/bikes/aero/vector/master/README.md` atualizado para registrar os oito Masters oficiais.
- Roadmap atualizado: a etapa atual passa de Master Assets da Aero Vector para **Vehicle Bible 02 — Velocity Trail Rift**.
- Decisions Log atualizado para registrar a Aero Vector v1.2 e o encerramento formal do conjunto de Masters.

## 2026-10-06

- Frame Detail Master aprovado.
- Cockpit Detail Master aprovado.
- Wheel / Brake Detail Master aprovado e salvo em `assets/bikes/aero/vector/master/aero-vector-wheel-brake-detail-master.png`.
- Consolidado o workflow de validação por Vehicle Bible + Masters aprovados + prompts/preflights versionados antes da geração.

## 2026-10-05

- **Velocity Aero Vector — Side Profile Master aprovado oficialmente.**
- O Side Profile aprovado passa a ser referência visual obrigatória da Aero Vector em conjunto com a Vehicle Bible.
- Asset salvo no repositório em `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`.
- Documentação do master criada em `docs/master-assets/aero-vector-side-profile-master.md`.
- Decisão de branding confirmada: a Aero Vector mantém a **logo completa oficial Velocity no down tube**, com aplicação tonal dark/graphite; o Velocity Mark permanece para aplicações secundárias menores.
- Confirmado que dificuldades de reprodução de marca por ferramentas generativas não devem alterar o design oficial do produto.
- Criado o Prompt Master do próximo asset: `docs/prompts/aero-vector-front-3-4-master.md`.
- Front 3/4, Rear 3/4 e Front View foram posteriormente aprovados como Masters oficiais da mesma bicicleta física.

## 2026-10-04

- Confirmadas as quatro linhas e quatro bicicletas oficiais da primeira versão.
- Nomes fechados: Aero Vector, Trail Rift, Urban Flow e E-Line Pulse.
- Expansão futura em famílias de modelos aprovada, porém adiada para pós-v1.
- Processo de Vehicle Bible definido como mecanismo de consistência visual.
- **Vehicle Bible 01 — Velocity Aero Vector promovida para `v1.0` e congelada como baseline oficial.**
- Aero Vector definida com frame monocoque de carbono, geometria aero baixa/agressiva, dropped seat stays, cockpit integrado, cabeamento interno, drivetrain eletrônico 2x12, rodas 700c com aro de carbono de 55 mm e pneus slick ~28 mm.
- Identidade visual da Aero Vector congelada: Carbon Graphite matte/satin, branding Velocity tonal gloss no down tube, `VECTOR` pequeno no top tube, Vector Line lime e pequeno accent lime no garfo.
- Criado o Prompt Master do primeiro asset oficial: `docs/prompts/aero-vector-side-profile-master.md`.
- Logo principal recebeu uma atualização leve e o SVG mais recente passou a ser a referência oficial vigente.
- Repositório `ProjectVelocity` definido como fonte central da documentação.

## 2026-10-03 e decisões anteriores consolidadas

- Stack principal definida: Next.js + React + TypeScript + Tailwind CSS.
- Motion definido como ferramenta principal de animação.
- GSAP reservado para storytelling/scroll avançado.
- Paleta oficial aprovada.
- Tipografia definida: Barlow Condensed + Inter.
- Layout System v1 aprovado.
- Component System v1 aprovado provisoriamente.
- Direções visuais aprovadas: Conceito 01 como principal e Conceito 03 como secundário/agressivo.
