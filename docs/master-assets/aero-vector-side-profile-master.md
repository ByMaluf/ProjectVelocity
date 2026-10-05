# Master Asset — Velocity Aero Vector — Side Profile

**Status:** Official / Approved  
**Model:** Velocity Aero Vector  
**Asset type:** Side Profile Master  
**Approved on:** 2026-10-05  
**Official source image:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`  
**Optimized derivative:** `assets/bikes/aero/vector/master/aero-vector-side-profile-master.webp`  
**Vehicle Bible:** `docs/vehicle-bibles/aero-vector.md`  
**Generation prompt:** `docs/prompts/aero-vector-side-profile-master.md`

---

## Role

Este é o primeiro **Master Asset oficial** da Velocity Aero Vector.

Ele passa a ser referência visual obrigatória para qualquer novo asset do mesmo modelo, em conjunto com a Vehicle Bible.

A Vehicle Bible define as regras do produto; este master define como essas regras se materializam visualmente.

---

## Source of truth

O arquivo PNG original em resolução máxima é a **fonte visual oficial** deste master:

`assets/bikes/aero/vector/master/aero-vector-side-profile-master.png`

Regras:

- preservar o PNG original sem redimensionamento ou recompressão destrutiva;
- usar o PNG como referência prioritária para novas gerações e validações visuais;
- WebP, AVIF ou outros formatos são apenas derivados de produção/web;
- derivados nunca substituem o PNG original como master.

O arquivo WebP existente é um derivado otimizado e pode ser usado em contextos de preview, protótipo ou implementação quando performance for relevante.

---

## What this master freezes

A imagem aprovada consolida visualmente:

- silhueta aero baixa e alongada;
- quadro monocoque de carbono;
- top tube quase horizontal;
- down tube profundo/aerodinâmico;
- dropped seat stays;
- integração do cockpit;
- cabeamento invisível;
- rodas road de perfil alto;
- drivetrain eletrônico 2x12;
- freios a disco;
- pedais presentes e mecanicamente plausíveis;
- Carbon Graphite matte/satin como acabamento dominante;
- Velocity Lime usado como accent técnico;
- Vector Line;
- `VECTOR` no top tube;
- logo completa oficial Velocity aplicada tonalmente no down tube;
- pequenos Velocity Marks nas rodas;
- composição de estúdio neutra usada para documentação do produto.

---

## Branding decision

A configuração oficial da Aero Vector mantém:

- **logo completa Velocity** no down tube;
- acabamento tonal dark/graphite sobre Carbon Graphite;
- **Velocity Mark** em aplicações secundárias menores, como rodas;
- `VECTOR` como identificação do modelo;
- Vector Line como assinatura gráfica exclusiva da bicicleta.

A logo completa no down tube é uma decisão de design oficial do produto, independentemente de eventuais limitações de ferramentas de geração de imagem.

---

## Consistency rule

Para qualquer novo asset da Aero Vector:

1. usar `docs/vehicle-bibles/aero-vector.md` como especificação;
2. usar o PNG deste Side Profile Master como referência visual obrigatória;
3. preservar geometria, componentes, materiais, cores e branding;
4. alterar apenas câmera, perspectiva, iluminação ou contexto quando o prompt do asset permitir;
5. rejeitar gerações em que a bicicleta pareça um modelo diferente.

---

## Next master

O próximo asset oficial a ser produzido é:

> **Velocity Aero Vector — Front 3/4 Master**

Prompt correspondente:

`docs/prompts/aero-vector-front-3-4-master.md`
