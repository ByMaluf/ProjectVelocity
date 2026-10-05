# Prompt Master — Velocity Aero Vector — Front 3/4 Master

**Status:** Ready for generation  
**Depends on:** `docs/vehicle-bibles/aero-vector.md`  
**Primary visual reference:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`  
**Optimized derivative:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.webp`  
**Official wordmark:** `assets/brand/velocity-logo.svg`  
**Official standalone mark:** `assets/brand/velocity-mark.svg`

---

## Objective

Gerar o segundo **Master Asset oficial** da **Velocity Aero Vector**: uma vista **Front 3/4** da mesma bicicleta já aprovada no Side Profile Master.

Este asset não deve redesenhar a Vector. O objetivo é mostrar **o mesmo produto físico em outro ângulo**, acrescentando informação visual sobre:

- largura e volume dos tubos aero;
- desenho frontal do head tube;
- cockpit integrado;
- garfo;
- rodas de 55 mm;
- aplicação lateral da marca;
- relação espacial entre frame, fork, cockpit e drivetrain.

---

## Source of truth

A geração deve obedecer simultaneamente a:

1. `docs/vehicle-bibles/aero-vector.md`;
2. `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`;
3. `assets/brand/velocity-logo.svg`;
4. `assets/brand/velocity-mark.svg`.

O PNG é a referência visual principal e deve ser tratado como **fonte visual oficial**, não como inspiração solta.

Em caso de ambiguidade textual, preservar prioritariamente a identidade física já aprovada no **Side Profile Master**, desde que não contradiga um invariant explícito da Vehicle Bible.

---

## Identity lock

A bicicleta deve ser reconhecível imediatamente como **a mesma Aero Vector do Side Profile Master**.

Não alterar:

- geometria geral do frame;
- relação entre top tube, down tube e seat tube;
- dropped seat stays;
- desenho do garfo;
- cockpit one-piece;
- profundidade das rodas;
- pneus;
- drivetrain 2x12;
- freios a disco;
- pedais;
- acabamento Carbon Graphite;
- Vector Line;
- `VECTOR` no top tube;
- logo completa Velocity no down tube;
- pequenos Velocity Marks nas rodas.

Não criar uma nova interpretação do produto.

---

## Camera — Front 3/4

### Angle

- vista frontal em três quartos;
- mostrar o lado de transmissão de forma suficiente para manter drivetrain reconhecível;
- câmera posicionada aproximadamente entre **30° e 40° em relação ao Side Profile drive-side**;
- roda dianteira visualmente mais próxima da câmera;
- roda traseira parcialmente recuada pela perspectiva;
- altura da câmera próxima ao centro do frame;
- sem câmera extremamente baixa ou alta;
- sem lente ultra-wide;
- perspectiva premium de fotografia de produto.

### Steering

- guidão e roda dianteira quase alinhados ao frame;
- esterço mínimo ou neutro;
- evitar virar excessivamente a roda dianteira apenas para dramatização.

### Framing

- bicicleta inteira visível;
- nenhum corte em rodas, guidão, selim ou pedal;
- margem respirável ao redor do produto;
- composição horizontal;
- produto central ou levemente deslocado de maneira editorial controlada.

---

## Frame & Geometry

Preservar exatamente a linguagem aprovada:

- carbon monocoque aero road frame;
- geometria baixa, longa e agressiva;
- top tube quase horizontal;
- down tube profundo e aerodinâmico;
- head tube curto e integrado;
- seat tube aero próximo à roda traseira;
- dropped seat stays;
- chain stays compactos;
- fork aero de carbono;
- nenhuma solda aparente;
- nenhuma passagem externa de cabo.

A vista 3/4 deve revelar volume e seção dos tubos sem tornar o frame mais grosso, mais curto ou mais relaxado que no Side Profile Master.

---

## Cockpit

- cockpit one-piece integrado;
- drop bar aero;
- stem integrado;
- nenhum cabo ou mangueira aparente;
- proporções idênticas ao produto aprovado;
- largura plausível de road-performance bike;
- acabamento black/carbon graphite.

---

## Wheels & Tires

- road 700c;
- carbono;
- **55 mm de profundidade**;
- pneus slick pretos ~28 mm;
- cubos e raios pretos;
- nenhuma palavra escrita no pneu;
- nenhum decal grande no aro.

### Wheel marks

Usar somente o `Velocity Mark` oficial:

`assets/brand/velocity-mark.svg`

- uma aplicação pequena por roda;
- na superfície do aro, não na borracha;
- escala discreta;
- preservar a geometria oficial do mark;
- não escrever `VELOCITY` nas rodas.

---

## Drivetrain, Brakes & Pedals

- electronic road drivetrain 2x12;
- dois chainrings;
- cassette road plausível;
- rear derailleur eletrônico compacto;
- corrente mecanicamente coerente;
- hydraulic disc brakes;
- calipers escuros;
- discos realistas;
- pedal clipless road presente;
- crank arms completos;
- nenhum branding de terceiros.

A perspectiva não pode criar componentes duplicados, fundidos ou mecanicamente impossíveis.

---

## Color & Finish

### Frame

**Carbon Graphite** quase preto:

