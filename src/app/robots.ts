import type { MetadataRoute } from 'next'
import { isLaunchReady, site } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', ...(isLaunchReady ? { allow: '/' } : { disallow: '/' }) },
    sitemap: isLaunchReady ? `${site.origin}/sitemap.xml` : undefined,
  }
}
