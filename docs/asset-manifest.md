# Registro de assets para implementação

**29/12/2026 · Handoff.** O [manifesto JSON](asset-manifest.json) é o mapa explícito de caminhos, alt text e hashes. Todos os caminhos são relativos à raiz, confirmados no repositório no fechamento do handoff. Não usar imagem remota, stock, placeholders genéricos ou redesenhar a marca. **32 Masters oficiais imutáveis, quatro complementares para a Home (não Masters).** A implementação pode começar com esses assets.

## Marca

- [SVG oficial](../assets/brand/velocity-logo.svg) — header/footer/brand; preserve paths/gradientes.
- [Mark oficial](../assets/brand/velocity-mark.svg) e ícones [lime](../assets/brand/velocity-icon-lime.svg), [dark](../assets/brand/velocity-icon-dark.svg), [black](../assets/brand/velocity-icon-black.svg) — ícone/favicons conforme contraste.
- [Wordmark bike graphite](../assets/brand/velocity-logo-bike-graphite.svg) é versão de aplicação no quadro, não logo principal da UI.

## Assets complementares (uma geração por asset)

| ID | WebP pronto para uso | Dimensões | Bytes | Uso e fallback |
| --- | --- | --- | ---: | --- |
| home-aero-stage | [WebP](../assets/campaigns/home/web/home-aero-stage.webp) · [PNG original](../assets/campaigns/home/source/home-aero-stage.png) | 1672×941 | 74,862 | CSS graphite background |
| home-aero-cutout | [WebP](../assets/campaigns/home/web/home-aero-cutout.webp) · [PNG original](../assets/campaigns/home/source/home-aero-cutout.png) | 1448×1086 · alpha | 349,726 | assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png |
| trail-landscape | [WebP](../assets/campaigns/home/web/trail-landscape.webp) · [PNG original](../assets/campaigns/home/source/trail-landscape.png) | 1672×941 | 201,492 | assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png |
| trail-action | [WebP](../assets/campaigns/home/web/trail-action.webp) · [PNG original](../assets/campaigns/home/source/trail-action.png) | 1672×941 | 268,948 | assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png |

### Filme

| ID | Arquivo | Formato | Bytes | Uso e fallback |
| --- | --- | --- | ---: | --- |
| trail-rift-fpv | [MP4](../public/videos/campaigns/home/trail-rift-fpv.mp4) | 1920×1080 · 24 fps · 15 s · H.264 · sem áudio | 9,176,308 | Home, "Beyond the road."; fallback no pôster |
| trail-rift-fpv (pôster) | [WebP](../assets/campaigns/home/web/trail-rift-fpv-poster.webp) | 1920×1080 | 160,812 | primeiro quadro do MP4, sem edição |

Se o MP4 mudar, extraia o pôster de novo: a troca entre os dois só é invisível porque são o mesmo quadro. Um teste compara os dois arquivos com o manifesto.

O palco não contém bicicleta nem lettering, a Aero é composta em camada transparente com sombra CSS. O recorte é uma edição generativa visualmente próxima, com canais alpha reais e proporção preservada, mas não pixel-idêntica ao Master (não utilizar como referência técnica ou substituir a marca). Ampliar e validar recorte e logo no browser; se necessário, usar Front 3/4 Master intacto na Home. As duas fotos da Rift são editoriais: não usar como galeria de specs, não inferir geometria/funcionamento, marcas podem estar não legíveis. Não há aprovação individual dessas candidatas pelo usuário; foram preparadas para avaliação na implementação, conforme autorização de seguir com tudo. Revisão e prompts em [home-asset-production](photography/home-asset-production.md).

## Masters por modelo
### Velocity Aero Vector

