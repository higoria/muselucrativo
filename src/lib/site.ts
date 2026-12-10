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
const checkout = httpsUrl(process.env.NEXT_PUBLIC_CHECKOUT_URL ?? 'https://pay.cakto.com.br/3aqurc8_1433974')
const price = 19.90
const priceLabel = `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`

function validated(value: string | undefined, pattern: RegExp) {
  return value && pattern.test(value) ? value : undefined
}

export const site = {
  name: 'Muse Lucrativo',
  slogan: 'Seu assistente pessoal de IA.',
  title: 'Muse Lucrativo — Guia do assistente pessoal de IA',
  description: `Guia digital em PDF para aprender a usar o Muse como assistente pessoal. Organize sua rotina, compare compras e planeje viagens. Pagamento único de ${priceLabel}.`,
  studentLogin: 'https://aluno.cakto.com.br/auth/login',
  consumerCode: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm#art49',
  price,
  priceLabel,
  origin: siteUrl?.origin,
  checkout: checkout?.href,
  support: validated(process.env.NEXT_PUBLIC_SUPPORT_EMAIL, /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/),
  seller: {
    name: process.env.NEXT_PUBLIC_SELLER_NAME?.trim(),
    document: process.env.NEXT_PUBLIC_SELLER_DOCUMENT?.trim(),
    address: process.env.NEXT_PUBLIC_SELLER_ADDRESS?.trim(),
  },
  tracking: {
    pixel: validated(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '1173904258906101', /^\d+$/),
    ga: validated(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/),
    gtm: validated(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/),
  },
  hero: {
    headline: 'Use o Muse como',
    accent: 'seu assistente pessoal.',
    description: 'Aprenda a organizar sua semana, comparar compras e planejar viagens com a IA da Meta. O guia digital em PDF traz um passo a passo e exemplos de comandos para usar no dia a dia.',
  },
  disclaimer: 'Muse Lucrativo é um produto educacional independente e não possui vínculo, associação, patrocínio ou endosso oficial da Meta Platforms, Inc.',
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
