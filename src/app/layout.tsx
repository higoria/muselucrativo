import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import '@fontsource/pacifico/latin-400.css'
import '@fontsource-variable/jetbrains-mono'
import './globals.css'
import './hero.css'
import './sections.css'
import { isLaunchReady, site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.origin ?? 'http://localhost:3000'),
  title: { default: site.title, template: '%s | Muse Lucrativo' },
  description: site.description,
  alternates: site.origin ? { canonical: '/' } : undefined,
  robots: { index: isLaunchReady, follow: isLaunchReady },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.origin,
    siteName: site.name,
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/opengraph-image'],
  },
}

export const viewport: Viewport = { themeColor: '#f8f6fb', viewportFit: 'cover' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>
}
