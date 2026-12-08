function httpsUrl(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url : undefined
  } catch {
    return undefined
  }
}

const siteUrl = httpsUrl(process.env.NEXT_PUBLIC_SITE_URL)
const checkout = httpsUrl(process.env.NEXT_PUBLIC_CHECKOUT_URL)

function validated(value: string | undefined, pattern: RegExp) {
  return value && pattern.test(value) ? value : undefined
}

export const site = {
  name: 'Muse Lucrativo',
  slogan: 'Inteligência que trabalha por você.',
  title: 'Muse Lucrativo — Inteligência que trabalha por você',
  description: 'Use o guia Muse Lucrativo e 100 comandos prontos para prospectar clientes, planejar seu Instagram e organizar tarefas. Guia e 5 bônus por R$ 27,90.',
  studentLogin: 'https://dashboard.kiwify.com.br/courses',
  consumerCode: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm#art49',
  price: 27.90,
  priceLabel: 'R$ 27,90',
  origin: siteUrl?.origin,
  checkout: checkout?.href,
  support: validated(process.env.NEXT_PUBLIC_SUPPORT_EMAIL, /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/),
  seller: {
    name: process.env.NEXT_PUBLIC_SELLER_NAME?.trim(),
    document: process.env.NEXT_PUBLIC_SELLER_DOCUMENT?.trim(),
    address: process.env.NEXT_PUBLIC_SELLER_ADDRESS?.trim(),
  },
  tracking: {
    pixel: validated(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d+$/),
    ga: validated(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/),
    gtm: validated(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/),
  },
  hero: {
    headline: 'Transforme o Muse',
    leadIn: 'em seu',
    accent: 'funcionário digital',
    description: 'Use 100 comandos prontos para preparar abordagens de venda, planejar seu Instagram e tirar tarefas do papel com o agente de IA da Meta.',
  },
  disclaimer: 'Muse Lucrativo é um produto educacional independente e não possui vínculo, associação, patrocínio ou endosso oficial da Meta Platforms, Inc. Os resultados individuais podem variar. Não garantimos ganhos financeiros, crescimento de seguidores ou resultados comerciais específicos.',
}

export const isLaunchReady = Boolean(
  site.origin && site.checkout && site.support && site.seller.name && site.seller.document && site.seller.address,
)

export const trackingEnabled = Object.values(site.tracking).some(Boolean)

export const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const

export function checkoutWithAttribution(pageSearch: string) {
  if (!site.checkout) return undefined
  const checkout = new URL(site.checkout)
  const campaign = new URLSearchParams(pageSearch)
  for (const key of utmKeys) {
    const value = campaign.get(key)?.trim()
    if (value) checkout.searchParams.set(key, value.slice(0, 200))
  }
  return checkout.href
}
