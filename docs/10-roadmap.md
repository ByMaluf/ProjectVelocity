# 10 — Roadmap

## Status atualizado — Trail Rift (2026-12-28)

Este registro de progresso **substitui qualquer indicação histórica abaixo** de que a Vehicle Bible da Rift ainda precisa ser aprovada ou de que o Side Profile ainda não foi criado.

- **Aero Vector:** 8/8 Master Assets concluídos e aprovados.
- **Trail Rift** — 7/8 Masters aprovados conforme a [Vehicle Bible v1.1](vehicle-bibles/trail-rift.md). O [Side Profile](../assets/bikes/trail/rift/master/trail-rift-side-profile-master.png) é a referência física principal e a [Front 3/4](../assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png) complementa a leitura de profundidade. A [Rear 3/4](../assets/bikes/trail/rift/master/trail-rift-rear-3-4-master.png) registra a vista traseira pelo lado da transmissão. A [Front View](../assets/bikes/trail/rift/master/trail-rift-front-view-master.png) registra o conjunto frontal alinhado e os pedais corrigidos. O [Frame / Suspension Detail](../assets/bikes/trail/rift/master/trail-rift-frame-suspension-detail-master.png) mostra a articulação traseira, o amortecedor e o acabamento do carbono. O [Cockpit Detail](../assets/bikes/trail/rift/master/trail-rift-cockpit-detail-master.png) documenta guidão, manoplas, mesa, manetes, comandos e cabeamento revisado. O [Wheel / Brake Detail](../assets/bikes/trail/rift/master/trail-rift-wheel-brake-detail-master.png) mostra a roda dianteira, o rotor revisado e o símbolo no aro.
- **Próxima entrega** — [Drivetrain Detail Master da Rift](prompts/trail-rift-drivetrain-detail-master.md).
- **Marca** — Os SVGs oficiais continuam sendo a referência para a geometria do logotipo e dos símbolos dos aros.
- **Método:** o usuário decidiu continuar com geração de imagens para a Rift, como exceção operacional documentada no registro de decisões. O pipeline 3D continua documentado como alternativa, mas não bloqueia esta etapa.
- **Urban Flow e E-Line Pulse:** ainda não iniciados na produção de Masters.

### Próxima ação imediata

Gerar e avaliar o [Drivetrain Detail Master](prompts/trail-rift-drivetrain-detail-master.md) com os sete Masters aprovados como referências. Conferir transmissão sem fio 1×12, cassete, câmbio traseiro, corrente, coroa, pedivela, pedal e proteções, preservando a identidade visual e o estúdio da Rift.

---


## Concluído

- conceito geral da Velocity;
- tagline;
- direção visual principal;
- direção visual secundária;
- logo principal;
- ícones/favicons;
- paleta;
- tipografia;
- stack técnica;
- arquitetura conceitual do site;
- Layout System v1;
- Component System v1;
- quatro linhas;
- quatro modelos;
- processo de Vehicle Bible;
- **Vehicle Bible 01 — Velocity Aero Vector v1.2**;
- **Aero Vector — conjunto completo de 8/8 Master Assets aprovado e salvo no repositório**;
- **Vehicle Bible 02 — Velocity Trail Rift v0.1 draft criada para revisão**.

## Etapa atual

### Vehicle Bible 02 — Velocity Trail Rift

A fase de Master Assets da Aero Vector foi concluída.

A primeira proposta estruturada da Trail Rift está registrada em:

`docs/vehicle-bibles/trail-rift.md`

Status atual:

> **v0.1 — Draft / Review required before freeze**

Decisões centrais propostas para aprovação antes do `v1.0`:

- full-suspension 29er;
- 150 mm front / 140 mm rear;
- four-bar / Horst-link;
- air shock sob o top tube;
- drivetrain eletrônico/wireless 1x12;
- flat pedals pretos;
- pneus trail ~2.4–2.5";
- Carbon Graphite / Obsidian Carbon;
- logo Velocity tonal no down tube;
- `RIFT` lime no top tube;
- assinatura gráfica `Rift Fracture` com dois slashes diagonais offset;
- um Velocity Mark pequeno por roda.

Próxima atividade:

> **Revisar e aprovar a Vehicle Bible 02 → promover para v1.0 → criar o Prompt Master do Side Profile.**

Nenhum Master Asset da Rift deve ser oficializado antes desse freeze.

## Próximas etapas macro

1. aprovar/freeze Vehicle Bible 02 — Trail Rift v1.0;
2. Master Assets Trail Rift;
3. Vehicle Bible 03 — Urban Flow;
4. Master Assets Urban Flow;
5. Vehicle Bible 04 — E-Line Pulse;
6. Master Assets E-Line Pulse;
7. Photography Bible global;
8. assets ambientais/campaigns;
9. especificação final das páginas;
10. conteúdo/copy final;
11. Prompt Mestre de implementação em Markdown;
12. implementação Next.js;
13. revisão em browser;
14. refinamento de UI e motion;
15. acessibilidade/performance/SEO;
16. deploy Vercel.

## Fluxo de prototipação

O Figma pode ser utilizado, mas o projeto não deve ficar bloqueado por limitações de integração.

Fluxo alternativo aprovado:

```text
Conceito
↓
Design System
↓
Assets
↓
Specs / Wireframes
↓
Implementação
↓
Browser
↓
Revisão visual
↓
Iteração
```