- matte/satin dominante;
- pequenas áreas graphite gloss;
- volume revelado pela iluminação;
- leitura de carbono extremamente sutil;
- sem carbon weave exagerado.

### Accent

**Velocity Lime `#D7FB04`** usado minimamente.

---

## Official Velocity branding

### Down tube wordmark

A Aero Vector oficial possui a **logo completa Velocity** aplicada no down tube.

Referência obrigatória:

`assets/brand/velocity-logo.svg`

Regras:

- preservar a geometria real da logo;
- não substituir por simples texto `VELOCITY`;
- não usar uma fonte aproximada;
- não reconstruir ou redesenhar letras;
- acabamento tonal **near-black / graphite gloss** sobre Carbon Graphite matte;
- baixo contraste;
- escala proporcional ao Side Profile Master;
- logo totalmente contida fisicamente no down tube;
- a perspectiva 3/4 deve deformar apenas pela perspectiva natural da superfície, nunca pela reconstrução da marca.

### VECTOR

- pequeno;
- uppercase;
- próximo ao seat tube no top tube;
- Velocity Lime;
- mesma lógica e posição física do Side Profile Master.

---

## Vector Line

Preservar a Vector Line exatamente como assinatura da Aero Vector:

- lime;
- fina;
- limpa;
- integrada ao frame;
- sem glow;
- sem seta;
- sem texto;
- mesma localização física do produto aprovado;
- a mudança aparente deve ocorrer somente por perspectiva.

---

## Fork Accent

- somente um slash lime discreto;
- mesma localização física do Side Profile Master;
- sem logo adicional no garfo.

---

## Studio Environment

Preservar a linguagem de documentação do Side Profile Master:

- estúdio neutro e escuro;
- fundo graphite/dark gray;
- piso discreto;
- sombra de contato natural;
- sem cenário outdoor;
- sem props;
- sem ciclista;
- sem fumaça;
- sem neon ambiental;
- sem chuva;
- sem motion blur.

O ambiente deve ser secundário ao produto.

---

## Lighting

- fotografia premium de produto;
- iluminação lateral e superior controlada;
- edge highlights suficientes para mostrar a volumetria frontal;
- matte graphite continua legível;
- graphite gloss produz highlights sutis;
- lime permanece nítido sem emitir luz;
- preservar detalhe mecânico;
- sem áreas estouradas.

---

## Rendering Style

- photorealistic product photography;
- industrial design realism;
- premium road cycling manufacturer aesthetic;
- realistic carbon construction;
- mechanical plausibility;
- high micro-detail;
- sem concept-art exaggeration;
- sem sci-fi styling.

---

## Hard constraints

Rejeitar qualquer geração que:

- mude o desenho do frame;
- pareça uma bicicleta diferente do Side Profile Master;
- use logo Velocity incorreta;
- transforme a logo em tipografia genérica;
- omita pedal;
- altere drivetrain 2x12;
- crie cabos externos;
- altere rodas 55 mm;
- transforme pneus em gravel;
- use rim brakes;
- adicione suspensão;
- use flat bar;
- crie seat stays altos;
- aumente significativamente a quantidade de lime;
- adicione logos de terceiros;
- duplique componentes;
- crie peças impossíveis;
- corte partes da bicicleta;
- use perspectiva extrema;
- transforme a imagem em campanha cinematográfica.

---

## Generation instruction

> Generate the **Velocity Aero Vector Front 3/4 Master** as a photorealistic premium product photograph of the exact same production bicycle shown in the approved PNG Side Profile Master. The Side Profile PNG is a strict identity reference, not loose inspiration. Rotate the established bicycle into a controlled front three-quarter drive-side view while preserving frame geometry, proportions, cockpit, 55 mm wheels, 2x12 electronic drivetrain, disc brakes, pedals, Carbon Graphite material system, Velocity Lime accents, Vector Line, VECTOR model marking, official Velocity down-tube wordmark geometry, and official wheel marks. Do not redesign or reinterpret the bicycle. Use a neutral dark studio, technically plausible components, clean controlled lighting, and complete product framing. The result must look like another official catalog photograph of the same physical bicycle.

---

## Validation checklist

O Front 3/4 só pode ser aprovado se:

- [ ] parece exatamente a mesma Aero Vector do Side Profile Master;
- [ ] frame e proporções foram preservados;
- [ ] ângulo é front 3/4, não side profile ou rear 3/4;
- [ ] cockpit permanece one-piece;
- [ ] cabeamento continua invisível;
- [ ] rodas continuam 55 mm;
- [ ] drivetrain continua 2x12;
- [ ] pedal está presente;
- [ ] freios a disco são plausíveis;
- [ ] Carbon Graphite permanece dominante;
- [ ] Vector Line está correta;
- [ ] `VECTOR` está coerente;
- [ ] wordmark oficial Velocity está correto e contido no down tube;
- [ ] wheel marks são discretos e oficiais;
- [ ] nenhum branding adicional foi inventado;
- [ ] nenhuma parte da bicicleta foi cortada;
- [ ] nenhum componente foi duplicado ou deformado;
- [ ] estúdio permanece neutro e consistente com o Side Profile Master.

Qualquer falha estrutural ou de identidade exige nova geração antes da aprovação.
