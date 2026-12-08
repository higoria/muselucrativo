import Image from 'next/image'
import { BookOpen, CalendarDays, Plane, ShoppingBasket } from 'lucide-react'

const cards = [
  { label: 'Compras', icon: ShoppingBasket, className: 'shopping' },
  { label: 'Viagens', icon: Plane, className: 'travel' },
  { label: 'Rotina', icon: CalendarDays, className: 'routine' },
  { label: 'Estudos', icon: BookOpen, className: 'study' },
]

export function MascotHero() {
  return (
    <figure className="mascot-stage" data-orbit aria-label="Mascote do Muse Lucrativo acenando entre cartões de compras, viagens, rotina e estudos">
      <div className="mascot-halo" aria-hidden="true" />
      <div className="mascot-shadow" aria-hidden="true" />
      <div className="mascot-scene" aria-hidden="true">
        <svg className="mascot-orbit mascot-orbit-back" viewBox="0 0 900 805" fill="none">
          <ellipse cx="460" cy="392" rx="356" ry="137" transform="rotate(-17 460 392)" />
        </svg>
        <div className="mascot-image">
          <Image src="/muse-mascot.webp" alt="" fill preload sizes="(max-width: 740px) 75vw, (max-width: 1020px) 52vw, 42vw" />
        </div>
        <svg className="mascot-orbit mascot-orbit-front" viewBox="0 0 900 805" fill="none">
          <defs>
            <linearGradient id="front-orbit" x1="116" y1="555" x2="794" y2="363" gradientUnits="userSpaceOnUse">
              <stop stopColor="#d7c8ff" stopOpacity=".3" />
              <stop offset=".45" stopColor="#fff" />
              <stop offset="1" stopColor="#f2ffff" />
            </linearGradient>
          </defs>
          <path d="M816 392a356 137 0 0 1-712 0" transform="rotate(-17 460 392)" stroke="url(#front-orbit)" strokeLinecap="round" />
        </svg>
      </div>
      <ul className="mascot-cards" aria-hidden="true">
        {cards.map(({ label, icon: Icon, className }) => (
          <li className={`mascot-card mascot-card-${className}`} key={label}>
            <span className="mascot-card-icon"><Icon aria-hidden="true" /></span>
            <span className="mascot-card-content">
              <strong>{label}</strong>
              <i /><i /><i />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
