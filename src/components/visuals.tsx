import { materials } from '@/lib/content'
import { site } from '@/lib/site'

export function MuseMark({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 35c4-9 7-18 13-22 4-3-2 11-5 19 6-10 12-18 16-19 4-1-3 11-6 19 6-9 10-14 14-15 4-1-3 8-5 15-1 5 4 3 8-2" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Brand({ href = '#inicio' }: { href?: string }) {
  return (
    <a href={href} className="brand" aria-label="Muse Lucrativo, início">
      <span className="brand-script">Muse</span>{' '}<span>Lucrativo</span>
    </a>
  )
}

const graphics = {
  growth: <><path d="M4 66h168M4 45h168M4 24h168M30 10v66m40-66v66m40-66v66m40-66v66" className="art-grid" /><path d="m5 69 29-15 22 4 24-21 24 8 25-27 18 4 24-17v72H5Z" className="art-fill" /><path d="m5 69 29-15 22 4 24-21 24 8 25-27 18 4 24-17" className="art-line" /><circle cx="130" cy="18" r="3" className="art-dot" /></>,
  radar: <><circle cx="88" cy="40" r="36" /><circle cx="88" cy="40" r="25" /><circle cx="88" cy="40" r="12" /><path d="M30 40h116M88 1v78" className="art-grid" /><path d="M88 40V4a36 36 0 0 1 32 19Z" className="art-fill" /><circle cx="104" cy="26" r="3" className="art-dot" /><circle cx="69" cy="52" r="2" className="art-dot" /></>,
  flow: <><path d="M45 40h26m34 0h13V18h15m-15 22v22h15" className="art-line" /><rect x="11" y="27" width="34" height="26" rx="5" /><rect x="71" y="27" width="34" height="26" rx="5" className="art-fill" /><rect x="133" y="9" width="32" height="18" rx="4" /><rect x="133" y="53" width="32" height="18" rx="4" /><path d="m84 40 3 3 6-6" className="art-line" /><circle cx="28" cy="40" r="2" className="art-dot" /></>,
  signal: <><path d="M7 19h162M7 40h162M7 61h162" className="art-grid" /><path d="M7 40h21l10-13 9 29 12-42 13 54 11-37 10 20 11-17 7 6h58" className="art-line" /><circle cx="59" cy="14" r="3" className="art-dot" /></>,
  tiles: <><rect x="39" y="12" width="46" height="26" rx="4" /><rect x="90" y="12" width="46" height="26" rx="4" className="art-fill" /><rect x="39" y="43" width="46" height="26" rx="4" /><rect x="90" y="43" width="46" height="26" rx="4" /><path d="M107 25h12m-6-6v12M53 56h16m33 0h16" className="art-line" /></>,
  bars: <><path d="M18 70h140M18 50h140M18 30h140M18 10h140" className="art-grid" /><rect x="28" y="48" width="17" height="22" rx="2" className="art-fill" /><rect x="54" y="37" width="17" height="33" rx="2" className="art-fill" /><rect x="80" y="43" width="17" height="27" rx="2" className="art-fill" /><rect x="106" y="23" width="17" height="47" rx="2" className="art-fill" /><rect x="132" y="12" width="17" height="58" rx="2" className="art-fill" /></>,
  chat: <><path d="M29 13h88v23H47l-9 8v-8h-9Z" /><path d="M62 44h84v22h-9v8l-9-8H62Z" className="art-fill" /><path d="M41 24h52m-19 31h55" className="art-line" /></>,
  layers: <><path d="m88 7 50 22-50 22-50-22Z" className="art-fill" /><path d="m38 41 50 22 50-22M38 53l50 22 50-22" /><path d="m88 19 21 10-21 10-21-10Z" className="art-line" /></>,
  core: null,
}

export type Artwork = keyof typeof graphics

export function Diagram({ variant }: { variant: Artwork }) {
  if (variant === 'core') return <span className="cover-core" aria-hidden="true" />
  return (
    <svg className={`diagram diagram-${variant}`} viewBox="0 0 176 80" fill="none" aria-hidden="true">
      {graphics[variant]}
    </svg>
  )
}

export function Cover({ material }: { material: (typeof materials)[number] }) {
  const isGuide = material.art === 'core'
  return (
    <div className={`cover cover-${material.art}`} aria-hidden="true">
      <Diagram variant={material.art} />
      {isGuide ? <>
        <strong className="cover-wordmark"><span>Muse</span> Lucrativo</strong>
        <small>{site.slogan}</small>
      </> : <>
        <span className="cover-brand">{material.label}</span>
        <strong>{material.cover}</strong>
      </>}
    </div>
  )
}

export function ProductMockup() {
  return (
    <figure className="product-mockup" aria-hidden="true">
      <div className="mock-orbit" />
      {materials.map((material) => (
        <div className={`mock-book mock-book-${material.art}`} key={material.title}>
          <Cover material={material} />
        </div>
      ))}
    </figure>
  )
}
