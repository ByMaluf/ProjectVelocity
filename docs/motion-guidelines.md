# Motion Guidelines — Velocity v2

**29/12/2026 · Descreve o que está implementado.** A v1 definia requisitos antes de existir código e continua no histórico do Git. Três pontos dela mudaram: o crossfade dos capítulos virou corte inclinado, o pin do GSAP virou `position: sticky` e a troca de página ganhou transição própria. Os motivos estão no [Decisions Log](11-decisions-log.md).

## A ideia: o corte e a luz

O logo da Velocity é atravessado por uma barra inclinada. Essa barra é a aresta de tudo o que entra em cena: fotos, bordas de seção, capítulos e páginas. Quando ela troca de assunto (seção, capítulo ou página), um fio lime a acompanha. Uma foto comum não leva fio.

O segundo recurso é a luz de estúdio: o hero acende, um reflexo corre sobre o carbono, o manifesto se ilumina com a rolagem e a campanha amanhece.

Um efeito novo precisa caber em um desses dois motivos. Ficam de fora partículas, brilho neon, cursor customizado, rolagem sequestrada e animação em loop. O filme da campanha é a única exceção ao loop, e tem botão de pausa.

## Papel de cada cena da Home

| Cena | Função | Movimento no desktop |
| --- | --- | --- |
| Hero | apresentar a máquina | A luz abre da direita para a esquerda, a bicicleta chega, o título sobe linha a linha e um reflexo cruza o quadro. O ponteiro move fundo, luz e bicicleta em profundidades diferentes. Com a rolagem o quadro fica parado, escurece, e as três linhas do título saem em velocidades distintas |
| Seletor | comparar modelos | A seção sobe como uma lâmina inclinada sobre o hero. A foto escolhida é descoberta a partir da linha do modelo |
| Engineering | explicar a engenharia | Quatro capítulos guiados pela rolagem. O corte traz a próxima foto enquanto a câmera se desloca |
| Campanha | sair do estúdio | O quadro começa na inclinação em que a Engineering terminou e abre até as bordas, da noite para o dia, sobre um filme que já está em movimento |
| Manifesto | pausa | Uma luz cruza as palavras com a rolagem |
| Stories | voltar ao ritmo de leitura | Fotos descobertas pelo corte, em dois planos que andam em velocidades diferentes |

## Medidas

| Item | Valor |
| --- | --- |
| Easing padrão | `--ease-velocity`: `cubic-bezier(0.22, 1, 0.36, 1)` |
| Inclinação do corte | largura de 0,26 da altura (14,6°); `105deg` em gradientes |
| Entrada do hero | botões prontos em 0,8 s, título em 0,9 s, bicicleta em 1,1 s, reflexo encerrado em 1,75 s |
| `Reveal` | `rise` 650 ms, `shift` 850 ms, `wipe` 1050 ms; 80 ms entre itens |
| `RiseText` | 900 ms por palavra; 55 ms entre palavras |
| Seletor de modelos | 760 ms para descobrir a foto, 900 ms para ela assentar |
| Engineering | trilho de `380svh` (2,8 telas de percurso); cada corte ocupa 13% dele; câmera entre 1,12 e 1,2 |
| Filme da campanha | 15 s em velocidade natural; começa com metade do quadro na tela e para com menos de 15%; recomeço em 1100 ms |
| Troca de página | corte 540 ms; foto que continua 560 ms |
| Listas que se reordenam | 520 ms; item novo 420 ms |
| `Magnetic` | o botão acompanha 16% da distância do ponteiro ao centro |
| Hover e press | controles e linhas de 160 a 500 ms; fotos de 600 a 900 ms |

## Quem anima o quê

| Ferramenta | Responsabilidade |
| --- | --- |
| CSS | entradas que começam na primeira pintura, hovers, diálogos, troca de foto do seletor e aparência das transições de página |
| Motion | rolagem e ponteiro do hero, bordas de seção, campanha, manifesto, reveals, mega menu, textos do seletor e etapas do Bike Finder |
| GSAP + ScrollTrigger | só a Engineering, carregado sob demanda |
| Web Animations API | reordenação do catálogo e do carrinho (`useFlip`), recomeço do filme (`useFilm`) |

**Regra:** duas ferramentas nunca escrevem a mesma propriedade no mesmo elemento. Quando participam da mesma cena, cada uma tem o seu, um dentro do outro. No hero, `.bike` recebe rolagem e ponteiro (Motion) e `.entry`, dentro dele, recebe a entrada (CSS).

## Filme da campanha

A rolagem abre o quadro; o filme corre no próprio tempo. A câmera dele é a única que se move: a imagem não tem parallax, só o título. As duas linhas dele chegam de lados opostos e já estão no lugar quando o quadro termina de abrir.

