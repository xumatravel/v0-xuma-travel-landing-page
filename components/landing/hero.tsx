"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowRight, Shield, Award, Car, Snowflake, Wine, Mountain, PartyPopper } from "lucide-react"
import type { Temporada } from "@/lib/temporada"
import { useI18n } from "@/lib/i18n"
import { WHATSAPP_CONFIG } from "@/lib/config"

// Portada de verano (1/12 al 31/3, ver lib/temporada.ts): excursiones en el sur y Mendoza.
const VERANO = {
  es: {
    l1: "Excursiones y traslados",
    l2: "en San Rafael, Malargüe y Mendoza",
    sub: "Te llevamos a conocer el sur mendocino: Cañón del Atuel, Volcán Malacara, bodegas y más. Transporte oficial de Las Leñas.",
    cta: "Ver excursiones de verano",
    mendoza: "Traslados en Mendoza",
    wa: "Hablar por WhatsApp",
    pills: ["Excursiones", "Traslados privados", "Eventos", "Operador Oficial Las Leñas"],
    alt: "Paisaje del sur de Mendoza",
  },
  pt: {
    l1: "Passeios e transfers",
    l2: "em San Rafael, Malargüe e Mendoza",
    sub: "Levamos você para conhecer o sul de Mendoza: Cânion do Atuel, Vulcão Malacara, vinícolas e muito mais. Transporte oficial de Las Leñas.",
    cta: "Ver passeios de verão",
    mendoza: "Transfers em Mendoza",
    wa: "Falar no WhatsApp",
    pills: ["Passeios", "Transfers privados", "Eventos", "Operador Oficial Las Leñas"],
    alt: "Paisagem do sul de Mendoza",
  },
  en: {
    l1: "Excursions and transfers",
    l2: "in San Rafael, Malargüe and Mendoza",
    sub: "We take you to discover southern Mendoza: Atuel Canyon, Malacara Volcano, wineries and more. Official transport of Las Leñas.",
    cta: "See summer excursions",
    mendoza: "Transfers in Mendoza",
    wa: "Chat on WhatsApp",
    pills: ["Excursions", "Private transfers", "Events", "Official Las Leñas Operator"],
    alt: "Southern Mendoza landscape",
  },
} as const

