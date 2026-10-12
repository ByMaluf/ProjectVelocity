# 13 — Brand Application Workflow

## Objetivo

Definir como a marca Velocity deve ser aplicada em Master Assets sem depender da capacidade de um gerador de imagem de reconstruir logos vetoriais com fidelidade.

A regra central passa a ser:

> **A IA pode gerar o produto e o espaço de aplicação da marca, mas não deve redesenhar os assets oficiais.**

Os arquivos abaixo são as únicas autoridades geométricas da marca:

- `assets/brand/velocity-logo.svg`
- `assets/brand/velocity-mark.svg`

## Problema que esta regra resolve

Durante a criação dos Masters, reconstruções generativas do wordmark e do Velocity Mark apresentaram falhas recorrentes:

- letras deformadas;
- inclinação incorreta;
- proporções alteradas;
- símbolos genéricos no lugar do Velocity Mark;
- cores ou contraste fora do padrão;
- aplicação inconsistente entre vistas.

Essas falhas não devem ser tratadas como variações aceitáveis da marca.

## Fluxo obrigatório para Masters

### Passo A — geração física

A geração principal deve priorizar:

- geometria da bicicleta;
- arquitetura mecânica;
- componentes;
- materiais;
- iluminação;
- estúdio;
- posição e superfície onde a marca será aplicada.

Quando houver risco de reconstrução incorreta, o gerador deve deixar a região de branding **limpa e sem lettering inventado**.

### Passo B — aplicação determinística

Após a imagem física ser aprovada como base:

- aplicar o `velocity-logo.svg` real no quadro;
- aplicar o `velocity-mark.svg` real nas rodas quando o modelo exigir;
- respeitar perspectiva, orientação, escala, material e contraste especificados na Vehicle Bible;
- nunca substituir os SVGs por texto digitado, desenho aproximado ou símbolo gerado.

A aplicação deve deformar apenas o necessário para acompanhar a perspectiva/superfície física do produto. A geometria interna da marca não pode ser redesenhada.

## Wordmark no quadro

Quando a Vehicle Bible pedir o wordmark no down tube:

- usar o SVG oficial completo;
- manter a ordem e geometria original das letras;
- alinhar ao eixo físico do tubo;
- usar transformação de perspectiva apenas para aderência à superfície;
- respeitar o acabamento definido para o modelo, normalmente graphite gloss tonal sobre Carbon Graphite matte;
- evitar rotação arbitrária que faça a marca parecer torta em relação ao tubo.

## Velocity Mark nas rodas

Quando a Vehicle Bible pedir um mark por roda:

- usar exatamente `velocity-mark.svg`;
- manter o corpo claro/branco e o accent lime oficial;
- posicionar no aro conforme a Bible, normalmente próximo de 6 horas;
- manter mesma escala e geometria entre rodas, corrigindo apenas o necessário pela perspectiva da câmera;
- não usar V genérico, chevron simples, monograma improvisado ou mark all-lime.

## Regra de fallback

Se a etapa de composição vetorial ainda não puder ser executada com precisão:

> **É melhor um Master candidate com áreas de branding limpas do que uma imagem com marca incorreta.**

Um candidato fisicamente correto pode permanecer pendente de branding. Um candidato com logo deformada não pode virar Master final.

## Validação obrigatória

Antes de aprovar qualquer Master com branding visível, validar separadamente:

1. a geometria é a do SVG oficial?
2. a marca está completa?
3. a orientação acompanha a superfície física correta?
4. o contraste/material está de acordo com a Vehicle Bible?
5. o Velocity Mark das rodas usa a geometria branca + lime oficial?
6. não existe nenhum logo gerado, duplicado ou aproximado?

Se qualquer resposta for não, o branding deve ser corrigido antes da promoção para Master.

## Escopo

Esta política vale para todos os modelos Velocity presentes e futuros.

Ela complementa:

- `docs/04-brand-guidelines.md`
- `docs/09-vehicle-bible-process.md`
- `docs/12-product-identity-system.md`
- Vehicle Bible específica de cada modelo.
