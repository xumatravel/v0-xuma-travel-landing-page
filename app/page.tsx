import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Hero } from "@/components/landing/hero"
import { Trust } from "@/components/landing/trust"
import { Products } from "@/components/landing/products"
import { SkiPackages } from "@/components/landing/ski-packages"
import { LasLenas } from "@/components/landing/las-lenas"
import { Upsell } from "@/components/landing/upsell"
import { Agencies } from "@/components/landing/agencies"
import { About } from "@/components/landing/about"
import { Contact } from "@/components/landing/contact"
import { FAQ } from "@/components/landing/faq"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"
import { temporadaActual } from "@/lib/temporada"


// La portada cambia sola con la temporada (lib/temporada.ts). Se regenera cada hora.
export const revalidate = 3600

const META = {
  verano: {
    title: "XUMA TRAVEL | Excursiones y traslados en San Rafael, Malargüe y Mendoza",
    description:
      "Excursiones al Cañón del Atuel, Valle Grande y los volcanes de Malargüe, bodegas y traslados privados en Mendoza. Transporte oficial de Las Leñas, empresa familiar desde 1986. Te respondemos en el día.",
  },
  invierno: {
    title: "XUMA TRAVEL | Traslados a Las Leñas y viajes en Mendoza",
    description:
      "Transporte oficial de Las Leñas desde hace más de 20 años y empresa familiar de San Rafael desde 1986. Traslados privados y compartidos, paquetes de ski, bodegas y aeropuerto en Mendoza.",
  },
}

export function generateMetadata(): Metadata {
  const m = META[temporadaActual()]
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: "/" },
    openGraph: { title: m.title, description: m.description, url: "https://www.xuma.com.ar", siteName: "XUMA TRAVEL", locale: "es_AR", type: "website", images: [{ url: "/og-xuma.jpg", width: 1200, height: 630 }] },
  }
}

export default function Home() {
  const temporada = temporadaActual()
  const verano = temporada === "verano"
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <Hero temporada={temporada} />
      <Trust />
      <Products temporada={temporada} />
      {!verano && <SkiPackages temporada={temporada} />}
      {!verano && <LasLenas />}
      <Upsell />
      <Agencies />
      {verano && <SkiPackages temporada={temporada} />}
      {verano && <LasLenas />}
      <About />
      <Contact />
      <FAQ />
      <SiteFooter />
      <WhatsAppButton />
    </main>
  )
}
