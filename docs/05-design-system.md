# 05 — Design System

Status: **v1 aprovado visualmente**.

O sistema deve ser refinado conforme componentes reais e páginas revelarem necessidades novas.

## Grid

- Desktop: 12 colunas
- Tablet: 8 colunas
- Mobile: 4 colunas

O grid deve suportar composições editoriais e assimétricas.

## Containers

Referências conceituais:
- conteúdo principal: aproximadamente `80rem`;
- conteúdo amplo: aproximadamente `90rem`;
- hero/campaign: full bleed quando necessário.

## Spacing

Escala conceitual:

```text
0.25rem
0.5rem
0.75rem
1rem
1.5rem
2rem
3rem
4rem
6rem
8rem
```

Grandes seções devem usar espaçamento fluido com `clamp()` quando fizer sentido.

## Radius

Direção:
- pequeno: `0.25rem`;
- padrão: `0.5rem`;
- grande: `0.75rem`;
- pill: apenas para chips/controles adequados.

Evitar aparência excessivamente arredondada de produto SaaS.

## Borders

- sutis;
- baixo contraste;
- normalmente equivalentes a 1px, implementados de forma coerente com a regra de unidades relativas;
- branco com opacidade baixa em superfícies escuras.

## Responsividade

Princípio:

> **Recompose. Don't shrink.**

Mobile não é desktop encolhido.

Podem mudar:
- ordem;
- grid;
- conteúdo prioritário;
- CTA;
- navegação;
- galeria;
- composição editorial.

## Full bleed x contained

Alternar intencionalmente:
- blocos contidos;
- imagens full width;
- campaigns full bleed;
- seções de produto mais estruturadas.

Essa alternância faz parte da linguagem premium.

## Regra de unidade

Implementações finais devem privilegiar:

```text
rem / em / % / fr / vw / vh / svh / clamp()
```

Evitar `px` como padrão de dimensionamento.
