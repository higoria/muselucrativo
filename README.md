# Muse Lucrativo

Landing page de vendas em PT-BR para o guia digital Muse Lucrativo. Next.js App Router, React, TypeScript, Tailwind CSS, ícones Lucide e animações CSS. A identidade visual usa Manrope, Inter e Pacifico, com um mascote 3D recriado a partir da referência do hero, cartões translúcidos e mockups em CSS.

## Executar localmente

Requer Node.js 22 ou superior.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Abra http://localhost:3000. A demonstração usa cenários ilustrativos e funciona sem chamar o Muse.

O botão **Entrar** abre a área do aluno da Cakto. O comprador usa o e-mail informado no checkout para consultar as instruções de acesso. [Como acessar um produto comprado na Cakto](https://ajuda.cakto.com.br/pt-br/articles/49-como-acessar-o-produto-que-comprei)

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

## Publicar

Conecte o repositório a um host com suporte a Next.js e configure as variáveis de ambiente em produção antes do build. As variáveis `NEXT_PUBLIC_*` são incorporadas ao código entregue ao navegador. Use somente dados públicos. Um novo build é necessário ao alterar seus valores.

| Variável | Valor esperado |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL HTTPS do domínio público, usada em canonical, Open Graph, robots e sitemap |
| `NEXT_PUBLIC_CHECKOUT_URL` | URL HTTPS da oferta de R$ 19,90. O padrão é `https://pay.cakto.com.br/3aqurc8_1433974` |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | E-mail oficial de atendimento |
| `NEXT_PUBLIC_SELLER_NAME` | Nome do responsável comercial |
| `NEXT_PUBLIC_SELLER_DOCUMENT` | Identificação comercial pública aplicável |
| `NEXT_PUBLIC_SELLER_ADDRESS` | Endereço comercial público aplicável |
| `NEXT_PUBLIC_META_PIXEL_ID` | ID do Pixel da Meta. O padrão é `1173904258906101`. Use um valor vazio para desativar o Pixel direto |
| `NEXT_PUBLIC_GA4_ID` | ID opcional da propriedade GA4, no formato G-… |
| `NEXT_PUBLIC_GTM_ID` | ID opcional do contêiner GTM, no formato GTM-… |

Sem checkout, os CTAs exibem a pendência na oferta. A página pede que os mecanismos de busca não indexem a prévia enquanto faltarem endereço, identificação comercial, domínio, suporte ou checkout. Revise as páginas de privacidade, termos e reembolso com os procedimentos efetivamente adotados pelo responsável comercial e teste o checkout após preencher a configuração.

## Cakto

1. Vincule o guia em PDF à entrega do produto na Cakto e configure o contato de atendimento. Se o link da oferta mudar, defina o novo endereço em `NEXT_PUBLIC_CHECKOUT_URL` antes do build.
2. A página encaminha `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` e `utm_term` da visita no momento da compra. Os demais parâmetros já existentes no checkout são preservados. [Parâmetros aceitos pela Cakto](https://ajuda.cakto.com.br/pt-br/articles/54-como-usar-utm-e-src-no-link-do-checkout)

## Medição e conversões

A medição opcional começa após o visitante permitir em **Política de Privacidade → Preferências de medição**. Os scripts de terceiros ficam desativados por padrão. Retirar o consentimento interrompe a medição na landing page e recarrega a página para descarregar scripts ativos.

Use contêiner GTM **ou** configuração direta de GA4 e Pixel. Com `NEXT_PUBLIC_GTM_ID`, o GTM recebe os eventos no `dataLayer` e os IDs diretos ficam inativos. No contêiner, mapeie os eventos da tabela para os destinos desejados. Em GA4 e GTM, desative cliques externos, profundidade e visualizações automáticas que duplicariam os eventos manuais. Evite capturar dados de campanhas com informações pessoais nos parâmetros.

| Evento no GTM | Evento GA4 | Meta |
| --- | --- | --- |
| `muse_page_view` | `page_view` | `PageView` |
| `muse_view_item` | `view_item` | `ViewContent` |
| `muse_cta_click` | `cta_click` | Evento personalizado |
| `muse_begin_checkout` | `begin_checkout` | `InitiateCheckout` |
| `muse_scroll_depth` | `scroll_depth` | Evento personalizado |
| `muse_offer_view` | `offer_view` | Evento personalizado |
| `muse_faq_open` | `faq_open` | Evento personalizado |

A landing mede a intenção de iniciar o checkout quando o link estiver configurado. Se a Cakto já enviar `InitiateCheckout` ao mesmo Pixel, use apenas um deles na configuração de produção. Vincule `Purchase` à confirmação de pagamento da Cakto ou de uma integração autorizada. Em uma integração própria, valide o estado do pedido no servidor e use o ID do pedido na deduplicação. [Pixel da Meta na Cakto](https://ajuda.cakto.com.br/pt-br/articles/56-como-configurar-o-pixel-do-facebook-na-cakto)

A oferta e a identificação comercial ficam em `src/lib/site.ts`. Os tópicos do guia, o FAQ e os exemplos de comandos ficam em `src/lib/content.ts`. A capa e a prévia são ilustrativas.

O contexto do lançamento usa o [anúncio da Meta de 3 de dezembro de 2026](https://about.fb.com/br/news/2026/12/muse-chega-ao-brasil-conectado-as-marcas-que-fazem-parte-do-dia-a-dia-dos-brasileiros/). O prazo legal é descrito com base no [art. 49 do Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm#art49).
