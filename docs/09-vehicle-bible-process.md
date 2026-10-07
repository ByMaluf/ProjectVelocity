# 09 — Vehicle Bible Process

## Definição

A **Vehicle Bible** é o documento mestre de consistência visual de cada bicicleta.

Ela deve permitir que um novo chat, designer ou processo de geração compreenda o modelo e produza novos assets sem reinventá-lo.

## O que a Vehicle Bible resolve

Ela documenta:
- identidade;
- geometria;
- componentes;
- materiais;
- cores;
- acabamento;
- branding;
- assinatura visual;
- invariantes;
- variações permitidas;
- fotografia;
- assets mestres.

## Estrutura obrigatória

### 1. Model Identity
- nome;
- linha;
- categoria;
- posicionamento;
- propósito.

### 2. Personality
- atributos visuais;
- sensação;
- contexto de uso.

### 3. Frame & Geometry
- material;
- tubos;
- proporções;
- postura;
- integração.

### 4. Components
- cockpit;
- rodas;
- pneus;
- transmissão;
- freios;
- suspensão quando aplicável;
- selim;
- canote.

### 5. Color & Finish
- cor principal;
- accents;
- matte/gloss;
- materiais expostos.

### 6. Branding
- aplicação da marca;
- posição;
- escala;
- tratamentos permitidos.

### 7. Signature Features
Elementos que tornam o modelo reconhecível.

### 8. Product Identity Fingerprint

Cada Vehicle Bible deve explicar por que aquele produto é reconhecível **sem depender apenas de logo, cor ou grafismo**.

Seguir `docs/12-product-identity-system.md` e congelar, quando aplicável:

- silhueta;
- arquitetura mecânica;
- cockpit;
- selim/canote;
- rodas/pneus;
- freios;
- drivetrain;
- suspensão;
- pedais;
- proteções;
- assinatura gráfica exclusiva.

### 9. Visual Invariants
Itens que **não podem mudar** em imagens futuras.

### 10. Allowed Variations
Itens que podem mudar sem alterar a identidade.

Exemplo:
- fundo;
- luz;
- câmera;
- ambiente;
- presença de ciclista;
- clima.

### 11. Official Views
Assets considerados referência oficial.

### 12. Photography Direction
Regras específicas do modelo.

### 13. Prompt Base
Prompt estrutural reutilizável para novos assets.

## Regra de identidade entre produtos

A consistência da Velocity deve ser percebida como **família industrial**, não como repetição dos mesmos componentes em bicicletas diferentes.

Uma nova bicicleta não deve copiar automaticamente frame, saddle, freios, drivetrain, cockpit, pneus, pedais ou grafismos de um modelo anterior. Cada componente deve ser validado contra categoria, uso e personalidade do modelo em questão.

## Consistência entre chats

A Vehicle Bible textual aumenta muito a consistência, mas **não é garantia matemática de reprodução idêntica**.

Para máxima fidelidade, o pacote deve conter:

1. Vehicle Bible;
2. Product Identity Fingerprint;
3. assets mestres;
4. Visual Invariants explícitos;
5. prompt-base;
6. logo/branding oficial em arquivo;
7. referências visuais do produto.

## Validação do primeiro Master

Antes de aprovar o Side Profile inicial, validar separadamente:

1. marca;
2. categoria;
3. identidade própria do modelo;
4. plausibilidade mecânica;
5. assinatura gráfica;
6. fidelidade do branding oficial.

Um produto pode estar bonito e ainda ser rejeitado se falhar em qualquer desses pontos.

## Ordem de criação aprovada

1. Velocity Aero Vector
2. Velocity Trail Rift
3. Velocity Urban Flow
4. Velocity E-Line Pulse

Uma bicicleta por vez para reduzir contaminação conceitual e maximizar consistência.