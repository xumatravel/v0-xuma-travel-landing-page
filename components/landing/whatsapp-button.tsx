"use client"

import { MessageCircle } from "lucide-react"
import { usePathname } from "next/navigation"
import { WHATSAPP_CONFIG } from "@/lib/config"
import { useI18n } from "@/lib/i18n"

// Mensaje inicial según la página desde la que escribe el cliente
const MENSAJES: Record<string, Record<string, string>> = {
  "/traslados-las-lenas": {
    es: "Hola! Quiero cotizar un traslado a Las Leñas.",
    pt: "Olá! Quero cotar um transfer para Las Leñas.",
    en: "Hi! I'd like a quote for a transfer to Las Leñas.",
  },
  "/paquetes-las-lenas": {
    es: "Hola! Quiero consultar por un paquete de ski en Las Leñas.",
    pt: "Olá! Quero consultar um pacote de ski em Las Leñas.",
    en: "Hi! I'd like to ask about a ski package in Las Leñas.",
  },
  "/mendoza": {
    es: "Hola! Quiero consultar por un traslado en Mendoza.",
    pt: "Olá! Quero consultar um transfer em Mendoza.",
    en: "Hi! I'd like to ask about a ride in Mendoza.",
  },
  "/san-rafael-malargue": {
    es: "Hola! Quiero consultar por excursiones o traslados en San Rafael y Malargüe.",
    pt: "Olá! Quero consultar passeios ou transfers em San Rafael e Malargüe.",
    en: "Hi! I'd like to ask about tours or rides in San Rafael and Malargüe.",
  },
  "/": {
    es: "Hola! Quiero consultar por un viaje con XUMA.",
    pt: "Olá! Quero consultar uma viagem com a XUMA.",
    en: "Hi! I'd like to ask about a trip with XUMA.",
  },
}

const ETIQUETA: Record<string, string> = { es: "Cotizar por WhatsApp", pt: "Cotar pelo WhatsApp", en: "Get a quote on WhatsApp" }

export function WhatsAppButton() {
  const pathname = usePathname() || "/"
  const { locale } = useI18n()
  const handleClick = () => {
    const m = MENSAJES[pathname] ?? MENSAJES["/"]
    WHATSAPP_CONFIG.open(m[locale] ?? m.es)
  }

  return (
    <>
      {/* Mobile: Full width sticky button at bottom */}
      <button
        onClick={handleClick}
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 px-6 flex items-center justify-center gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] font-semibold text-lg"
        aria-label={ETIQUETA[locale] ?? ETIQUETA.es}
      >
        <MessageCircle className="w-6 h-6" />
        {ETIQUETA[locale] ?? ETIQUETA.es}
      </button>

      {/* Desktop: Floating button */}
      <button
        onClick={handleClick}
        className="hidden md:flex group fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] shadow-lg hover:shadow-xl items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />

        <span className="absolute right-full mr-3 px-3 py-2 bg-[#0B0B0B] text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          {locale === "en" ? "Chat with us" : locale === "pt" ? "Fale conosco" : "Escribinos"}
        </span>

        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />
      </button>
    </>
  )
}
