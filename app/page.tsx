import type { Metadata } from "next"
import { Header } from "@/components/landing/header"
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
import { Footer } from "@/components/landing/footer"
import { WhatsAppButton } from "@/components/landing/whatsapp-button"


export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Trust />
      <Products />
      <SkiPackages />
      <LasLenas />
      <Upsell />
      <Agencies />
      <About />
      <Contact />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
