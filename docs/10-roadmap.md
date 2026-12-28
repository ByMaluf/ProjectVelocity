# 10 — Roadmap

## Status atualizado — Urban Flow (2026-12-28)

Este registro de progresso **substitui qualquer indicação histórica abaixo** de que a Vehicle Bible da Rift ainda precisa ser aprovada ou de que o Side Profile ainda não foi criado.

- **Aero Vector:** 8/8 Master Assets concluídos e aprovados.
- **Trail Rift** — 8/8 Masters aprovados conforme a [Vehicle Bible v1.1](vehicle-bibles/trail-rift.md). O [Side Profile](../assets/bikes/trail/rift/master/trail-rift-side-profile-master.png) é a referência física principal e a [Front 3/4](../assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png) complementa a leitura de profundidade. A [Rear 3/4](../assets/bikes/trail/rift/master/trail-rift-rear-3-4-master.png) registra a vista traseira pelo lado da transmissão. A [Front View](../assets/bikes/trail/rift/master/trail-rift-front-view-master.png) registra o conjunto frontal alinhado e os pedais corrigidos. O [Frame / Suspension Detail](../assets/bikes/trail/rift/master/trail-rift-frame-suspension-detail-master.png) mostra a articulação traseira, o amortecedor e o acabamento do carbono. O [Cockpit Detail](../assets/bikes/trail/rift/master/trail-rift-cockpit-detail-master.png) documenta guidão, manoplas, mesa, manetes, comandos e cabeamento revisado. O [Wheel / Brake Detail](../assets/bikes/trail/rift/master/trail-rift-wheel-brake-detail-master.png) mostra a roda dianteira, o rotor revisado e o símbolo no aro. O [Drivetrain Detail](../assets/bikes/trail/rift/master/trail-rift-drivetrain-detail-master.png) encerra a série com o detalhe da transmissão. [Registro completo](../assets/bikes/trail/rift/master/README.md).
- **Urban Flow** — [Vehicle Bible 03 v0.1](vehicle-bibles/urban-flow.md) em avaliação. Direção escolhida pelo usuário combinando minimalismo e esportividade urbana.
- **Marca** — Os SVGs oficiais continuam sendo a referência para a geometria do logotipo e dos símbolos dos aros.
- **Método:** o usuário decidiu continuar com geração de imagens para a Rift, como exceção operacional documentada no registro de decisões. O pipeline 3D continua documentado como alternativa, mas não bloqueia esta etapa.
- **Urban Flow e E-Line Pulse:** ainda não iniciados na produção de Masters.

### Próxima ação imediata

Avaliar o [estudo de perfil da Flow](prompts/urban-flow-side-profile-concept.md), revisar as invariantes e consolidar a Vehicle Bible antes da produção dos Masters.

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
- **Vehicle Bible 02 — Velocity Trail Rift v1.1 oficial / frozen baseline**;
- **Trail Rift — conjunto completo de 8/8 Master Assets aprovado e salvo no repositório**.

## Etapa atual

Aero Vector e Trail Rift têm suas Vehicle Bibles oficiais e os conjuntos completos de Masters aprovados. A Vehicle Bible 03 — Velocity Urban Flow está em revisão.

## Próximas etapas macro

1. Vehicle Bible 03 — Urban Flow;
2. Master Assets Urban Flow;
3. Vehicle Bible 04 — E-Line Pulse;
4. Master Assets E-Line Pulse;
5. Photography Bible global;
6. assets ambientais/campaigns;
7. especificação final das páginas;
8. conteúdo/copy final;
9. Prompt Mestre de implementação em Markdown;
10. implementação Next.js;
11. revisão em browser;
12. refinamento de UI e motion;
13. acessibilidade/performance/SEO;
14. deploy Vercel.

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
