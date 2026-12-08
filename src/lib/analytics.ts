import { site } from './site'

type AnalyticsEvent = 'page_view' | 'view_item' | 'offer_view' | 'cta_click' | 'begin_checkout' | 'scroll_depth' | 'faq_open'
type EventData = Record<string, string | number>
type Queue = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[][]; push?: Queue; loaded?: boolean; version?: string }

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: Queue
    _fbq?: Queue
  }
}

export const consentKey = 'muse-optional-tracking'
const consentEvent = 'muse:consent'
const visited = new Set<string>()
let initialized = false

export function getConsent() {
  try {
    return localStorage.getItem(consentKey) === 'accepted'
  } catch {
    return false
  }
}

export function setConsent(accepted: boolean) {
  try {
    if (getConsent() === accepted && localStorage.getItem(consentKey)) return
    localStorage.setItem(consentKey, accepted ? 'accepted' : 'declined')
  } catch {
    return
  }
  if (!accepted && initialized) {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
    window.fbq?.('consent', 'revoke')
    window.location.reload()
    return
  }
  window.dispatchEvent(new Event(consentEvent))
}

export function subscribeToConsent(callback: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== consentKey && event.key !== null) return
    if (!getConsent() && initialized) window.location.reload()
    callback()
  }
  window.addEventListener(consentEvent, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(consentEvent, callback)
    window.removeEventListener('storage', onStorage)
  }
}

function loadScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.append(script)
}

export function initializeTracking() {
  if (initialized || !getConsent()) return
  const { gtm, ga, pixel } = site.tracking
  if (!gtm && !ga && !pixel) return
  initialized = true
  if (gtm) {
    window.dataLayer = [{ 'gtm.start': Date.now(), event: 'gtm.js' }]
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${gtm}`)
  } else {
    if (ga) {
      window.dataLayer = []
      window.gtag = function () {
        // The Google tag processes this queue entry as an Arguments object.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', ga, { send_page_view: false, page_location: location.origin + location.pathname, page_referrer: '' })
      loadScript(`https://www.googletagmanager.com/gtag/js?id=${ga}`)
    }
    if (pixel) {
      const pixelQueue: Queue = (...args) => {
        if (pixelQueue.callMethod) pixelQueue.callMethod(...args)
        else pixelQueue.queue?.push(args)
      }
      Object.assign(pixelQueue, { queue: [], loaded: true, version: '2.0', push: pixelQueue })
      window.fbq = window._fbq = pixelQueue
      pixelQueue('init', pixel)
      loadScript('https://connect.facebook.net/en_US/fbevents.js')
    }
  }
}

const metaEvents: Partial<Record<AnalyticsEvent, string>> = {
  page_view: 'PageView',
  view_item: 'ViewContent',
  begin_checkout: 'InitiateCheckout',
}

export function track(event: AnalyticsEvent, data: EventData = {}, once?: string) {
  if (!getConsent()) return
  initializeTracking()
  if (!initialized || (once && visited.has(once))) return
  if (once) visited.add(once)
  const commerce = event === 'view_item' || event === 'begin_checkout'
  const ecommerce = {
    currency: 'BRL', value: site.price,
    items: [{ item_id: 'muse-lucrativo', item_name: site.name, price: site.price, quantity: 1 }],
  }
  if (site.tracking.gtm) {
    if (commerce) window.dataLayer?.push({ ecommerce: null })
    window.dataLayer?.push({ event: `muse_${event}`, ...data, ...(commerce && { ecommerce }) })
    return
  }
  window.gtag?.('event', event, commerce ? { ...data, ...ecommerce } : data)
  const metaEvent = metaEvents[event]
  if (metaEvent) {
    window.fbq?.('track', metaEvent, commerce ? { content_ids: ['muse-lucrativo'], content_name: site.name, content_type: 'product', currency: 'BRL', value: site.price } : data)
  } else {
    window.fbq?.('trackCustom', event, data)
  }
}
