"use client"

import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { Snowflake, Wine, Car, Mountain, CheckCircle, ArrowRight } from "lucide-react"
import type { Temporada } from "@/lib/temporada"

// Una tarjeta por página de la web, todas con el mismo diseño.
const COPY = {
  es: {
    kicker: "Elegí tu viaje",
    title: "Cuatro formas de viajar con XUMA",
    cards: [
      { t: "Traslados a Las Leñas", s: "Transporte oficial", d: "Privados desde Mendoza, San Rafael, Malargüe y aeropuertos. Puerta a puerta, con equipo de ski.", f: ["Puerta a puerta", "Vuelo y equipaje coordinados", "Compartido San Rafael sáb. y lun."], c: "Cotizar traslado" },
      { t: "Paquetes de ski", s: "Temporada 2027", d: "Hotel, pases y traslados en un solo lugar. Skiweek, miniweek y departamentos.", f: ["Hoteles de Las Leñas", "Departamentos equipados", "Pases y traslados"], c: "Ver paquetes" },
      { t: "Mendoza", s: "Todo el año", d: "Bodegas en Valle de Uco, eventos, aeropuerto, ejecutivos y alta montaña. Vos disfrutá, nosotros manejamos.", f: ["Bodegas y Valle de Uco", "Eventos y fiestas", "Aeropuerto y ejecutivos"], c: "Ver Mendoza" },
      { t: "San Rafael y Malargüe", s: "Somos de acá", d: "Cañón del Atuel, Valle Grande, bodegas, volcanes y Caverna de las Brujas, con choferes locales.", f: ["Cañón del Atuel", "Bodegas y Laberinto de Borges", "Volcanes de Malargüe"], c: "Ver el Sur" },
    ],
  },
  pt: {
    kicker: "Escolha sua viagem",
    title: "Quatro formas de viajar com a XUMA",
    cards: [
      { t: "Transfers para Las Leñas", s: "Transporte oficial", d: "Privados desde Mendoza, San Rafael, Malargüe e aeroportos. Porta a porta, com equipamento de ski.", f: ["Porta a porta", "Voo e bagagem coordenados", "Compartilhado San Rafael sáb. e seg."], c: "Cotar transfer" },
      { t: "Pacotes de ski", s: "Temporada 2027", d: "Hotel, passes e transfers num só lugar. Skiweek, miniweek e apartamentos.", f: ["Hotéis de Las Leñas", "Apartamentos equipados", "Passes e transfers"], c: "Ver pacotes" },
      { t: "Mendoza", s: "O ano todo", d: "Vinícolas no Valle de Uco, eventos, aeroporto, executivos e alta montanha. Você aproveita, nós dirigimos.", f: ["Vinícolas e Valle de Uco", "Eventos e festas", "Aeroporto e executivos"], c: "Ver Mendoza" },
      { t: "San Rafael e Malargüe", s: "Somos daqui", d: "Cânion do Atuel, Valle Grande, vinícolas, vulcões e Caverna de las Brujas, com motoristas locais.", f: ["Cânion do Atuel", "Vinícolas e Labirinto de Borges", "Vulcões de Malargüe"], c: "Ver o Sul" },
    ],
  },
  en: {
    kicker: "Choose your trip",
    title: "Four ways to travel with XUMA",
    cards: [
      { t: "Transfers to Las Leñas", s: "Official transport", d: "Private rides from Mendoza, San Rafael, Malargüe and airports. Door to door, ski gear included.", f: ["Door to door", "Flight and luggage coordinated", "Shared from San Rafael Sat & Mon"], c: "Get a quote" },
      { t: "Ski packages", s: "2027 season", d: "Hotel, passes and transfers in one place. Skiweek, miniweek and apartments.", f: ["Las Leñas hotels", "Equipped apartments", "Passes and transfers"], c: "See packages" },
      { t: "Mendoza", s: "All year round", d: "Uco Valley wineries, events, airport, executives and high mountains. You enjoy, we drive.", f: ["Wineries and Uco Valley", "Events and parties", "Airport and executives"], c: "See Mendoza" },
      { t: "San Rafael & Malargüe", s: "We're local", d: "Atuel Canyon, Valle Grande, wineries, volcanoes and Caverna de las Brujas, with local drivers.", f: ["Atuel Canyon", "Wineries and Borges Labyrinth", "Malargüe volcanoes"], c: "See the South" },
    ],
  },
} as const

const CARDS = [
  { icon: Car, image: "/xuma/amarok-nieve-ruta.jpg", href: "/traslados-las-lenas" },
  { icon: Snowflake, image: "/ski-resort.jpg", href: "/paquetes-las-lenas" },
  { icon: Wine, image: "/mendoza/bodega-grupo.jpg", href: "/mendoza" },
  { icon: Mountain, image: "/sur/canon-atuel.jpg", href: "/san-rafael-malargue" },
]

// En verano el sur va primero; en invierno, la nieve.
const ORDEN: Record<Temporada, number[]> = { invierno: [0, 1, 2, 3], verano: [3, 2, 0, 1] }

export function Products({ temporada = "invierno" }: { temporada?: Temporada }) {
  const { locale } = useI18n()
  const tr = COPY[(locale as keyof typeof COPY) in COPY ? (locale as keyof typeof COPY) : "es"]

  return (
    <section id="products" className="py-20 md:py-28 bg-[#F8F6F3]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xuma-primary font-medium tracking-wider uppercase text-sm mb-3">{tr.kicker}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B0B0B]">{tr.title}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ORDEN[temporada].map((i) => {
            const card = CARDS[i]
            const c = tr.cards[i]
            const Icon = card.icon
            return (
              <Link
                key={card.href}
                href={card.href}
                className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group min-h-[460px] flex"
              >
                <Image src={card.image} alt={c.t} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/30 via-[#0B0B0B]/65 to-[#0B0B0B]/95" />
                <div className="relative z-10 p-7 flex flex-col w-full">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-white/10 backdrop-blur-sm border border-white/15">
                    <Icon className="w-6 h-6 text-xuma-accent" />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-xuma-accent mb-2">{c.s}</span>
                  <h3 className="font-serif text-2xl font-bold mb-3 text-white">{c.t}</h3>
                  <p className="mb-5 leading-relaxed text-white/75 text-sm">{c.d}</p>
                  <ul className="space-y-2 mb-6 flex-grow">
                    {c.f.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-white/85">
                        <CheckCircle className="w-4 h-4 flex-shrink-0 text-xuma-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center justify-center w-full rounded-lg bg-white/10 backdrop-blur-sm border border-white/25 text-white font-medium py-3 text-sm transition-colors group-hover:bg-white group-hover:text-[#0B0B0B]">
                    {c.c}
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