| Vista | PNG oficial | Blob Git |
| --- | --- | --- |
| side-profile | [aero-vector-side-profile-master.png](../assets/bikes/aero/vector/master/aero-vector-side-profile-master.png) | `cf6b4d91265e994ba9a1c6a88fdb4291da7e40a9` |
| front-3-4 | [aero-vector-front-3-4-master.png](../assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png) | `3057ae0e985cc67f3ce0ec2f2a041bba2010f633` |
| rear-3-4 | [aero-vector-rear-3-4-master.png](../assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png) | `3db70007ef9fa058886ba22394dc4e499d7afced` |
| front-view | [aero-vector-front-view-master.png](../assets/bikes/aero/vector/master/aero-vector-front-view-master.png) | `743a078d01d31e55da846cd0cc00f565b49f094c` |
| frame-detail | [aero-vector-frame-detail-master.png](../assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png) | `f381ec284b11e56656b5185c2c4dc8728ea103d4` |
| cockpit-detail | [aero-vector-cockpit-detail-master.png](../assets/bikes/aero/vector/master/aero-vector-cockpit-detail-master.png) | `a406aee070212cb0afbe5ab08fb216f95a2bebf1` |
| wheel-brake-detail | [aero-vector-wheel-brake-detail-master.png](../assets/bikes/aero/vector/master/aero-vector-wheel-brake-detail-master.png) | `cbf1e3aee4d756cfdc4721e611556d86be91aa17` |
| drivetrain-detail | [aero-vector-drivetrain-detail-master.png](../assets/bikes/aero/vector/master/aero-vector-drivetrain-detail-master.png) | `8388d6ec651199b07d98ea7b1460225a8a7a66bb` |

### Velocity Trail Rift

| Vista | PNG oficial | Blob Git |
| --- | --- | --- |
| side-profile | [trail-rift-side-profile-master.png](../assets/bikes/trail/rift/master/trail-rift-side-profile-master.png) | `4a395ab11004e1b6ac3403c2f2d85dcc1eace6b2` |
| front-3-4 | [trail-rift-front-3-4-master.png](../assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png) | `1464690efd71dbffd9364b1034c1abc6f84cce7b` |
| rear-3-4 | [trail-rift-rear-3-4-master.png](../assets/bikes/trail/rift/master/trail-rift-rear-3-4-master.png) | `88bd3e94a7379f9aa8aebc6722d68c59b67e02ac` |
| front-view | [trail-rift-front-view-master.png](../assets/bikes/trail/rift/master/trail-rift-front-view-master.png) | `7f69c403482d260e1de922ea959b6c66c91b0fcd` |
| frame-suspension-detail | [trail-rift-frame-suspension-detail-master.png](../assets/bikes/trail/rift/master/trail-rift-frame-suspension-detail-master.png) | `0382126e7550b43726b62186deb3815c0abdd98a` |
| cockpit-detail | [trail-rift-cockpit-detail-master.png](../assets/bikes/trail/rift/master/trail-rift-cockpit-detail-master.png) | `23027809da551e439045710dd2942426cb3e4e96` |
| wheel-brake-detail | [trail-rift-wheel-brake-detail-master.png](../assets/bikes/trail/rift/master/trail-rift-wheel-brake-detail-master.png) | `9656a70d7c9e211551315e68433bdfc2b5244580` |
| drivetrain-detail | [trail-rift-drivetrain-detail-master.png](../assets/bikes/trail/rift/master/trail-rift-drivetrain-detail-master.png) | `bb4ae4289268245911a8cf21f57550040c904bbf` |

### Velocity Urban Flow

