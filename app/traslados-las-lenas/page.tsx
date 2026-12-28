import type { Metadata } from 'next'
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { LasLenasHero } from "@/components/las-lenas/hero"
import { LasLenasTrust } from "@/components/las-lenas/trust"
import { LasLenasRouteInfo } from "@/components/las-lenas/route-info"
import { LasLenasServices } from "@/components/las-lenas/services"
import { LasLenasQuoteForm } from "@/components/las-lenas/quote-form"
import { LasLenasWhyUs } from "@/components/las-lenas/why-us"
import { LasLenasFAQ } from "@/components/las-lenas/faq"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"

export const metadata: Metadata = {
  title: 'Traslados a Las Leñas | XUMA TRAVEL - Desde Mendoza, San Rafael y Malargüe',
  description: 'Traslados privados y compartidos a Las Leñas desde Mendoza, San Rafael y Malargüe. Vehículos equipados para montaña, conductores expertos y servicio puerta a puerta. Reservá tu transfer ahora.',
  keywords: 'traslados Las Leñas, transfers Las Leñas, transporte Las Leñas, shuttle Las Leñas Mendoza, traslado ski Las Leñas, transfers privados montaña, San Rafael Las Leñas',
  alternates: { canonical: '/traslados-las-lenas' },
  openGraph: {
    title: 'Traslados a Las Leñas | XUMA TRAVEL',
    description: 'Viajá seguro y cómodo al mejor centro de ski de Sudamérica. Traslados privados y compartidos desde Mendoza, San Rafael y Malargüe.',
    type: 'website',
    locale: 'es_AR',
    alternateLocale: ['pt_BR', 'en_US'],
    images: ['/xuma/amarok-ruta-las-lenas.jpg'],
  },
}

export default function LasLenasPage() {
  return (
    <main className="min-h-screen scroll-smooth">
      <SiteHeader />
      <LasLenasHero />
      <LasLenasTrust />
      <LasLenasServices />
      <LasLenasRouteInfo />
      <LasLenasWhyUs />
      <LasLenasQuoteForm />
      <LasLenasFAQ />
      <SiteFooter />
      <WhatsAppButton />
    </main>
  )
}
