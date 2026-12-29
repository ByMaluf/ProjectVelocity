# Páginas e fluxos — escopo v1

**29/12/2026 · Complemento da arquitetura conceitual.** Objetivo: MVP de portfólio navegável, moderno e responsivo; não back-end de fabricante real. Implementar Home primeiro, depois experiências complementares. [Home](home-page.md), [conteúdo](../content-v1.md), [plano](../implementation-plan.md).

## Rotas e requisitos

| Rota | Escopo |
| --- | --- |
| / | Home conforme especificação; hero Aero, seleção de quatro, Engineering, Trail campaign, manifesto, footer |
| /bikes | catálogo dos quatro modelos, busca por texto, filtros categoria/material, ordenação de nome (preço só se valores definidos); empty state e reset; cards com Front 3/4 e dados reais da Bible |
| /bikes/road, /bikes/mountain, /bikes/urban, /bikes/electric | versões de catálogo pré-filtradas; canonical/metadata distinguível, links de navegação; preferir uma fonte de dados e componentes compartilhados |
| /bikes/aero-vector, /bikes/trail-rift, /bikes/urban-flow, /bikes/e-line-pulse | template Product Detail único e adaptado à identidade; gerar static params/metadata dos 4; slug desconhecido notFound() |
| /technology | narrativa técnica por sistemas: carbon frame (Vector/Rift), brakes, drivetrain (quatro tecnologias distintas), electric (Pulse); fotos de detalhes existentes; links aos modelos; sem alegações de laboratório |
| /stories | lista de dois artigos editoriais com editorial/masters; /stories/precision-in-motion e /stories/beyond-the-road (conteúdo v1); links reais |
| /about | manifesto Built for Motion, quatro linhas, transparência de projeto fictício; sem história corporativa inventada, números de vendas ou equipe |
| /bike-finder | wizard de 3 perguntas sobre terreno (road/trail/city), energia (human/e-assist) e prioridade (speed/control/daily/assist); recomendar com motivos e link produto; sem recomendação médica/tamanho ou falsa IA; resultados determinísticos |
| /cart | carrinho de demonstração local sem cobrança; itens dos quatro modelos, quantidade/remover/reset, link checkout. Configuração opcional uma cor oficial; não inventar disponibilidade ou tamanhos |
| /checkout | revisão local de seleção; CTA "Complete demo" confirma sem pedido real, sem pagamento nem coleta de endereço, nome ou email; indicar explicitamente que se trata de demo. Não prometer integração |
| /privacy | explicação curta de demo/armazenamento local e ausência de transação (sem linguagem jurídica de compliance fictício); link no footer |

Rotas extras, conta, autenticação, integração de pagamento, back-end, comparação avançada de tamanhos/estoque, blog CMS, 3D e vídeo fora do primeiro sprint. Não renderizar controles mortos. Se o usuário quiser preços/tamanhos, definir depois; não apresentar valores numéricos de preço/peso/alcance inventados. Carrinho funciona sem total monetário; rotular claramente. Não exigir escolha de tamanho se não especificada. No footer, evitar links para serviços inexistentes.

## Product Detail: estrutura
1. Breadcrumb real, hero com nome e descrição da linha, foto Front 3/4, cor oficial (uma swatch marcada selecionada, sem variantes); CTA primário Add to demo cart, secundário View specifications. Desktop split, mobile stack. Side Profile opcional como imagem principal de comparação; manter proporção object-contain.
2. Galeria com 8 imagens oficiais, navegação por thumbnails/Embla, setas e index acessível; não fingir giro 360º com 4 vistas. Permitir expandir visual em dialog com foco/teclado/escape e alt por vista. Sem autoplay.
3. Features (3–4) com os close-ups de quadro/suspensão/motor, cockpit, roda/freio e drivetrain, textos derivados da Vehicle Bible. Distinção por categoria, não novas fotos. Alternância editorial; animações de reveal, sem repetir pin em todas as páginas. 
4. Specs estruturadas (tabela/dl) por frame, rodas, drivetrain, brakes/suspension/motor se aplicável, cor oficial. Números nominais conforme Bible e pequeno disclaimer da natureza conceitual. Não gerar quadro de geometria ou guia de tamanhos sem medidas reais.
5. Outros modelos + links catálogo/technology/bike-finder; CTA de demo se útil. Nenhum checkout real.

## Componentes e estado
Header, MegaMenu, MobileNav, SearchDialog (filtra quatro bikes e stories), Footer, ProductCard, ProductSelector, ProductGallery, SpecsTable, Chapter, Campaign, Button/Link, Drawer, CartProvider (localStorage validado e sincronizado, sem dados pessoais), FinderWizard, EmptyState. Reutilizar conforme Design/Component Systems. Preferir semântica nativa, sr-only quando apropriado, aria-live em estados dinâmicos; links para navegação, botões para ações. Não gerar dashboards/cartões genéricos.

## SEO, navegação e responsividade
Metadata de rota e slugs a partir dos dados tipados, title/description específicos e OpenGraph local com assets existentes; sitemap/robots segundo ambiente (sem fingir domínio real); canonical só com base URL de deploy configurada; usar alt e headings consistentes, um H1 por página. Loading/404/error relevantes sem fake skeleton infinito. Navegação por teclado e touch, sem overflow; light sections opcionais só se contraste e paleta aprovados.
