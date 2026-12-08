import {
  Check, CirclePlay, Layers3, LockKeyhole, MessageCircleMore, Rocket,
  ShieldCheck, Smartphone, Sparkles, Zap,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { basic, faq, materials, pillars, strategic, strategies } from '@/lib/content'
import { site, trackingEnabled } from '@/lib/site'
import { CheckoutButton, FAQItem } from './client-controls'
import { MascotHero } from './mascot-hero'
import { Brand, Cover, Diagram, MuseMark, ProductMockup } from './visuals'

function MascotAccent() {
  return (
    <div className="mascot-accent" aria-hidden="true">
      <Image src="/muse-mascot-cover.webp" alt="" width={360} height={382} unoptimized />
    </div>
  )
}

function PillarArt({ art }: { art: (typeof pillars)[number]['art'] }) {
  return <Image src={`/pillar-${art}.webp`} alt="" width={384} height={320} unoptimized />
}

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <MascotHero />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><Sparkles aria-hidden="true" /> Guia prático + 5 bônus</p>
          <h1 id="hero-title">{site.hero.headline}<br className="hero-title-break" /> {site.hero.leadIn} <em>{site.hero.accent}</em></h1>
          <svg className="hero-underline" viewBox="0 0 245 31" fill="none" aria-hidden="true">
            <defs><linearGradient id="hero-underline-color"><stop stopColor="#b4a4fb" /><stop offset=".35" stopColor="#e9e3f9" /><stop offset="1" stopColor="#9ac3ff" /></linearGradient></defs>
            <path d="M6 25C72 1 166 1 239 14" stroke="url(#hero-underline-color)" strokeWidth="10" strokeLinecap="round" />
          </svg>
          <p className="hero-description">{site.hero.description}</p>
          <p className="hero-price"><strong>{site.priceLabel}</strong><span>Pagamento único · Acesso digital</span></p>
          <div className="hero-actions">
            <CheckoutButton placement="hero">QUERO O PACOTE</CheckoutButton>
            <a href="#demonstracao" className="button button-secondary"><CirclePlay aria-hidden="true" /> VER NA PRÁTICA</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Opportunity() {
  return (
    <section className="opportunity-band" id="metodo" aria-labelledby="method-heading">
      <div className="shell section opportunity">
        <div className="section-heading">
          <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> Oportunidade</p>
          <h2 id="method-heading">Dê ao Muse uma tarefa <em>que faça seu negócio avançar.</em></h2>
          <p>O contato esfria enquanto você pesquisa. O post de amanhã ainda está sem pauta. Com o Muse Lucrativo, você parte de um comando pronto para preparar a próxima abordagem ou montar seu calendário de conteúdo.</p>
        </div>
        <div className="comparison">
          <MascotAccent />
          <div className="compare-card">
            <h3><span className="compare-icon"><MessageCircleMore aria-hidden="true" /></span> Uso básico</h3>
            <ul>{basic.map((item) => <li key={item}><span><Check size={13} aria-hidden="true" /></span>{item}</li>)}</ul>
          </div>
          <div className="compare-card preferred">
            <h3><span className="compare-icon"><Rocket aria-hidden="true" /></span> Uso estratégico</h3>
            <ul>{strategic.map((item) => <li key={item}><span><Check size={13} aria-hidden="true" /></span>{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ThreePillars() {
  return (
    <section className="pillars-band" aria-labelledby="pillars-heading">
      <div className="section shell pillars">
        <div className="section-heading centered">
          <p className="eyebrow"><Layers3 size={17} aria-hidden="true" /> Os 3 pilares</p>
          <h2 id="pillars-heading">Crescer, vender <em>e ganhar tempo.</em></h2>
          <p>Escolha o objetivo mais urgente para seu negócio e comece por ele.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map(({ verb, art, description }) => (
            <article className={`pillar-card glass art-${art}`} key={verb}>
              <div className="pillar-visual">
                <PillarArt art={art} />
              </div>
              <div className="pillar-copy"><h3>{verb}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function StrategiesBentoGrid() {
  return (
    <section className="section shell strategies" aria-labelledby="strategies-heading">
      <div className="section-heading centered">
        <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> 8 estratégias práticas</p>
        <h2 id="strategies-heading">O que você pode <em>colocar em prática.</em></h2>
      </div>
      <div className="bento-grid">
        {strategies.map(({ title, icon: Icon, art, description }) => (
          <article className={`strategy-card glass art-${art}`} key={title} data-reveal>
            <div className="strategy-art">
              {art === 'growth' || art === 'radar' || art === 'flow' ? <PillarArt art={art} /> : <Diagram variant={art} />}
            </div>
            <div className="strategy-title">
              <span className="tile-icon"><Icon size={20} aria-hidden="true" /></span><h3>{title}</h3>
            </div>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="section-note">As aplicações dependem dos recursos e das integrações disponíveis para a sua conta.</p>
    </section>
  )
}

export function BonusShowcase() {
  return (
    <section className="section shell materials" id="materiais" aria-labelledby="materials-heading">
      <div className="section-heading centered" data-reveal>
        <p className="eyebrow">O que você recebe</p>
        <h2 id="materials-heading">Um guia e cinco bônus <em>para usar no trabalho.</em></h2>
      </div>
      <div className="material-grid">
        {materials.map((material) => (
          <article className={`material-card glass art-${material.art}`} key={material.title} data-reveal>
            <div className="material-preview"><Cover material={material} /></div>
            <div className="material-copy">
              <p className="mono">{material.label}</p>
              <h3>{material.title}</h3><p>{material.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Pricing() {
  return (
    <section className="section offer-section" id="oferta" aria-labelledby="offer-heading">
      <div className="shell offer-frame">
        <div className="offer-heading">
          <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> Pacote completo</p>
          <h2 id="offer-heading">Seu primeiro plano de ação <em>com o Muse.</em></h2>
          <p>Comece por um cliente, uma pauta ou uma tarefa. O guia e os bônus dão os comandos e os modelos para você aplicar hoje.</p>
        </div>
        <div className="pricing-card" id="comprar" tabIndex={-1}>
          <div className="price-buy">
            <p className="price-value">{site.priceLabel}</p>
            <p className="price-details">Pagamento único. Guia + 5 bônus.</p>
            <CheckoutButton placement="oferta">QUERO O PACOTE COMPLETO</CheckoutButton>
            {!site.checkout && <p className="checkout-pending" id="checkout-pendente" tabIndex={-1}>Checkout Kiwify pendente de configuração. A compra ainda está indisponível.</p>}
          </div>
          <ul className="price-items" aria-label="Materiais inclusos">
            {materials.map(({ title, art }) => <li key={title}><Check size={15} aria-hidden="true" />{art === 'core' ? 'Guia completo Muse Lucrativo' : title}</li>)}
          </ul>
          <ul className="price-trust">
            <li><LockKeyhole aria-hidden="true" /> Checkout Kiwify</li>
            <li><Smartphone aria-hidden="true" /> Produto 100% digital</li>
            <li><Zap aria-hidden="true" /> Acesso após aprovação</li>
          </ul>
          <Link href="/reembolso" className="price-guarantee"><ShieldCheck aria-hidden="true" /> 7 dias para solicitar reembolso</Link>
        </div>
        <ProductMockup />
      </div>
    </section>
  )
}

export function FAQ() {
  return (
    <section className="section shell faq-layout" id="duvidas" aria-labelledby="faq-heading">
      <div className="section-heading">
        <p className="eyebrow">Antes de começar</p>
        <h2 id="faq-heading">Dúvidas frequentes.</h2>
      </div>
      <div className="faq-list">
        {faq.map((item, index) => <FAQItem key={item.question} {...item} index={index} />)}
      </div>
    </section>
  )
}

export function FinalCTA() {
  return (
    <section className="final-section" aria-labelledby="final-heading">
      <div className="shell final-panel">
        <div className="final-aurora" aria-hidden="true" />
        <div className="final-content" data-reveal>
          <span className="final-mark"><MuseMark /></span>
          <h2 id="final-heading">Comece pela tarefa que você vem adiando.</h2>
          <p>Leve o guia e os cinco bônus por {site.priceLabel} em pagamento único.</p>
          <CheckoutButton placement="final">QUERO COMEÇAR AGORA</CheckoutButton>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer" id="rodape">
      <div className="shell">
        <div className="footer-top">
          <Brand href="/#inicio" />
          <nav aria-label="Informações legais">
            <Link href="/privacidade">Política de Privacidade</Link>
            <Link href="/termos">Termos de Uso</Link>
            <Link href="/reembolso">Política de Reembolso</Link>
            <Link href="/suporte">Contato e suporte</Link>
            {trackingEnabled && <Link href="/privacidade#preferencias">Preferências de medição</Link>}
          </nav>
        </div>
        <p className="footer-disclaimer">{site.disclaimer}</p>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Muse Lucrativo. Todos os direitos reservados.</small>
          {site.seller.name && <small>{[site.seller.name, site.seller.document, site.seller.address].filter(Boolean).join(' · ')}</small>}
        </div>
      </div>
    </footer>
  )
}
