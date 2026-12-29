# Photography Bible — Velocity v1

**29/12/2026 · Direção para implementação da primeira versão.** Complementa as Vehicle Bibles e a [Asset Strategy](../08-asset-strategy.md); não altera nenhum Master aprovado.

## Direção criativa

Premium industrial + cinematic performance. O produto continua protagonista; atmosfera e movimento dão contexto, não substituem engenharia. A fotografia deve parecer parte de uma mesma marca, mas a categoria física e o caráter de cada bicicleta são distintos. Preferir uma imagem forte e grandes áreas de respiro a montagens e efeitos excessivos.

| Linha | Personalidade de imagem | Ambientes e luz | Aplicação inicial |
| --- | --- | --- | --- |
| Aero Vector | precisão, velocidade, carbono | estúdio escuro arquitetônico, luz recortada neutra fria, asfalto/arquitetura brutalista | Hero e história de engenharia |
| Trail Rift | controle, terreno, força | rocha, singletrack, montanha, luz natural lateral, ar atmosférico discreto | campanha e editorial |
| Urban Flow | mobilidade, leveza | concreto, arquitetura contemporânea, prata acetinado | reutilizar Masters no catálogo e produto |
| E-Line Pulse | integração e energia | arquitetura moderna, luz técnica fria, Ion Blue natural | reutilizar Masters no catálogo e produto |

## Linguagem de imagem

- Contraste alto com sombras legíveis; realces controlados e blacks que ainda separam pneus, quadro e fundo. Sem néon, glow de produto, chuva/fumaça gratuita, fisheye, filtros de cor que alterem acabamentos ou tons fluorescentes.
- Masters: mesma fotografia técnica definida nas quatro Vehicle Bibles, produto inteiro quando a vista exigir, raios, rotores, pedais e logo coerentes. Os 32 PNGs são fontes congeladas; não regenerar, esticar, espelhar ou reescrever o branding.
- Hero: palco full-bleed com área negativa à esquerda e produto à direita, lente de produto longa/normal, câmera baixa porém sem deformação grand-angular. Separar palco e bicicleta para animar por CSS/Motion; sombra de contato independente. As duas camadas permitem mudar composição sem nova renderização.
- Editorial Trail: lente 28–50 mm para paisagem e ação, perspectiva natural, luz de fim de tarde contida; bicicleta em contexto, sem pretender mostrar hardware como close de referência. Movimentos e corpo humanos fisicamente plausíveis, capacete, mãos no guidão, pés nos pedais, sem lettering/terceiros. Fundo não deve lutar com a mensagem.
- Composição: landscape 16:9 ou 2:1 para hero/campanha, safe area de texto; mobile recompor com texto fora da imagem se necessário. Não recortar roda/selim/garfo no hero, nem usar object-fit:cover sem verificar foco. Detalhes técnicos podem ter crop deliberado.
- Exposição e profundidade: luz lateral difusa, realce especular sutil, fotos técnicas nítidas; em ação, atleta e bicicleta nítidos, movimento discreto no fundo. Grading grafite, aço, tons naturais e Velocity Lime apenas como accent oficial.
- Texto, logos de UI, headlines, barras e efeitos ficam no DOM, nunca embutidos nas imagens. Marca no produto: seguir [workflow oficial](../13-brand-application-workflow.md), não reconstruir SVG. Se uma campanha de distância ocultar a marca naturalmente, não inventar letras/símbolos.
- Não é CAD/engenharia certificada; números das Vehicle Bibles são nominais. Fotografia editorial não altera a ficha técnica.

## Orçamento de assets

A solicitação do usuário é acelerar o handoff e não repetir oito imagens por modelo. Limite inicial: quatro imagens complementares, Aero Vector e Trail Rift como protagonistas. Sem novo estúdio para Flow/Pulse, vídeo opcional em V2 e nenhum bloqueio por ausência de vídeo. Se uma candidata complementar não atingir a fidelidade necessária, usar o Master existente em uma composição CSS; não começar nova sequência de iterações sem necessidade real. [Prompts e produção](home-asset-production.md). [Home](../pages/home-page.md).

## Web

Preservar origem em assets/. Derivar arquivos responsivos otimizados (WebP, AVIF opcional; preservar alpha no recorte) conforme o manifesto de entrega. Não esticar nem substituir identificação dos produtos para obter uma composição mais conveniente. Alt descritivo para imagens com conteúdo, alt vazio para palco decorativo. Respeitar reduced motion e mobile.
