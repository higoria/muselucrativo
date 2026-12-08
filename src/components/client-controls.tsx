'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { checkoutWithAttribution, site, trackingEnabled } from '@/lib/site'
import { getConsent, setConsent, subscribeToConsent, track } from '@/lib/analytics'
import { Brand } from './visuals'

const noSubscription = () => () => {}

export function CheckoutButton({ children, placement, className = '', showIcon = true }: {
  children: ReactNode
  placement: string
  className?: string
  showIcon?: boolean
}) {
  const search = useSyncExternalStore(noSubscription, () => window.location.search, () => '')
  const checkout = checkoutWithAttribution(search)

  function onClick() {
    track('cta_click', { placement })
    if (checkout) track('begin_checkout', { placement }, 'checkout')
  }

  return (
    <a className={`button button-primary ${className}`} href={checkout ?? (placement === 'oferta' ? '#checkout-pendente' : '#comprar')} onClick={onClick}>
      {children}{showIcon && <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />}
    </a>
  )
}

const menu = [
  { href: '#metodo', label: 'Como funciona' },
  { href: '#materiais', label: 'O que recebo' },
  { href: '#oferta', label: 'Oferta' },
  { href: '#duvidas', label: 'Dúvidas' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        trigger.current?.focus()
      }
    }}>
      <div className="header-inner">
        <Brand />
        <nav aria-label="Navegação principal" id="main-menu" className={open ? 'main-menu is-open' : 'main-menu'}>
          {menu.map(({ href, label }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href={site.studentLogin} className="mobile-student-link">Entrar na área do aluno</a>
        </nav>
        <div className="header-actions">
          <a href={site.studentLogin} className="button button-outline student-link" aria-label="Entrar na área do aluno da Kiwify">Entrar</a>
          <CheckoutButton placement="header" className="header-cta" showIcon={false}>Quero meu guia</CheckoutButton>
        </div>
        <button ref={trigger} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

export function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  return (
    <details name="faq-muse" className="faq-item" onToggle={(event) => {
      if (event.currentTarget.open) track('faq_open', { question: index + 1 })
    }}>
      <summary>{question}<span aria-hidden="true" /></summary>
      <div className="faq-answer"><p>{answer}</p></div>
    </details>
  )
}

export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    const offer = document.getElementById('oferta')
    const footer = document.getElementById('rodape')
    if (!hero || !offer || !footer) return
    const mobile = matchMedia('(max-width: 740px)')
    let observer: IntersectionObserver | undefined

    const observe = () => {
      observer?.disconnect()
      if (!mobile.matches) {
        setVisible(false)
        return
      }
      const clearance = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 2
      const inView = new Set<Element>()
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target)
          else inView.delete(entry.target)
        }
        const heroPassed = hero.getBoundingClientRect().bottom < clearance
        setVisible(heroPassed && !inView.has(offer) && !inView.has(footer))
      }, { rootMargin: `-${clearance}px 0px 0px` })
      for (const element of [hero, offer, footer]) observer.observe(element)
    }

    observe()
    mobile.addEventListener('change', observe)
    return () => {
      mobile.removeEventListener('change', observe)
      observer?.disconnect()
    }
  }, [])

  return visible ? <aside className="mobile-purchase" aria-label="Acesso ao Muse Lucrativo">
    <CheckoutButton placement="mobile">{site.priceLabel} — Quero acessar</CheckoutButton>
  </aside> : null
}

export function PrivacySettings() {
  const consent = useSyncExternalStore(subscribeToConsent, getConsent, () => false)
  if (!trackingEnabled) return <p>As ferramentas opcionais de medição estão desativadas neste site.</p>

  return (
    <section className="privacy-settings" id="preferencias" aria-labelledby="preferences-title">
      <h2 id="preferences-title">Preferências de medição</h2>
      <p role="status">{consent ? 'A medição opcional está autorizada neste navegador.' : 'A medição opcional está desativada neste navegador.'}</p>
      <div className="preferences-actions">
        <button type="button" className="button button-primary" onClick={() => setConsent(true)}>Permitir medição</button>
        <button type="button" className="button button-outline" onClick={() => setConsent(false)}>Desativar medição</button>
      </div>
    </section>
  )
}