| Vista | PNG oficial | Blob Git |
| --- | --- | --- |
| side-profile | [urban-flow-side-profile-master.png](../assets/bikes/urban/flow/master/urban-flow-side-profile-master.png) | `6258793fa2405a3c5a34027e4c46db8d0adb8ab3` |
| front-3-4 | [urban-flow-front-3-4-master.png](../assets/bikes/urban/flow/master/urban-flow-front-3-4-master.png) | `973f459c250153b1a5c79a72231229083161ff24` |
| rear-3-4 | [urban-flow-rear-3-4-master.png](../assets/bikes/urban/flow/master/urban-flow-rear-3-4-master.png) | `f14b8d67bc81b27acfcf9264e1befe46b99a2e0d` |
| front-view | [urban-flow-front-view-master.png](../assets/bikes/urban/flow/master/urban-flow-front-view-master.png) | `a0a0368e5bbb405cd20fb09413b9a87b2f14c051` |
| frame-detail | [urban-flow-frame-detail-master.png](../assets/bikes/urban/flow/master/urban-flow-frame-detail-master.png) | `6f5c53e3c9629e81d6b0981b635fc045cfb714fc` |
| cockpit-detail | [urban-flow-cockpit-detail-master.png](../assets/bikes/urban/flow/master/urban-flow-cockpit-detail-master.png) | `a5a150c918c4c7ae7167b1c8a930791e899f26c5` |
| wheel-brake-detail | [urban-flow-wheel-brake-detail-master.png](../assets/bikes/urban/flow/master/urban-flow-wheel-brake-detail-master.png) | `9ec925cc16b659b022dd9757c38f59cc80a6a3bc` |
| drivetrain-detail | [urban-flow-drivetrain-detail-master.png](../assets/bikes/urban/flow/master/urban-flow-drivetrain-detail-master.png) | `92c00574e8dfae2ea534f78e357207ec520b6895` |

### Velocity E-Line Pulse

| Vista | PNG oficial | Blob Git |
| --- | --- | --- |
| side-profile | [e-line-pulse-side-profile-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-side-profile-master.png) | `07cf57d7b23b7ed0cfeb96565236748a4d354be2` |
| front-3-4 | [e-line-pulse-front-3-4-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-front-3-4-master.png) | `af42689263444ffb63c1110b5b95cb8124ef7278` |
| rear-3-4 | [e-line-pulse-rear-3-4-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-rear-3-4-master.png) | `87b7b3d96fda86a748c25ed1c79afafc1f7631dc` |
| front-view | [e-line-pulse-front-view-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-front-view-master.png) | `d8409c01147f96a36afdca0f6750de37538d3448` |
| frame-motor-battery-detail | [e-line-pulse-frame-motor-battery-detail-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-frame-motor-battery-detail-master.png) | `82ab0c3cb169ccc621d7c033989a1c289ace648b` |
| cockpit-detail | [e-line-pulse-cockpit-detail-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-cockpit-detail-master.png) | `a8260a0dad038cf88a27544ae9cb2dbc0dbbc648` |
| wheel-brake-detail | [e-line-pulse-wheel-brake-detail-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-wheel-brake-detail-master.png) | `bfbc5c3835cc30a6437fe29864c556bb0a612d7d` |
| drivetrain-detail | [e-line-pulse-drivetrain-detail-master.png](../assets/bikes/e-line/pulse/master/e-line-pulse-drivetrain-detail-master.png) | `c8534f3ac48f0df8a16de4dd8978eb735c5426bd` |

## Política de delivery Web

- Não servir os PNGs originais no primeiro load sem uma estratégia de otimização. Campanhas já dispõem de WebP verificado (preservando alpha do recorte). Importar estaticamente a partir de assets/campaigns/home/web. Não publicar a pasta source como assets públicos.
- Masters: criar um mapa tipado de imports estáticos a partir do JSON (Next Image com width/height/sizes e optimizer; imports literais para detectar dimensões, não import dinâmico de string arbitrária). Alternativa: gerar arquivos locais WebP/AVIF com sharp/scripts reprodutíveis dentro de public/media, respeitando paths, qualidade e alpha; nunca sobrescrever sources. Não é necessário versionar as 32 derivadas se o optimizer servir adequadamente. Se o deploy escolher export estático sem optimizer, gerar as derivadas antes do build e testar. A implementação decide conforme infraestrutura real.
- Hero: objetivo ~425 KB total em WebP das duas camadas originais otimizadas (arquivo stage ~75 KB + cutout ~350 KB); evitar carregar todas as outras imagens inicialmente. Priorizar elemento LCP, usar sizes realistas; demais lazy e preload apenas quando necessário; manter dimensões/ratio para evitar CLS, object-contain nas vistas completas. Campanha usar object-position seguro e overlay separado, mobile em função do foco. WebP de campanha verificado em dimensões, alpha e abertura local, não confundir otimização com novo Master.
- Sources e hashes não mudar sem aprovação. Qualquer novo asset deve ter finalidade concreta, fallback e registro; não bloquear primeira versão.
