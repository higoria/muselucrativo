import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PrivacySettings } from '@/components/client-controls'
import { Footer } from '@/components/landing'
import { site } from '@/lib/site'

const pages = {
  privacidade: 'Política de Privacidade',
  termos: 'Termos de Uso',
  reembolso: 'Política de Reembolso',
  suporte: 'Contato e suporte',
} as const

type LegalSlug = keyof typeof pages
type PageProps = { params: Promise<{ legal: string }> }

function isLegalSlug(slug: string): slug is LegalSlug {
  return Object.hasOwn(pages, slug)
}

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(pages).map((legal) => ({ legal }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { legal } = await params
  if (!isLegalSlug(legal)) notFound()
  return { title: pages[legal], alternates: site.origin ? { canonical: `/${legal}` } : undefined }
}

function Contact() {
  return site.support
    ? <p>Envie sua mensagem para <a href={`mailto:${site.support}`}>{site.support}</a>.</p>
    : <p>O canal oficial de suporte está pendente de configuração.</p>
}

function Privacy() {
  return <>
    <section><h2>Compra e atendimento</h2>
      <p>A compra é processada pela Kiwify. Os dados necessários para pagamento e entrega são informados no checkout. Se você entrar em contato com o suporte, os dados da mensagem serão usados para atender à solicitação.</p>
    </section>
    <section><h2>Medição e atribuição</h2>
      <p>O site pode repassar ao checkout parâmetros UTM presentes no link da campanha. Ao autorizar a medição opcional, ferramentas configuradas do Google ou da Meta podem usar cookies e registrar visitas, visualizações da oferta, cliques e interações para medir campanhas e o uso da página.</p>
      <p>A preferência é armazenada neste navegador. Você pode alterá-la abaixo. O checkout funciona com as configurações de privacidade da plataforma de pagamento.</p>
    </section>
    <PrivacySettings />
    <section><h2>Solicitações sobre seus dados</h2><Contact /></section>
  </>
}

function Terms() {
  return <>
    <section><h2>O que é oferecido</h2><p>O Muse Lucrativo é um guia digital em PDF acompanhado de cinco materiais complementares. O pagamento é único, no valor de {site.priceLabel}. O acesso será liberado pela Kiwify depois da confirmação do pagamento.</p></section>
    <section><h2>Independência e disponibilidade do Muse</h2><p>{site.disclaimer} A Meta define a disponibilidade, os recursos do Muse e as condições de uso do agente.</p></section>
    <section><h2>Cancelamento e suporte</h2><p>Consulte a <Link href="/reembolso">Política de Reembolso</Link> para conhecer o prazo e o procedimento aplicável.</p><Contact /></section>
  </>
}

function Refund() {
  return <>
    <section><h2>Direito de arrependimento</h2><p>Em compras online, o art. 49 do Código de Defesa do Consumidor prevê 7 dias para desistir do contrato, contados da assinatura ou do recebimento do produto ou serviço, conforme o caso.</p></section>
    <section><h2>Como solicitar o reembolso</h2><p>Consulte as instruções informadas no checkout e na confirmação da compra. Você também pode consultar o <a href={site.consumerCode}>art. 49 do Código de Defesa do Consumidor</a>.</p><Contact /></section>
  </>
}

const content = { privacidade: Privacy, termos: Terms, reembolso: Refund, suporte: Contact }

export default async function LegalPage({ params }: PageProps) {
  const { legal } = await params
  if (!isLegalSlug(legal)) notFound()
  const Content = content[legal]

  return <>
    <main className="shell legal-main">
      <Link className="text-link" href="/"><ArrowLeft size={17} /> Voltar à página inicial</Link>
      <h1>{pages[legal]}</h1>
      <Content />
    </main>
    <Footer />
  </>
}
