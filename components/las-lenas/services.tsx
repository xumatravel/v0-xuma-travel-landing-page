"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, MessageCircle, Star, Users, Car, Calendar, MapPin, ArrowRight, Bus } from "lucide-react"
import { WHATSAPP_CONFIG } from "@/lib/config"
import { useI18n } from "@/lib/i18n"

export function LasLenasServices() {
  const { t, tArray, locale } = useI18n()

  const handleWhatsApp = (service: string) => {
    WHATSAPP_CONFIG.open(`${t("lasLenasPage.header.whatsappMsg")} - ${service}`)
  }

  const scrollToForm = () => {
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" })
  }

  const serviceTypes = [
    {
      title: t("lasLenasPage.services.private.title"),
      icon: Car,
      popular: true,
      routes: [
        { from: "Mendoza", to: "Las Leñas", duration: "~5 horas" },
        { from: "San Rafael", to: "Las Leñas", duration: "~3 horas" },
        { from: "Malargüe", to: "Las Leñas", duration: "" },
        { from: "Aeropuerto MDZ", to: "Las Leñas", duration: "~5 horas" },
      ],
      availability: t("lasLenasPage.services.private.availability"),
      scheduleNote: t("lasLenasPage.services.private.schedule"),
      features: tArray("lasLenasPage.services.private.features"),
    },
    {
      title: t("lasLenasPage.services.shared.title"),
      icon: Users,
      popular: false,
      routes: [
        { from: "San Rafael", to: "Las Leñas", duration: "~3 horas" },
      ],
      availability: t("lasLenasPage.services.shared.availability"),
      scheduleNote: t("lasLenasPage.services.shared.schedule"),
      features: tArray("lasLenasPage.services.shared.features"),
    },
  ]

  const lang = (locale === "pt" || locale === "en" ? locale : "es") as "es" | "pt" | "en"
  const L = {
    es: { auto: "Auto", pickup: "Pick-up 4x4", van: "Toyota Hiace · 13 asientos", s15: "Sprinter · 15 asientos", s19: "Sprinter · 19 asientos", m24: "Minibús · 24 asientos", bus: "Bus · 36 asientos o más",
      lug: ["2 valijas grandes + 2 chicas, sin equipos de ski", "Equipos de ski y valijas", "Valijas y equipos · también Mercedes-Benz Vito", "Pasajeros con equipaje y equipos", "Grupos con equipaje completo", "Grupos desde Mendoza y San Rafael", "Contingentes y eventos"],
      credit: "Fotos de referencia: Wikimedia Commons (LuvsMG481, Artur32031; CC BY-SA)." },
    pt: { auto: "Carro", pickup: "Picape 4x4", van: "Toyota Hiace · 13 lugares", s15: "Sprinter · 15 lugares", s19: "Sprinter · 19 lugares", m24: "Micro-ônibus · 24 lugares", bus: "Ônibus · 36 lugares ou mais",
      lug: ["2 malas grandes + 2 pequenas, sem equipamento de esqui", "Equipamento de esqui e malas", "Malas e equipamentos · também Mercedes-Benz Vito", "Passageiros com bagagem e equipamentos", "Grupos com bagagem completa", "Grupos desde Mendoza e San Rafael", "Grupos e eventos"],
      credit: "Fotos de referência: Wikimedia Commons (LuvsMG481, Artur32031; CC BY-SA)." },
    en: { auto: "Car", pickup: "4x4 pick-up", van: "Toyota Hiace · 13 seats", s15: "Sprinter · 15 seats", s19: "Sprinter · 19 seats", m24: "Minibus · 24 seats", bus: "Coach · 36+ seats",
      lug: ["2 large + 2 small bags, no ski gear", "Ski gear and luggage", "Luggage and gear · Mercedes-Benz Vito too", "Passengers with luggage and gear", "Groups with full luggage", "Groups from Mendoza and San Rafael", "Large groups and events"],
      credit: "Reference photos: Wikimedia Commons (LuvsMG481, Artur32031; CC BY-SA)." },
  }[lang]
  const cap = (k: string) => t(k).replace(/^[^(]*\(|\)$/g, "")

  const vehicleTypes = [
    { name: L.auto, capacity: cap("lasLenasPage.form.vehicle.auto"), luggage: L.lug[0], image: "/vehiculos/corolla.jpg" },
    { name: L.pickup, capacity: cap("lasLenasPage.form.vehicle.pickup"), luggage: L.lug[1], image: "/xuma/amarok-ruta-las-lenas.jpg" },
    { name: L.van, capacity: cap("lasLenasPage.form.vehicle.van"), luggage: L.lug[2], image: "" },
    { name: L.s15, capacity: cap("lasLenasPage.form.vehicle.minibus9"), luggage: L.lug[3], image: "" },
    { name: L.s19, capacity: cap("lasLenasPage.form.vehicle.minibus14"), luggage: L.lug[4], image: "" },
    { name: L.m24, capacity: cap("lasLenasPage.form.vehicle.minibus24"), luggage: L.lug[5], image: "" },
    { name: L.bus, capacity: cap("lasLenasPage.form.vehicle.group"), luggage: L.lug[6], image: "/vehiculos/bus.jpg" },
  ]

  return (
    <section id="servicios" className="py-20 md:py-28 bg-[#F8F6F3]">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xuma-primary font-medium tracking-wider uppercase text-sm mb-3">
            {t("lasLenasPage.services.badge")}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B0B0B] mb-6 text-balance">
            {t("lasLenasPage.services.title")}
          </h2>
          <p className="text-[#0B0B0B]/70 text-lg leading-relaxed max-w-2xl mx-auto">
            {t("lasLenasPage.services.subtitle")}
          </p>
        </div>

        {/* Service Types Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          {serviceTypes.map((service, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl ${
                service.popular
                  ? "border-2 border-xuma-primary shadow-lg"
                  : "border border-[#0B0B0B]/10"
              }`}
            >
              {service.popular && (
                <div className="absolute top-0 right-0">
                  <Badge className="bg-xuma-primary text-white rounded-none rounded-bl-lg px-4 py-1">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    {t("lasLenasPage.services.mostPopular")}
                  </Badge>
                </div>
              )}
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-xuma-primary/10 rounded-xl flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-xuma-primary" />
                  </div>
                  <div>
                    <CardTitle className="font-serif text-2xl text-[#0B0B0B]">
                      {service.title}
                    </CardTitle>
                  </div>
                </div>
                
                {/* Availability & Schedule */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="bg-xuma-primary/10 text-xuma-primary">
                    <Calendar className="w-3 h-3 mr-1" />
                    {service.availability}
                  </Badge>
                  <Badge variant="secondary" className="bg-[#0B0B0B]/5 text-[#0B0B0B]/70">
                    {service.scheduleNote}
                  </Badge>
                </div>

                {/* Routes */}
                <div className="space-y-2 mb-4">
                  <p className="text-sm font-medium text-[#0B0B0B]/80">{t("lasLenasPage.services.private.routes")}</p>
                  {service.routes.map((route, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-[#0B0B0B]/70 bg-[#0B0B0B]/5 rounded-lg px-3 py-2">
                      <MapPin className="w-3 h-3 text-xuma-primary" />
                      <span>{route.from}</span>
                      <ArrowRight className="w-3 h-3" />
                      <span>{route.to}</span>
                      <span className="ml-auto text-[#0B0B0B]/50 text-xs">{route.duration}</span>
                    </div>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-xuma-primary shrink-0 mt-0.5" />
                      <span className="text-[#0B0B0B]/70 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={scrollToForm}
                    className={`w-full ${
                      service.popular
                        ? "bg-xuma-primary hover:bg-xuma-primary-dark text-white"
                        : "bg-[#0B0B0B] hover:bg-[#0B0B0B]/90 text-white"
                    }`}
                  >
                    {t("lasLenasPage.services.quote")}
                  </Button>
                  <Button
                    onClick={() => handleWhatsApp(service.title)}
                    variant="outline"
                    className="w-full border-[#0B0B0B]/20"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {t("lasLenasPage.services.checkAvailability")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Vehicle Types Section */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#0B0B0B] mb-4">
              {t("lasLenasPage.services.vehicleTypes")}
            </h3>
            <p className="text-[#0B0B0B]/70 text-base max-w-xl mx-auto">
              {t("lasLenasPage.services.vehicleTypesDesc")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vehicleTypes.map((vehicle, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden border border-[#0B0B0B]/10 hover:border-xuma-primary/50 hover:shadow-md transition-all"
              >
                <div className="relative aspect-[16/10] bg-[#0B0B0B]/5">
                  {vehicle.image ? (
                    <Image src={vehicle.image} alt={vehicle.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw" className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-xuma-deep to-xuma-primary">
                      <Bus className="w-12 h-12 text-white/80" strokeWidth={1.25} />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-[#0B0B0B] mb-1">{vehicle.name}</h4>
                  <p className="text-xs text-xuma-primary font-medium mb-1">{vehicle.capacity}</p>
                  <p className="text-xs text-[#0B0B0B]/60">{vehicle.luggage}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-[#0B0B0B]/40 text-center mt-3">{L.credit}</p>
        </div>

        {/* CTA Note */}
        <div className="text-center mt-12">
          <p className="text-[#0B0B0B]/60 text-sm mb-4">
            {t("lasLenasPage.services.customNote")}
          </p>
          <Button
            onClick={scrollToForm}
            variant="outline"
            className="border-xuma-primary text-xuma-primary hover:bg-xuma-primary hover:text-white"
          >
            {t("lasLenasPage.services.customQuote")}
          </Button>
        </div>
      </div>
    </section>
  )
}
