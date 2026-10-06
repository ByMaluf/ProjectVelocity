# Velocity Aero Vector — Master Assets

Esta pasta contém os Master Assets oficiais aprovados da **Velocity Aero Vector**.

## Side Profile Master

### Source / Master original

`aero-vector-side-profile-master.png`

Este PNG original em resolução máxima é a **fonte visual oficial** da Aero Vector para o Side Profile Master.

Não deve ser substituído por versões redimensionadas ou recomprimidas.

### Optimized derivative

`aero-vector-side-profile-master.webp`

O WebP é apenas um derivado otimizado para preview, prototipação e uso web quando apropriado. Ele não substitui o PNG master.

O asset foi aprovado em 2026-10-05 e é a primeira referência visual obrigatória da bicicleta, em conjunto com:

- `docs/vehicle-bibles/aero-vector.md`
- `docs/master-assets/aero-vector-side-profile-master.md`

## Front 3/4 Master

### Source / Master original

`aero-vector-front-3-4-master.png`

Este PNG original em resolução máxima é a **fonte visual oficial** da Aero Vector para a vista Front 3/4.

O asset foi aprovado em 2026-10-05 após geração usando o Side Profile Master como referência visual direta e validação de identidade do produto.

Documentação correspondente:

- `docs/master-assets/aero-vector-front-3-4-master.md`
- `docs/prompts/aero-vector-front-3-4-master.md`

## Rear 3/4 Master

### Source / Master original

`aero-vector-rear-3-4-master.png`

Este PNG original em resolução máxima é a **fonte visual oficial** da Aero Vector para a vista Rear 3/4.

O asset foi aprovado em 2026-10-05 após validação contra os Masters anteriores e correção da tentativa que introduzia lime indevido no seat stay.

Documentação correspondente:

- `docs/master-assets/aero-vector-rear-3-4-master.md`
- `docs/prompts/aero-vector-rear-3-4-master.md`

## Front View Master

### Source / Master original

`aero-vector-front-view-master.png`

Este PNG original em resolução máxima é a **fonte visual oficial** da Aero Vector para a vista frontal.

O asset foi aprovado em 2026-10-05 após validação de geometria frontal, cockpit, alinhamento das rodas, ausência de branding de terceiros e consolidação do padrão bilateral/simétrico dos slashes lime do garfo na Vehicle Bible v1.2.

Documentação correspondente:

- `docs/master-assets/aero-vector-front-view-master.md`
- `docs/prompts/aero-vector-front-view-master.md`
- `docs/audits/aero-vector-front-view-preflight.md`

## Regra de consistência

Novos masters devem representar a **mesma bicicleta física**, sem reinterpretar quadro, componentes, materiais, branding ou proporções.

Para futuras gerações, usar como referências visuais diretas, sempre que o ângulo ou detalhe for relevante:

1. `aero-vector-side-profile-master.png`
2. `aero-vector-front-3-4-master.png`
3. `aero-vector-rear-3-4-master.png`
4. `aero-vector-front-view-master.png`

Os PNGs aprovados têm prioridade visual sobre descrições abstratas quando um detalhe já estiver resolvido nos Masters.

A Vehicle Bible vigente é:

`docs/vehicle-bibles/aero-vector.md`

Geração puramente textual não é suficiente para aprovar uma nova vista ou detalhe como Master Asset quando a fidelidade física depende dos Masters existentes.