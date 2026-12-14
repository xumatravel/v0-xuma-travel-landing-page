"use client"

import { useI18n } from "@/lib/i18n"

// Cifras con respaldo (ver claude/web-xuma-estado-y-mejoras.md). Se muestran fijas, sin contador:
// así Google y quien entra ven el número real desde el primer momento.
const VIAJES: Record<string, string> = {
  es: "Viajes en la temporada 2026",
  pt: "Viagens na temporada 2026",
  en: "Trips in the 2026 season",
}
const IDIOMAS: Record<string, string> = {
  es: "Atención en tu idioma",
  pt: "Atendimento no seu idioma",
  en: "Service in your language",
}

export function Trust() {
  const { t, locale } = useI18n()

  const stats = [
    { value: "40+", label: t("trust.years") },
    { value: "20+", label: t("trust.passengers") },
    { value: "400+", label: VIAJES[locale] ?? VIAJES.es },
    { value: "ES · PT · EN", label: IDIOMAS[locale] ?? IDIOMAS.es, chico: true },
  ]

  return (
    <section id="next-section" className="py-16 md:py-20 bg-[#F8F6F3]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.value} className="text-center p-6 rounded-lg hover:bg-white/50 transition-colors duration-300">
              <span className={`font-serif font-bold text-[#0B0B0B] ${stat.chico ? "text-xl sm:text-2xl md:text-3xl lg:text-4xl whitespace-nowrap leading-[2.5rem] md:leading-[3.75rem]" : "text-4xl md:text-5xl lg:text-6xl"}`}>
                {stat.value}
              </span>
              <p className="mt-3 text-[#0B0B0B]/70 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
