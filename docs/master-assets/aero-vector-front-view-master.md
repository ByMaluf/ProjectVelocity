# Master Asset — Velocity Aero Vector — Front View

**Status:** Official / Approved  
**Model:** Velocity Aero Vector  
**Asset type:** Front View Master  
**Approved on:** 2026-10-05  
**Official source image:** `assets/bikes/aero/vector/master/aero-vector-front-view-master.png`  
**Prior Masters:**  
- `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`  
- `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`  
- `assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png`  
**Vehicle Bible:** `docs/vehicle-bibles/aero-vector.md`  
**Generation prompt:** `docs/prompts/aero-vector-front-view-master.md`  
**Preflight:** `docs/audits/aero-vector-front-view-preflight.md`

---

## Role

Este é o quarto **Master Asset oficial** da Velocity Aero Vector.

Ele congela a leitura frontal do mesmo produto físico já definido pelos três Masters anteriores e adiciona referência autoritativa para largura do cockpit, espaçamento do garfo, espessura frontal do frame, alinhamento central das rodas e comportamento visual dos grafismos quando vistos de frente.

---

## Source of truth

O PNG original em resolução máxima é a fonte visual oficial deste Master:

`assets/bikes/aero/vector/master/aero-vector-front-view-master.png`

Blob registrado no repositório no momento da aprovação:

`743a078d01d31e55da846cd0cc00f565b49f094c`

Regras:

- preservar o PNG original sem redimensionamento ou recompressão destrutiva;
- usar o PNG como referência visual direta para futuras vistas, detalhes e validações frontais;
- derivados WebP/AVIF são permitidos apenas para produção/web;
- derivados nunca substituem este PNG como Master.

---

## What this master freezes

A imagem aprovada confirma, em vista frontal centrada:

- câmera praticamente alinhada a `0°` de yaw com o eixo longitudinal da bicicleta;
- cockpit one-piece integrado, centralizado e com proporções coerentes com o Front 3/4 Master;
- steering reto;
- garfo aero com espaçamento e leitura frontal definidos;
- roda dianteira centralizada no frame;
- roda traseira alinhada atrás da dianteira;
- pneus slick road e caráter de aro aero profundo;
- head tube Carbon Graphite sem Velocity Mark, `V`, logo ou lettering frontal;
- ausência de cabos externos;
- componentes escuros e brand-neutral;
- ausência de `ULTEGRA`, Shimano, SRAM, Campagnolo, Dura-Ace ou qualquer outro branding de terceiros;
- Vector Line visível apenas nas porções da transição frontal fisicamente expostas pelo ângulo;
- continuidade bilateral coerente da Vector Line na região frontal do frame;
- padrão de slashes lime do garfo **bilateral/simétrico**, um em cada face externa das lâminas quando ambas estão visíveis;
- ausência de lime nos seat stays e chain stays;
- ausência de wheel graphics adicionais inventados;
- Carbon Graphite matte/satin com iluminação de estúdio dark/graphite consistente com a família de Masters.

---

## Approval history

A Front View exigiu revisão iterativa antes da aprovação final.

Tentativas anteriores foram rejeitadas por introduzir elementos que não pertenciam ao produto, incluindo:

- Velocity Mark / `V` lime no head tube;
- lettering real de terceiros em componentes;
- leitura incorreta dos accents do garfo;
- ausência/subexposição de um detalhe da transição frontal da Vector Line.

A revisão final foi aceita após:

- remoção completa de logo/mark do head tube;
- remoção de branding real de componentes;
- restauração da continuidade frontal da Vector Line;
- validação de que os slashes do garfo pertencem a um **padrão físico bilateral/simétrico**, formalizado na Vehicle Bible v1.2;
- manutenção da composição frontal, alinhamento e identidade mecânica do produto.

---

## Consistency rule

Para novos assets da Aero Vector:

1. consultar `docs/vehicle-bibles/aero-vector.md`;
2. usar o Side Profile Master para proporções laterais e localização de branding;
3. usar o Front 3/4 Master para volumetria frontal e integração cockpit/frame;
4. usar o Rear 3/4 Master para relações de profundidade e rear triangle;
5. usar este Front View Master para largura do cockpit, espaçamento do garfo, centerline e leitura frontal dos grafismos;
6. preservar a mesma bicicleta física;
7. rejeitar qualquer nova imagem que mova side branding para superfícies frontais ou introduza logos/componentes não aprovados.

---

## Next master

O próximo asset oficial a ser produzido é:

> **Velocity Aero Vector — Frame Detail Master**

Prompt correspondente:

`docs/prompts/aero-vector-frame-detail-master.md`

Preflight correspondente:

`docs/audits/aero-vector-frame-detail-preflight.md`