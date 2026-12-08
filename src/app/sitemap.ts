import type { MetadataRoute } from 'next'
import { isLaunchReady, site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isLaunchReady) return []
  return ['', '/privacidade', '/termos', '/reembolso', '/suporte'].map((path) => ({ url: `${site.origin}${path || '/'}` }))
}
