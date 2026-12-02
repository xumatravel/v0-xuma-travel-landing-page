"use client"

import Link from "next/link"
import { MessageCircle, Mail, MapPin, Instagram } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { WHATSAPP_CONFIG, COMPANY_CONFIG } from "@/lib/config"
import { XumaLogo } from "@/components/site/logo"
import { NAV } from "@/components/site/site-header"

const COPY = {
  es: { tagline: "Traslados y viajes en Mendoza. Transporte oficial de Las Leñas. Empresa familiar con más de 40 años en la ruta.", pages: "Viajes", company: "Empresa", contact: "Contacto", rights: "Todos los derechos reservados.", base: "San Rafael, Mendoza, Argentina" },
  pt: { tagline: "Transfers e viagens em Mendoza. Transporte oficial de Las Leñas. Empresa familiar com mais de 40 anos na estrada.", pages: "Viagens", company: "Empresa", contact: "Contato", rights: "Todos os direitos reservados.", base: "San Rafael, Mendoza, Argentina" },
  en: { tagline: "Transfers and trips in Mendoza. Official transport of Las Leñas. Family business, 40+ years on the road.", pages: "Trips", company: "Company", contact: "Contact", rights: "All rights reserved.", base: "San Rafael, Mendoza, Argentina" },
} as const

export function SiteFooter() {
  const { locale } = useI18n()
  const key = (locale as keyof typeof COPY) in COPY ? (locale as keyof typeof COPY) : "es"
  const tr = COPY[key]
  const nav = NAV[key]

  return (
    <footer className="bg-[#0B0B0B] border-t border-white/10 pb-20 md:pb-0">
      <div className="container mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block text-white mb-5" aria-label="XUMA TRAVEL">
              <XumaLogo size={24} />
            </Link>
            <p className="text-white/60 leading-relaxed max-w-md mb-6 text-sm">{tr.tagline}</p>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-xuma-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href={WHATSAPP_CONFIG.buildUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-xuma-primary transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-white mb-4">{tr.pages}</h3>
            <ul className="space-y-3">
              {nav.items.map(([href, label, sub]) => (
                <li key={href}>
                  <Link href={href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {label}
                    {sub && <span className="text-white/35"> · {sub}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-white mb-4">{tr.contact}</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={WHATSAPP_CONFIG.buildUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4 text-xuma-accent" />
                  {COMPANY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-xuma-accent" />
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-xuma-accent" />
                {tr.base}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} XUMA TRAVEL. {tr.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