export function Hero({ temporada = "invierno" }: { temporada?: Temporada }) {
  const { t, locale } = useI18n()
  if (temporada === "verano") return <HeroVerano />
  const PILLS: Record<string, string[]> = {
    es: ["Especialistas en Ski", "Transfers Premium", "Experiencias en Mendoza", "Operador Oficial Las Leñas"],
    pt: ["Especialistas em Ski", "Transfers Premium", "Experiências em Mendoza", "Operador Oficial Las Leñas"],
    en: ["Ski Specialists", "Premium Transfers", "Mendoza Experiences", "Official Las Leñas Operator"],
  }
  const pills = PILLS[locale] ?? PILLS.es

  const handleWhatsApp = () => {
    WHATSAPP_CONFIG.open()
  }

  const handleScrollToNext = () => {
    const nextSection = document.getElementById("next-section")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="relative min-h-[95vh] flex items-end justify-center overflow-hidden pb-20">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 scale-110 animate-slow-zoom">
          <Image
            src="/hero-mountains.jpg"
            alt="Andes Mountains - Las Leñas"
            fill
            className="object-cover"
            priority
            loading="eager"
          />
        </div>
        {/* Cinematic gradient overlay - more subtle bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/30 to-[#0B0B0B]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/50 via-transparent to-[#0B0B0B]/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-xuma-accent/20 border border-xuma-accent/40 rounded-full px-4 py-2 mb-6">
            <Award className="w-4 h-4 text-xuma-accent" />
            <span className="text-xuma-accent text-sm font-medium">
              {t("hero.trust2")}
            </span>
          </div>

          {/* Headline - Shorter and more impactful */}
          <h1 className="font-serif text-[2.5rem] md:text-[3.25rem] lg:text-[4rem] font-bold text-white leading-tight mb-4">
            <span className="block">{t("hero.title.line1")}</span>
            <span className="block text-xuma-accent">{t("hero.title.line2")}</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-lg lg:text-xl text-white/80 max-w-4xl mx-auto mb-8 leading-relaxed whitespace-normal lg:whitespace-nowrap">
            {t("hero.subheadline")}
          </p>

          {/* Premium Horizontal Pill Bar */}
          <div className="hidden sm:block w-full max-w-4xl mx-auto mb-8">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-2 lg:gap-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 md:px-8 py-3">
              {/* Item 1 */}
              <div className="flex items-center gap-2 px-3 md:px-5 py-1">
                <Snowflake className="w-4 h-4 text-xuma-accent flex-shrink-0" />
                <span className="text-white/90 text-xs md:text-sm font-medium whitespace-nowrap">{pills[0]}</span>
              </div>
              
              {/* Separator */}
              <div className="hidden lg:block w-px h-4 bg-white/20" />
              
              {/* Item 2 */}
              <div className="flex items-center gap-2 px-3 md:px-5 py-1">
                <Car className="w-4 h-4 text-xuma-accent flex-shrink-0" />
                <span className="text-white/90 text-xs md:text-sm font-medium whitespace-nowrap">{pills[1]}</span>
              </div>
              
              {/* Separator */}
              <div className="hidden lg:block w-px h-4 bg-white/20" />
              
              {/* Item 3 */}
              <div className="flex items-center gap-2 px-3 md:px-5 py-1">
                <Award className="w-4 h-4 text-xuma-accent flex-shrink-0" />
                <span className="text-white/90 text-xs md:text-sm font-medium whitespace-nowrap">{pills[2]}</span>
              </div>
              
              {/* Separator */}
              <div className="hidden lg:block w-px h-4 bg-white/20" />
              
              {/* Item 4 */}
              <div className="flex items-center gap-2 px-3 md:px-5 py-1">
                <Shield className="w-4 h-4 text-xuma-accent flex-shrink-0" />
                <span className="text-white/90 text-xs md:text-sm font-medium whitespace-nowrap">{pills[3]}</span>
              </div>
            </div>
          </div>

          {/* CTAs: una acción principal y los destinos con el mismo estilo */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link href="/traslados-las-lenas" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-xuma-primary hover:bg-xuma-primary-dark hover:shadow-lg text-white font-semibold px-8 py-6 text-base transition-all duration-300 group rounded-lg"
              >
                {t("hero.cta.transfer")}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button
              onClick={handleWhatsApp}
              size="lg"
              className="w-full sm:w-auto bg-transparent text-white hover:bg-white/10 border border-white/40 px-8 py-6 text-base transition-colors rounded-lg"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              {t("hero.cta.secondary")}
            </Button>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 max-w-2xl mx-auto">
            <Link href="/paquetes-las-lenas" className="block">
              <Button size="lg" className="w-full sm:w-full bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#0B0B0B] border border-white/25 font-medium px-5 py-5 text-sm md:text-base transition-colors rounded-lg">
                <Snowflake className="w-4 h-4 mr-2 text-xuma-accent" />
                {t("hero.cta.skiPackage")}
              </Button>
            </Link>
            <Link href="/mendoza" className="block">
              <Button size="lg" className="w-full sm:w-full bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#0B0B0B] border border-white/25 font-medium px-5 py-5 text-sm md:text-base transition-colors rounded-lg">
                <Wine className="w-4 h-4 mr-2 text-xuma-accent" />
                {t("hero.cta.mendoza")}
              </Button>
            </Link>
            <Link href="/san-rafael-malargue" className="block">
              <Button size="lg" className="w-full sm:w-full bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#0B0B0B] border border-white/25 font-medium px-5 py-5 text-sm md:text-base transition-colors rounded-lg">
                <Mountain className="w-4 h-4 mr-2 text-xuma-accent" />
                {t("hero.cta.sur")}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator - Interactive */}
      <button
        type="button"
        onClick={handleScrollToNext}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-full transition-all duration-300 hover:scale-110 hover:animate-none pointer-events-auto"
        aria-label="Scroll to next section"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2 transition-all duration-300 group-hover:border-white/60 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse transition-all duration-300 group-hover:bg-white/80 group-hover:animate-none group-hover:translate-y-1" />
        </div>
      </button>
    </section>
  )
}

