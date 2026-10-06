# Master Asset — Velocity Aero Vector — Front 3/4

**Status:** Official / Approved  
**Model:** Velocity Aero Vector  
**Asset type:** Front 3/4 Master  
**Approved on:** 2026-10-05  
**Official source image:** `assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`  
**Primary prior master:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`  
**Vehicle Bible:** `docs/vehicle-bibles/aero-vector.md`  
**Generation prompt:** `docs/prompts/aero-vector-front-3-4-master.md`

---

## Role

Este é o segundo **Master Asset oficial** da Velocity Aero Vector.

Ele complementa o Side Profile Master ao congelar a leitura tridimensional frontal do mesmo produto físico, sem redesenhar a bicicleta.

A partir desta aprovação, novos assets devem consultar **ambos** os Masters quando relevantes ao ângulo solicitado.

---

## Source of truth

O PNG original em resolução máxima é a fonte visual oficial deste Master:

`assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png`

Regras:

- preservar o PNG original sem redimensionamento ou recompressão destrutiva;
- usar o PNG como referência visual direta para novas vistas e validações;
- derivados WebP/AVIF são permitidos apenas para produção/web;
- derivados nunca substituem este PNG como Master.

---

## What this master freezes

A imagem aprovada confirma, em perspectiva Front 3/4:

- a mesma silhueta aero baixa e alongada do Side Profile;
- top tube fino e quase horizontal;
- down tube profundo e aerodinâmico;
- dropped seat stays;
- cockpit integrado compacto;
- garfo aero e proporções frontais do produto;
- rodas road de carbono de aproximadamente 55 mm;
- pneus slick de performance;
- transmissão eletrônica 2x12;
- front derailleur presente;
- pedal drive-side preto presente e conectado ao crank;
- freios a disco;
- Carbon Graphite matte/satin;
- logo Velocity tonal no down tube;
- `VECTOR` pequeno em Velocity Lime no top tube;
- Vector Line percorrendo o top tube e contornando a transição frontal;
- um slash lime visível na face externa exposta do garfo, compatível com o padrão físico bilateral/simétrico formalizado na Vehicle Bible v1.2;
- exatamente um Velocity Mark na parte inferior de cada aro;
- ausência de logo no head tube;
- ausência de lime nos stays;
- ausência de branding real de terceiros;
- estúdio dark/graphite neutro e consistente com o Side Profile Master.

---

## Consistency rule

Para qualquer novo asset da Aero Vector:

1. consultar `docs/vehicle-bibles/aero-vector.md`;
2. usar o Side Profile Master como referência visual obrigatória;
3. usar este Front 3/4 Master como referência adicional para volumetria frontal, cockpit, garfo e leitura tridimensional do quadro;
4. preservar a mesma bicicleta física;
5. alterar somente câmera, perspectiva, iluminação ou contexto quando o prompt específico permitir;
6. rejeitar qualquer resultado que pareça uma nova interpretação do modelo.

---

## Generation process validated

A geração que originou este Master só foi aceita após o processo ser corrigido para:

- consultar o GitHub antes da geração;
- usar o Side Profile Master como referência visual direta;
- aplicar checklist de identidade e mecânica;
- rejeitar tentativas com geometria, branding, pedal ou grafismos divergentes.

Esse processo passa a ser obrigatório para os próximos Master Assets.

---

## Next master

O próximo asset oficial a ser produzido é:

> **Velocity Aero Vector — Rear 3/4 Master**

Prompt correspondente:

`docs/prompts/aero-vector-rear-3-4-master.md`