import type { Metadata } from 'next'
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PaquetesHero } from "@/components/paquetes/hero"
import { PaquetesPackageTypes } from "@/components/paquetes/package-types"
import { PaquetesHotels } from "@/components/paquetes/hotels"
import { PaquetesApartments } from "@/components/paquetes/apartments"
import { PaquetesCharter } from "@/components/paquetes/charter"
import { PaquetesQuoteForm } from "@/components/paquetes/quote-form"
import { PaquetesFAQ } from "@/components/paquetes/faq"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"

export const metadata: Metadata = {
  title: 'Paquetes Ski & Hotelería en Las Leñas | XUMA TRAVEL',
  description: 'Paquetes de ski completos en Las Leñas. Hoteles, departamentos, pases de ski y transfers coordinados. Skiweek, Miniweek y Extraweek. Cotizá tu paquete ahora.',
  keywords: 'paquetes ski Las Leñas, hotel Las Leñas, skiweek Las Leñas, miniweek Las Leñas, ski argentina, snowboard Las Leñas, nieve argentina, pases ski Las Leñas',
  alternates: { canonical: '/paquetes-las-lenas' },
  openGraph: {
    title: 'Paquetes Ski & Hotelería en Las Leñas | XUMA TRAVEL',
    description: 'Coordinamos tu viaje completo a Las Leñas: hotel, pases de ski, transfers y experiencias de nieve.',
    type: 'website',
    locale: 'es_AR',
    alternateLocale: ['pt_BR', 'en_US'],
    images: ['/xuma/cerro-luz-las-lenas.jpg'],
  },
}

export default function PaquetesLasLenasPage() {
  return (
    <main className="min-h-screen scroll-smooth">
      <SiteHeader />
      <PaquetesHero />
      <PaquetesPackageTypes />
      <PaquetesHotels />
      <PaquetesApartments />
      <PaquetesCharter />
      <PaquetesQuoteForm />
      <PaquetesFAQ />
      <SiteFooter />
      <WhatsAppButton />
    </main>
  )
}
