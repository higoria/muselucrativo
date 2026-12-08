import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const dynamic = 'force-static'
export const alt = 'Muse Lucrativo, guia digital para usar o Muse como assistente pessoal'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', padding: 74, alignItems: 'center', color: '#0d103c', background: 'radial-gradient(ellipse at 78% 54%, #d7ccff, #f7effb 56%, #fbf9fd 92%)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 670 }}>
          <div style={{ display: 'flex', color: '#5424d7', fontSize: 25, letterSpacing: 4 }}>GUIA DIGITAL EM PDF</div>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -7, marginTop: 21 }}>{site.name}</div>
          <div style={{ display: 'flex', color: '#0a38ed', fontSize: 40, marginTop: 14 }}>{site.slogan}</div>
          <div style={{ display: 'flex', fontSize: 24, color: '#343653', marginTop: 46 }}>ROTINA · COMPRAS · VIAGENS</div>
        </div>
        <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
          <circle cx="170" cy="170" r="162" fill="#e8dcff" stroke="#baa6ef" strokeOpacity=".65" />
          <ellipse cx="170" cy="170" rx="158" ry="87" transform="rotate(-26 170 170)" stroke="#fff" strokeWidth="3" />
          <path d="M80 218c20-50 33-87 60-104 18-11-7 52-24 84 27-43 61-80 78-83 20-4-13 53-30 82 27-40 53-62 69-66 16-4-10 36-22 66-9 21 16 12 34-9" stroke="#0a38ed" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  )
}