- **Do pôster ao filme:** o pôster é o primeiro quadro do próprio vídeo. O filme aparece por cima quando já pode mostrar esse mesmo quadro, por isso a troca não se nota.
- **Recomeço:** o último quadro fica por cima enquanto a primeira cena chega por baixo, já em movimento, por uma borda suave na inclinação do corte. Sem fio lime.
- **Carregamento:** nada é baixado até a seção ficar a uma tela e meia de distância.
- **Início:** sozinho, só quando o navegador prevê tocar até o fim sem parar. Até lá, fica a foto. O botão ignora essa espera.
- **Pausa:** fora da tela ou com a aba escondida, para e depois continua de onde estava. A pausa feita pela pessoa vale até ela apertar Play: rolar, trocar de aba, mudar o movimento reduzido ou chegar ao fim do filme não a desfazem.
- **Só pelo botão:** com movimento reduzido, economia de dados, rede lenta ou navegador que recusa o início automático. Com movimento reduzido, toca uma vez e volta à foto. Ligar essa preferência para o filme; desligar o deixa tocar sozinho de novo, se a pessoa não o pausou.
- **Falha:** ficam a foto e os links; o botão some, porque não teria função.

## Transições de página

Usam o `<ViewTransition>` do React sobre a View Transitions API. O link escolhe o tipo em `transitionTypes`; os estilos ficam em `src/app/transitions.css`.

| Tipo | Quando | O que acontece |
| --- | --- | --- |
| corte (padrão) | páginas sem relação visual | a próxima página é descoberta pela aresta inclinada, com fio lime |
| `MORPH` | a foto continua na próxima página: Home, catálogo e Bike Finder para produto, Stories para artigo | a foto viaja até o novo lugar e o resto cede espaço |
| `MORPH_FROM_BELOW` | o mesmo, a partir de um link no fim da página, como de um modelo para outro | igual ao anterior, sem a cópia do topo, que estava fora da tela |
| `FILTER` | entre categorias do catálogo | só os cards mudam de lugar |

- O header é o ponto fixo de todas as trocas. Se estava sólido, continua opaco até a página nova cobrir a anterior.
- A página nova aceita cliques enquanto a transição ainda toca.
- Sem suporte do navegador, com movimento reduzido ou no Voltar e Avançar, a troca é imediata.

## Regras

- **Conteúdo primeiro.** O HTML do servidor já sai completo e visível. Só é escondido para animar o que ainda está abaixo da dobra. Sem JavaScript nada falta.
- **A animação não atrasa a primeira tela.** A Home não pode ficar pronta mais tarde do que ficaria sem a entrada.
- **Movimento reduzido:** página completa e parada, sem pin, parallax nem efeito de ponteiro. Menus, diálogos, seletor e etapas trocam de estado na hora, sem fade.
- **Toque e telas menores que 64rem:** sem efeito de ponteiro e sem pin; os capítulos ficam empilhados e as fotos entram pelo corte.
- **Rolagem sempre nativa.** Nada intercepta roda, toque ou teclado. Os botões de capítulo apenas rolam até o ponto certo.
- **A bicicleta não se deforma.** Só translação e escala uniforme. Os reflexos existem apenas dentro do recorte dela.
- **Propriedades:** `transform` e `opacity` por padrão; `clip-path` onde o corte é a ideia. Não animar largura, altura, posição, blur ou sombra.
- **Sem estado React por quadro.** Rolagem e ponteiro usam motion values ou a timeline do GSAP. O React só sabe qual capítulo está ativo.
- **Limpeza:** toda animação, listener e ScrollTrigger é desfeita ao desmontar ou quando a media query deixa de valer.
- **Teclado:** se o foco voltar ao hero enquanto ele está coberto, a página rola de volta para mostrá-lo.

## Para quem for mexer

- Página nova: envolva o conteúdo em `<PageTransition>` no próprio `page.tsx`. Um layout não serve, porque ele não sai de cena.
- Os nomes de `<SharedPhoto>` são únicos por página. Se a mesma bicicleta aparece duas vezes, passe `active` só para a escolhida.
- `useScroll` com `target` exige um elemento com altura e nenhum ancestral com `overflow: hidden`. Use `overflow: clip`.
- `reducedMotion="user"`, do Motion, só corta `transform`. Quem desliga `opacity` e `clip-path` é o `MotionProvider`, com `MotionGlobalConfig.skipAnimations`. No CSS, a regra geral fica em `globals.css`; `*` não alcança `::backdrop` nem `::view-transition-*`, que precisam ser citados.
- As condições `HELD` (hero) e `PINNED` (Engineering) existem no TSX e no CSS. Mude os dois lados juntos.
- O LCP da Home é o fundo do estúdio, pintado no primeiro quadro, ainda sob a penumbra. Ele não diz quando a bicicleta aparece. Ao mudar a entrada, compare também os quadros da tela.

## Verificação

`npm run test:e2e` cobre, no build de produção:

- transições de página, segundo clique no meio de uma transição e navegador sem suporte;
- header opaco enquanto a página anterior ainda está embaixo dele;
- movimento reduzido sem nenhum movimento, quadro a quadro, no carregamento, na rolagem, em menus, diálogos, seletor, Bike Finder e trocas de página. O mesmo percurso, sem a preferência, precisa registrar cada movimento, para provar que o teste enxerga;
- Engineering igual para a mesma posição de rolagem na ida, na volta, em saltos e depois de redimensionar;
- troca rápida no seletor terminando na última escolha;
- filme da campanha: um único download, só perto da seção; reprodução, pausas, recomeço, movimento reduzido, economia de dados, recusa do navegador e falha;
- rolagem rápida sem deslocar o layout, capítulos empilhados em telas pequenas e páginas sem JavaScript.

O que ainda depende do olho: ritmo da entrada, integridade das bicicletas durante o corte e fluidez em celular real.