// Fotos de verano, las dos propias: /mendoza/hero-volcan.jpg (compu, volcán al atardecer, Guille 2024, DSC_0838)
// y /sur/canon-colores.jpg (celular, Cañón del Atuel). Para mejorar: una toma horizontal del Cañón del Atuel o
// Valle Grande en alta (las del disco MAIKEL de esa carpeta son videos).
function HeroVerano() {
  const { t, locale } = useI18n()
  const v = VERANO[(locale as keyof typeof VERANO) in VERANO ? (locale as keyof typeof VERANO) : "es"]
  const iconos = [Mountain, Car, PartyPopper, Shield]
  const vidrio = "w-full sm:w-auto bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#0B0B0B] border border-white/25 font-medium px-6 py-6 text-base transition-colors rounded-lg"

  return (
    <section className="relative min-h-[95vh] flex items-end justify-center overflow-hidden pb-20">
      <div className="absolute inset-0">
        <div className="absolute inset-0 scale-110 animate-slow-zoom">
          <Image src="/mendoza/hero-volcan.jpg" alt={v.alt} fill className="object-cover hidden md:block" priority loading="eager" sizes="100vw" />
          <Image src="/sur/canon-colores.jpg" alt={v.alt} fill className="object-cover md:hidden" priority loading="eager" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/35 to-[#0B0B0B]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/50 via-transparent to-[#0B0B0B]/50" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-xuma-accent/20 border border-xuma-accent/40 rounded-full px-4 py-2 mb-6">
            <Award className="w-4 h-4 text-xuma-accent" />
            <span className="text-xuma-accent text-sm font-medium">{t("hero.trust2")}</span>
          </div>

          <h1 className="font-serif text-[2.25rem] md:text-[3.25rem] lg:text-[4rem] font-bold text-white leading-tight mb-4 text-balance">
            <span className="block">{v.l1}</span>
            <span className="block text-xuma-accent">{v.l2}</span>
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-white/85 max-w-3xl mx-auto mb-8 leading-relaxed">{v.sub}</p>

          <div className="hidden sm:block w-full max-w-3xl mx-auto mb-8">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-2 lg:gap-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 md:px-8 py-3">
              {v.pills.map((p, i) => {
                const Icono = iconos[i]
                return (
                  <div key={p} className="flex items-center">
                    {i > 0 && <div className="hidden lg:block w-px h-4 bg-white/20" />}
                    <div className="flex items-center gap-2 px-3 md:px-5 py-1">
                      <Icono className="w-4 h-4 text-xuma-accent flex-shrink-0" />
                      <span className="text-white/90 text-xs md:text-sm font-medium whitespace-nowrap">{p}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <Link href="/san-rafael-malargue" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-xuma-primary hover:bg-xuma-primary-dark hover:shadow-lg text-white font-semibold px-10 py-6 text-base transition-all duration-300 group rounded-lg">
                {v.cta}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link href="/mendoza" className="w-full sm:w-auto">
                <Button size="lg" className={vidrio}>
                  <Wine className="w-4 h-4 mr-2 text-xuma-accent" />
                  {v.mendoza}
                </Button>
              </Link>
              <Button size="lg" onClick={() => WHATSAPP_CONFIG.open()} className={vidrio}>
                <MessageCircle className="w-4 h-4 mr-2 text-[#25D366]" />
                {v.wa}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
