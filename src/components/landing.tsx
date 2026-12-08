import { CalendarDays, Check, CirclePlay, Layers3, ShieldCheck, ShoppingBasket, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { faq, guideContents, pillars, planningTasks, routineTasks, strategies } from '@/lib/content'
import { site, trackingEnabled } from '@/lib/site'
import { CheckoutButton, FAQItem } from './client-controls'
import { MascotHero } from './mascot-hero'
import { Brand, Diagram, MuseMark, ProductMockup } from './visuals'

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
          <p className="eyebrow hero-eyebrow"><Sparkles aria-hidden="true" /> Guia digital em PDF</p>
          <h1 id="hero-title">{site.hero.headline}<br className="hero-title-break" /> <em>{site.hero.accent}</em></h1>
          <svg className="hero-underline" viewBox="0 0 245 31" fill="none" aria-hidden="true">
            <defs><linearGradient id="hero-underline-color"><stop stopColor="#b4a4fb" /><stop offset=".35" stopColor="#e9e3f9" /><stop offset="1" stopColor="#9ac3ff" /></linearGradient></defs>
            <path d="M6 25C72 1 166 1 239 14" stroke="url(#hero-underline-color)" strokeWidth="10" strokeLinecap="round" />
          </svg>
          <p className="hero-description">{site.hero.description}</p>
          <p className="hero-price"><strong>{site.priceLabel}</strong><span>Pagamento único · Guia em PDF</span></p>
          <div className="hero-actions">
            <CheckoutButton placement="hero">QUERO MEU GUIA</CheckoutButton>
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
          <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> Muse no seu dia a dia</p>
          <h2 id="method-heading">Deixe mais espaço <em>na sua rotina.</em></h2>
          <p>Tem uma semana cheia? Passe seus compromissos ao Muse e peça um plano. Está organizando uma viagem ou fazendo a lista do mercado? Diga o que você precisa e peça ao agente que reúna as opções para você decidir.</p>
        </div>
        <div className="comparison">
          <MascotAccent />
          <div className="compare-card">
            <h3><span className="compare-icon"><CalendarDays aria-hidden="true" /></span> Rotina pessoal</h3>
            <ul>{routineTasks.map((item) => <li key={item}><span><Check size={13} aria-hidden="true" /></span>{item}</li>)}</ul>
          </div>
          <div className="compare-card preferred">
            <h3><span className="compare-icon"><ShoppingBasket aria-hidden="true" /></span> Compras e planos</h3>
            <ul>{planningTasks.map((item) => <li key={item}><span><Check size={13} aria-hidden="true" /></span>{item}</li>)}</ul>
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
          <p className="eyebrow"><Layers3 size={17} aria-hidden="true" /> Aplicações práticas</p>
          <h2 id="pillars-heading">Onde o Muse pode ajudar <em>no seu dia a dia.</em></h2>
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
        <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> Exemplos de uso</p>
        <h2 id="strategies-heading">Oito pedidos para <em>experimentar com o Muse.</em></h2>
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

export function Pricing() {
  return (
    <section className="section offer-section" id="oferta" aria-labelledby="offer-heading">
      <div className="shell offer-frame">
        <div className="offer-heading" id="materiais">
          <p className="eyebrow"><Sparkles size={17} aria-hidden="true" /> O que você recebe</p>
          <h2 id="offer-heading">Um guia digital <em>em PDF.</em></h2>
          <p>O Muse Lucrativo ensina a usar o agente da Meta como assistente pessoal. Após a confirmação do pagamento, acesse o PDF para consultar no celular, tablet ou computador.</p>
        </div>
        <div className="pricing-card" id="comprar" tabIndex={-1}>
          <div className="price-buy">
            <p className="price-value">{site.priceLabel}</p>
            <p className="price-details">Pagamento único pelo guia.</p>
            <CheckoutButton placement="oferta">QUERO MEU GUIA EM PDF</CheckoutButton>
            {!site.checkout && <p className="checkout-pending" id="checkout-pendente" tabIndex={-1}>Checkout Kiwify pendente de configuração. A compra ainda está indisponível.</p>}
          </div>
          <div className="price-items">
            <h3>Dentro do guia</h3>
            <ul>{guideContents.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
          </div>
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
          <h2 id="final-heading">Comece com uma tarefa do seu dia.</h2>
          <p>Leve o guia em PDF por {site.priceLabel}. Escolha uma tarefa da sua rotina, adapte um dos exemplos e faça seu primeiro pedido ao Muse.</p>
          <CheckoutButton placement="final">QUERO MEU GUIA</CheckoutButton>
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
