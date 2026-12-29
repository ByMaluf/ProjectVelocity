# 02 — Site Architecture

> **Nota de precedência (29/12/2026):** esta é a arquitetura conceitual histórica. Para implementar v1, usar [Page Specs](pages/site-page-specs.md) e [Home Page](pages/home-page.md), que refinam ordem, rotas, experiências e escopo. Account, dados/checkout real, preço e tamanhos não especificados não são pré-requisitos; checkout demo local e links funcionais. Consultar [CLAUDE.md](../CLAUDE.md).

## 1. Estrutura global

```text
/
├── bikes
│   ├── road
│   ├── mountain
│   ├── urban
│   └── electric
├── bikes/[slug]
├── bike-finder
├── technology
├── stories
├── stories/[slug]
├── about
├── cart
└── checkout
```

## 2. Home

Sequência conceitual aprovada:

```text
Header
↓
Hero
↓
Choose Your Ride
↓
Featured Bike
↓
Technology
↓
Campaign / Editorial Banner
↓
Featured Bikes
↓
Velocity Stories
↓
Newsletter
↓
Footer
```

## 3. Header

### Desktop

- logo Velocity;
- Bikes;
- Technology;
- Stories/Explore;
- About;
- Search;
- Account;
- Cart.

Comportamento:
- pode ser transparente sobre hero;
- torna-se sólido/blur durante scroll quando necessário;
- `Bikes` abre mega menu editorial.

### Mobile

A navegação deve ser recomposta, com menu dedicado e priorização adequada das ações.

## 4. Hero

Hero de grande impacto, potencialmente próximo de `100svh`.

Exemplo de linguagem:

```text
VELOCITY AERO VECTOR
Engineered for speed.
Performance without compromise.
```

Pode incluir especificações curtas como peso, material e tecnologia.

## 5. Choose Your Ride

Quatro portas de entrada:

- Aero / Road
- Trail / Mountain
- Urban
- E-Line / Electric

Cards grandes, fotografia forte, tipografia de display e microinteração.

## 6. Featured Bike

Seção editorial dedicada a um produto, preferencialmente a Aero Vector na Home inicial.

Objetivos:
- valorizar produto;
- apresentar engenharia;
- criar espaço para motion e scroll;
- estabelecer a linguagem premium.

## 7. Technology

Pode apresentar:
- Carbon Monocoque Frame;
- Aero Geometry;
- Electronic Shifting;
- Carbon Wheels;
- Hydraulic Disc Brakes;
- integração de componentes.

Hotspots técnicos podem ser usados quando agregarem clareza.

## 8. Campaign / Editorial

Bloco full bleed para ritmo visual, storytelling e fotografia cinematográfica.

A linha Trail pode utilizar com maior força a linguagem agressiva do Conceito 03.

## 9. Featured Bikes

Apresenta as quatro bicicletas oficiais da primeira versão.

## 10. Velocity Stories

Conteúdo editorial para aprofundar marca e evitar uma experiência exclusivamente comercial.

Possíveis temas:
- engenharia;
- aerodinâmica;
- trilhas;
- mobilidade urbana;
- energia elétrica;
- cultura de ciclismo.

## 11. Newsletter

Bloco minimalista, próximo ao footer.

Exemplo:

> **RIDE FURTHER.**

## 12. Footer

Deve incluir:
- bicicletas;
- suporte;
- institucional;
- Stories;
- redes sociais;
- região/idioma;
- termos;
- privacidade.

Pode usar `VELOCITY` em escala muito grande como tratamento gráfico.

## 13. Catálogo

Recursos previstos:
- categoria;
- preço;
- material/frame;
- ordenação;
- filtros;
- cards de produto;
- experiência responsiva real.

## 14. Product Page

Uma das páginas mais importantes do projeto.

Estrutura possível:
- hero do produto;
- preço;
- seletor de cor;
- seletor de tamanho;
- CTA;
- performance;
- especificações;
- geometria;
- find your size;
- galeria;
- tecnologia;
- produtos relacionados.

## 15. Bike Finder

Wizard interativo para recomendar uma bicicleta.

Critérios possíveis:
- modalidade;
- terreno;
- prioridade;
- orçamento;
- performance x conforto.

Resultado:
- bicicleta recomendada;
- explicação;
- nível de compatibilidade;
- CTA.

## 16. Interações que diferenciam o projeto

- bike configurator;
- Bike Finder;
- visualização de produto/ângulos;
- scroll storytelling;
- hotspots técnicos;
- mega menu animado;
- page transitions;
- microinterações de carrinho;
- alternância planejada entre seções claras/escuras quando fizer sentido.

## 17. Regra de motion

Motion deve ser intencional. Não animar elementos apenas porque é possível.
