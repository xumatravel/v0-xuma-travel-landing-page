"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, MessageCircle, ArrowRight } from "lucide-react"
import { useI18n, LanguageSwitcher } from "@/lib/i18n"
import { WHATSAPP_CONFIG } from "@/lib/config"
import { XumaLogo } from "@/components/site/logo"

// Encabezado único de toda la web: mismo logo, mismo menú y mismo botón "Cotizar" en las 5 páginas.
export const NAV = {
  es: { items: [["/traslados-las-lenas", "Traslados", "Las Leñas"], ["/paquetes-las-lenas", "Paquetes ski", "Las Leñas"], ["/mendoza", "Mendoza", "Todo el año"], ["/san-rafael-malargue", "Sur", "San Rafael · Malargüe"], ["/#agencies", "Agencias", ""], ["/#contact", "Contacto", ""]], quote: "Cotizar", wa: "Hola! Quiero consultar por un viaje con XUMA." },
  pt: { items: [["/traslados-las-lenas", "Transfers", "Las Leñas"], ["/paquetes-las-lenas", "Pacotes ski", "Las Leñas"], ["/mendoza", "Mendoza", "O ano todo"], ["/san-rafael-malargue", "Sul", "San Rafael · Malargüe"], ["/#agencies", "Agências", ""], ["/#contact", "Contato", ""]], quote: "Cotar", wa: "Olá! Quero consultar uma viagem com a XUMA." },
  en: { items: [["/traslados-las-lenas", "Transfers", "Las Leñas"], ["/paquetes-las-lenas", "Ski packages", "Las Leñas"], ["/mendoza", "Mendoza", "All year"], ["/san-rafael-malargue", "South", "San Rafael · Malargüe"], ["/#agencies", "Agencies", ""], ["/#contact", "Contact", ""]], quote: "Get a quote", wa: "Hi! I'd like to ask about a trip with XUMA." },
} as const

export function goToQuote() {
  const el = document.getElementById("cotizar") ?? document.getElementById("contact")
  if (el) el.scrollIntoView({ behavior: "smooth" })
  else window.location.href = "/#contact"
}

export function SiteHeader() {
  const { locale } = useI18n()
  const tr = NAV[(locale as keyof typeof NAV) in NAV ? (locale as keyof typeof NAV) : "es"]
  const pathname = usePathname() || "/"
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid ? "bg-[#0B0B0B]/95 backdrop-blur-md shadow-lg py-3" : "bg-gradient-to-b from-[#0B0B0B]/60 to-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-5 md:px-6 flex items-center justify-between gap-4">
        <Link href="/" className="text-white shrink-0" aria-label="XUMA TRAVEL, inicio" onClick={() => setOpen(false)}>
          <XumaLogo size={22} />
        </Link>

        <nav className="hidden xl:flex items-center gap-7">
          {tr.items.map(([href, label, sub]) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center leading-tight text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                <span className={active ? "border-b border-xuma-accent pb-0.5" : "pb-0.5"}>{label}</span>
                {sub && <span className="text-[10px] text-white/50 mt-0.5">{sub}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button
            onClick={goToQuote}
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-xuma-primary hover:bg-xuma-primary-dark text-white text-sm font-semibold px-4 py-2 transition-colors"
          >
            {tr.quote}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => WHATSAPP_CONFIG.open(tr.wa)}
            className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-white"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-white/10 mt-3">
          <nav className="container mx-auto px-5 py-4 flex flex-col">
            {tr.items.map(([href, label, sub]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-baseline justify-between py-3 border-b border-white/10 ${
                  pathname === href ? "text-white" : "text-white/80"
                }`}
              >
                <span className="text-base font-medium">{label}</span>
                {sub && <span className="text-xs text-white/50">{sub}</span>}
              </Link>
            ))}
            <div className="flex items-center justify-between gap-3 pt-4">
              <LanguageSwitcher />
              <button
                onClick={() => {
                  setOpen(false)
                  goToQuote()
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-xuma-primary text-white text-sm font-semibold px-4 py-2.5"
              >
                {tr.quote}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
