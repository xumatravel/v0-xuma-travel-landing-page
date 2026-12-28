"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { MessageCircle, CalendarIcon, Users, Car, MapPin, ArrowRight, Check, Clock, Shield } from "lucide-react"
import { format } from "date-fns"
import { es, ptBR, enUS } from "date-fns/locale"
import { WHATSAPP_CONFIG } from "@/lib/config"
import { trackLead } from "@/lib/track"
import { useI18n, type Locale } from "@/lib/i18n"
import { ComoNosConociste } from "@/components/como-nos-conociste"
import { TrampaRobot, datosAntirobot } from "@/components/trampa-robot"

type ServiceType = "privado" | "compartido"
type VehicleType = "auto" | "pickup" | "van" | "minibus9" | "minibus14" | "minibus24" | "grupo"
type Origin = "mendoza" | "san-rafael" | "malargue" | "las-lenas" | "otro"
type Destination = "las-lenas" | "otro"
type Accommodation = "PISCIS" | "VIRGO" | "ARIES" | "ESCORPIO" | "ACUARIO" | "OTRO" | "N/D" | ""

interface FormData {
  serviceType: ServiceType
  vehicleType: VehicleType
  passengers: string
  origin: Origin
  originManual: string
  destination: Destination
  destinationManual: string
  accommodation: Accommodation
  accommodationManual: string
  departureDate: Date | undefined
  returnDate: Date | undefined
  roundTrip: boolean
  fullName: string
  email: string
  whatsapp: string
  observations: string
}

const getDateLocale = (locale: Locale) => {
  switch (locale) {
    case "pt": return ptBR
    case "en": return enUS
    default: return es
  }
}

export function LasLenasQuoteForm() {
  const { t, locale } = useI18n()
  const dateLocale = getDateLocale(locale)

  const [formData, setFormData] = useState<FormData>({
    serviceType: "privado",
    vehicleType: "auto",
    passengers: "2",
    origin: "mendoza",
    originManual: "",
    destination: "las-lenas",
    destinationManual: "",
    accommodation: "",
    accommodationManual: "",
    departureDate: undefined,
    returnDate: undefined,
    roundTrip: false,
    fullName: "",
    email: "",
    whatsapp: "",
    observations: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [conocio, setConocio] = useState("")
  // Datos extra para cotizar (19/11/2026): horario/vuelo de llegada y equipaje de ski
  const [horario, setHorario] = useState("")
  const [equipo, setEquipo] = useState("0")
  const XL = {
    es: { horario: "Horario o vuelo de llegada", horarioPh: "Ej: vuelo AR 1234 llega 14:30 / salimos 8:00", equipo: "Equipaje", equipoOpts: ["Normal", "Con equipo de ski / snowboard", "Mucho equipaje"] },
    pt: { horario: "Horário ou voo de chegada", horarioPh: "Ex: voo G3 1234 chega 14:30 / saímos 8:00", equipo: "Bagagem", equipoOpts: ["Normal", "Com equipamento de ski / snowboard", "Muita bagagem"] },
    en: { horario: "Arrival time or flight", horarioPh: "E.g. flight AA 1234 lands 14:30 / leaving 8:00", equipo: "Luggage", equipoOpts: ["Regular", "With ski / snowboard gear", "Lots of luggage"] },
  }[(["es", "pt", "en"].includes(locale) ? locale : "es") as "es" | "pt" | "en"]

  const vehicleLabels: Record<VehicleType, string> = {
    auto: t("lasLenasPage.form.vehicle.auto"),
    pickup: t("lasLenasPage.form.vehicle.pickup"),
    van: t("lasLenasPage.form.vehicle.van"),
    minibus9: t("lasLenasPage.form.vehicle.minibus9"),
    minibus14: t("lasLenasPage.form.vehicle.minibus14"),
    minibus24: t("lasLenasPage.form.vehicle.minibus24"),
    grupo: t("lasLenasPage.form.vehicle.group")
  }

  const originLabels: Record<Origin, string> = {
    mendoza: "Mendoza",
    "san-rafael": "San Rafael",
    malargue: "Malargüe",
    "las-lenas": "Las Leñas",
    "otro": t("lasLenasPage.form.otherOrigin")
  }

  const updateForm = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData(prev => {
      const newData = { ...prev, [key]: value }
      
      // If switching to compartido, force San Rafael origin
      if (key === "serviceType" && value === "compartido") {
        newData.origin = "san-rafael"
      }
      
      return newData
    })
  }

  const buildWhatsAppMessage = (): string => {
    const serviceLabel = formData.serviceType === "privado" 
      ? t("lasLenasPage.form.private") 
      : t("lasLenasPage.form.shared")
    const vehicleLabel = vehicleLabels[formData.vehicleType]
    const originLabel = formData.origin === "otro" ? formData.originManual : originLabels[formData.origin]
    const destinationLabel = formData.destination === "las-lenas" ? "Las Leñas" : formData.destinationManual
    const accommodationLabel = formData.destination === "las-lenas" && formData.accommodation
      ? (formData.accommodation === "OTRO" ? formData.accommodationManual : formData.accommodation)
      : ""
    const departureDateLabel = formData.departureDate 
      ? format(formData.departureDate, "dd/MM/yyyy", { locale: dateLocale })
      : t("lasLenasPage.whatsapp.notSpecified")
    const returnDateLabel = formData.roundTrip && formData.returnDate
      ? format(formData.returnDate, "dd/MM/yyyy", { locale: dateLocale })
      : t("lasLenasPage.whatsapp.notApplicable")

    let message = `${t("lasLenasPage.whatsapp.greeting")}

• ${t("lasLenasPage.whatsapp.serviceType")}: ${serviceLabel}
• ${t("lasLenasPage.whatsapp.vehicle")}: ${vehicleLabel}
• ${t("lasLenasPage.whatsapp.passengersCount")}: ${formData.passengers}
• ${t("lasLenasPage.whatsapp.origin")}: ${originLabel}
• ${t("lasLenasPage.whatsapp.destination")}: ${destinationLabel}${accommodationLabel ? `\n• ${t("lasLenasPage.whatsapp.accommodation")}: ${accommodationLabel}` : ""}
• ${t("lasLenasPage.whatsapp.departureDate")}: ${departureDateLabel}
• ${t("lasLenasPage.whatsapp.returnDate")}: ${returnDateLabel}

${t("lasLenasPage.whatsapp.myName")}: ${formData.fullName}
Email: ${formData.email}
WhatsApp: ${formData.whatsapp}`

    if (horario.trim()) message += `\n${XL.horario}: ${horario}`
    if (equipo !== "0") message += `\n${XL.equipo}: ${XL.equipoOpts[+equipo]}`

    if (formData.observations.trim()) {
      message += `\n\n${t("lasLenasPage.whatsapp.observations")}: ${formData.observations}`
    }

    message += `\n\n${t("ll.quote.msg.language")}`

    return message
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const message = buildWhatsAppMessage()
    WHATSAPP_CONFIG.open(message)

    // Registro en XUMA OS + mail a info@ (en segundo plano, no bloquea WhatsApp)
    const origen = formData.origin === "otro" ? formData.originManual : originLabels[formData.origin]
    const destino = formData.destination === "las-lenas" ? "Las Leñas" : formData.destinationManual
    trackLead("traslados")
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...datosAntirobot(),
        formulario: "traslados",
        comoNosConocio: conocio,
        language: locale,
        name: formData.fullName,
        email: formData.email,
        phone: formData.whatsapp,
        arrivalDate: formData.departureDate ? format(formData.departureDate, "yyyy-MM-dd") : "",
        departureDate: formData.roundTrip && formData.returnDate ? format(formData.returnDate, "yyyy-MM-dd") : null,
        passengers: formData.passengers,
        interest: "transfer",
        interestLabel: `Traslado ${formData.serviceType} ${vehicleLabels[formData.vehicleType]}: ${origen} → ${destino}${formData.roundTrip ? " (ida y vuelta)" : ""}`,
        message,
      }),
    }).catch(() => {})

    // Reset submitting state after a short delay
    setTimeout(() => setIsSubmitting(false), 1000)
  }

  const isFormValid = 
    formData.fullName.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.whatsapp.trim() !== "" &&
    formData.departureDate !== undefined &&
    formData.passengers !== "" &&
    (formData.origin !== "otro" || formData.originManual.trim() !== "") &&
    (formData.destination === "las-lenas" || formData.destinationManual.trim() !== "") &&
    (!formData.roundTrip || formData.returnDate !== undefined)

  return (
    <section id="cotizar" className="py-20 md:py-28 bg-[#F8F6F3]">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <p className="text-xuma-primary font-medium tracking-wider uppercase text-sm mb-3">
              {t("lasLenasPage.form.badge")}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B0B0B] mb-4 text-balance">
              {t("lasLenasPage.form.title")}
            </h2>
            <p className="text-[#0B0B0B]/70 text-lg leading-relaxed max-w-xl mx-auto">
              {t("lasLenasPage.form.subtitle")}
            </p>
          </div>

          {/* Form Card */}
          <Card className="border-0 shadow-xl bg-white overflow-hidden">
            <CardContent className="p-0">
              <form onSubmit={handleSubmit}>
            <TrampaRobot />
                {/* Section 1: Service Type */}
                <div className="p-6 md:p-8 border-b border-[#0B0B0B]/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-xuma-primary text-white flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <h3 className="font-semibold text-[#0B0B0B] text-lg">{t("lasLenasPage.form.step1")}</h3>
                  </div>
                  
                  <RadioGroup
                    value={formData.serviceType}
                    onValueChange={(value: ServiceType) => updateForm("serviceType", value)}
                    className="grid md:grid-cols-2 gap-4"
                  >
                    <Label
                      htmlFor="privado"
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.serviceType === "privado"
                          ? "border-xuma-primary bg-xuma-primary/5"
                          : "border-[#0B0B0B]/10 hover:border-xuma-primary/50"
                      }`}
                    >
                      <RadioGroupItem value="privado" id="privado" className="mt-1" />
                      <div className="flex-1">
                        <span className="font-semibold text-[#0B0B0B] block">{t("lasLenasPage.form.private")}</span>
                        <span className="text-[#0B0B0B]/60 text-sm">
                          {t("lasLenasPage.form.privateDesc")}
                        </span>
                      </div>
                    </Label>
                    
                    <Label
                      htmlFor="compartido"
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.serviceType === "compartido"
                          ? "border-xuma-primary bg-xuma-primary/5"
                          : "border-[#0B0B0B]/10 hover:border-xuma-primary/50"
                      }`}
                    >
                      <RadioGroupItem value="compartido" id="compartido" className="mt-1" />
                      <div className="flex-1">
                        <span className="font-semibold text-[#0B0B0B] block">{t("lasLenasPage.form.shared")}</span>
                        <span className="text-[#0B0B0B]/60 text-sm">
                          {t("lasLenasPage.form.sharedDesc")}
                        </span>
                      </div>
                    </Label>
                  </RadioGroup>
                </div>

                {/* Section 2: Vehicle & Passengers */}
                <div className="p-6 md:p-8 border-b border-[#0B0B0B]/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-xuma-primary text-white flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <h3 className="font-semibold text-[#0B0B0B] text-lg">{t("lasLenasPage.form.step2")}</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="vehicle" className="text-[#0B0B0B]/80 flex items-center gap-2">
                        <Car className="w-4 h-4" />
                        {t("lasLenasPage.form.vehicleType")}
                      </Label>
                      <Select
                        value={formData.vehicleType}
                        onValueChange={(value: VehicleType) => updateForm("vehicleType", value)}
                      >
                        <SelectTrigger id="vehicle" className="h-12 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="auto">{t("lasLenasPage.form.vehicle.auto")}</SelectItem>
                          <SelectItem value="pickup">{t("lasLenasPage.form.vehicle.pickup")}</SelectItem>
                          <SelectItem value="van">{t("lasLenasPage.form.vehicle.van")}</SelectItem>
                          <SelectItem value="minibus9">{t("lasLenasPage.form.vehicle.minibus9")}</SelectItem>
                          <SelectItem value="minibus14">{t("lasLenasPage.form.vehicle.minibus14")}</SelectItem>
                          <SelectItem value="minibus24">{t("lasLenasPage.form.vehicle.minibus24")}</SelectItem>
                          <SelectItem value="grupo">{t("lasLenasPage.form.vehicle.group")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="passengers" className="text-[#0B0B0B]/80 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {t("lasLenasPage.form.passengers")}
                      </Label>
                      <Select
                        value={formData.passengers}
                        onValueChange={(value) => updateForm("passengers", value)}
                      >
                        <SelectTrigger id="passengers" className="h-12 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(num => (
                            <SelectItem key={num} value={String(num)}>
                              {num} {num === 1 ? t("lasLenasPage.form.passenger") : t("lasLenasPage.form.passengersPlural")}
                            </SelectItem>
                          ))}
                          <SelectItem value="15+">15+ {t("lasLenasPage.form.passengersPlural")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Route */}
                <div className="p-6 md:p-8 border-b border-[#0B0B0B]/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-xuma-primary text-white flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <h3 className="font-semibold text-[#0B0B0B] text-lg">{t("lasLenasPage.form.step3")}</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="origin" className="text-[#0B0B0B]/80 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {t("lasLenasPage.form.origin")}
                      </Label>
                      <Select
                        value={formData.origin}
                        onValueChange={(value: Origin) => updateForm("origin", value)}
                        disabled={formData.serviceType === "compartido"}
                      >
                        <SelectTrigger id="origin" className="h-12 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mendoza">Mendoza</SelectItem>
                          <SelectItem value="san-rafael">San Rafael</SelectItem>
                          <SelectItem value="malargue">Malargüe</SelectItem>
                          <SelectItem value="las-lenas">Las Leñas</SelectItem>
                          <SelectItem value="otro">{t("lasLenasPage.form.otherOrigin")}</SelectItem>
                        </SelectContent>
                      </Select>
                      {formData.origin === "otro" && (
                        <Input
                          placeholder={t("lasLenasPage.form.specifyOrigin")}
                          value={formData.originManual}
                          onChange={(e) => updateForm("originManual", e.target.value)}
                          className="h-12 mt-2"
                        />
                      )}
                      {formData.serviceType === "compartido" && (
                        <p className="text-xs text-xuma-accent">
                          {t("lasLenasPage.form.sharedNote")}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="destination" className="text-[#0B0B0B]/80 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {t("lasLenasPage.form.destination")}
                      </Label>
                      <Select
                        value={formData.destination}
                        onValueChange={(value: Destination) => {
                          updateForm("destination", value)
                          // Reset accommodation when destination changes
                          if (value !== "las-lenas") {
                            updateForm("accommodation", "")
                            updateForm("accommodationManual", "")
                          }
                        }}
                      >
                        <SelectTrigger id="destination" className="h-12 bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="las-lenas">Las Leñas</SelectItem>
                          <SelectItem value="otro">{t("lasLenasPage.form.otherDestination")}</SelectItem>
                        </SelectContent>
                      </Select>
                      {formData.destination === "otro" && (
                        <Input
                          placeholder={t("lasLenasPage.form.specifyDestination")}
                          value={formData.destinationManual}
                          onChange={(e) => updateForm("destinationManual", e.target.value)}
                          className="h-12 mt-2"
                        />
                      )}
                      
                      {/* Accommodation field - only shown when destination is Las Leñas */}
                      {formData.destination === "las-lenas" && (
                        <div className="space-y-2 mt-3">
                          <Label htmlFor="accommodation" className="text-[#0B0B0B]/80 text-sm">
                            {t("lasLenasPage.form.accommodation")}
                          </Label>
                          <Select
                            value={formData.accommodation}
                            onValueChange={(value: Accommodation) => {
                              updateForm("accommodation", value)
                              if (value !== "OTRO") {
                                updateForm("accommodationManual", "")
                              }
                            }}
                          >
                            <SelectTrigger id="accommodation" className="h-12 bg-white">
                              <SelectValue placeholder={t("lasLenasPage.form.selectAccommodation")} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="PISCIS">PISCIS</SelectItem>
                              <SelectItem value="VIRGO">VIRGO</SelectItem>
                              <SelectItem value="ARIES">ARIES</SelectItem>
                              <SelectItem value="ESCORPIO">ESCORPIO</SelectItem>
                              <SelectItem value="ACUARIO">ACUARIO</SelectItem>
                              <SelectItem value="OTRO">{t("lasLenasPage.form.otherAccommodation")}</SelectItem>
                              <SelectItem value="N/D">N/D</SelectItem>
                            </SelectContent>
                          </Select>
                          {formData.accommodation === "OTRO" && (
                            <Input
                              placeholder={t("lasLenasPage.form.specifyAccommodation")}
                              value={formData.accommodationManual}
                              onChange={(e) => updateForm("accommodationManual", e.target.value)}
                              className="h-12 mt-2"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 4: Dates */}
                <div className="p-6 md:p-8 border-b border-[#0B0B0B]/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-xuma-primary text-white flex items-center justify-center text-sm font-bold">
                      4
                    </div>
                    <h3 className="font-semibold text-[#0B0B0B] text-lg">{t("lasLenasPage.form.step4")}</h3>
                  </div>
                  
                  {/* Round trip toggle */}
                  <div className="flex items-center justify-between mb-6 p-4 rounded-xl bg-[#0B0B0B]/5">
                    <div className="flex items-center gap-3">
                      <ArrowRight className="w-5 h-5 text-xuma-primary" />
                      <div>
                        <span className="font-medium text-[#0B0B0B]">{t("lasLenasPage.form.roundTrip")}</span>
                        <p className="text-sm text-[#0B0B0B]/60">{t("lasLenasPage.form.roundTripDesc")}</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.roundTrip}
                      onCheckedChange={(checked) => updateForm("roundTrip", checked)}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[#0B0B0B]/80 flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4" />
                        {t("lasLenasPage.form.departureDate")} *
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={`w-full h-12 justify-start text-left font-normal ${
                              !formData.departureDate && "text-muted-foreground"
                            }`}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.departureDate
                              ? format(formData.departureDate, "PPP", { locale: dateLocale })
                              : t("lasLenasPage.form.selectDate")}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={formData.departureDate}
                            onSelect={(date) => updateForm("departureDate", date)}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    {formData.roundTrip && (
                      <div className="space-y-2">
                        <Label className="text-[#0B0B0B]/80 flex items-center gap-2">
                          <CalendarIcon className="w-4 h-4" />
                          {t("lasLenasPage.form.returnDate")} *
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={`w-full h-12 justify-start text-left font-normal ${
                                !formData.returnDate && "text-muted-foreground"
                              }`}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {formData.returnDate
                                ? format(formData.returnDate, "PPP", { locale: dateLocale })
                                : t("lasLenasPage.form.selectDate")}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={formData.returnDate}
                              onSelect={(date) => updateForm("returnDate", date)}
                              disabled={(date) => 
                                date < new Date() || 
                                (formData.departureDate && date < formData.departureDate)
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    )}
                  </div>
                </div>

                {/* Section 5: Contact Info */}
                <div className="p-6 md:p-8 border-b border-[#0B0B0B]/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-xuma-primary text-white flex items-center justify-center text-sm font-bold">
                      5
                    </div>
                    <h3 className="font-semibold text-[#0B0B0B] text-lg">{t("lasLenasPage.form.step5")}</h3>
                  </div>
                  
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-[#0B0B0B]/80">
                        {t("lasLenasPage.form.fullName")} *
                      </Label>
                      <Input
                        id="fullName"
                        placeholder={t("lasLenasPage.form.fullNamePlaceholder")}
                        value={formData.fullName}
                        onChange={(e) => updateForm("fullName", e.target.value)}
                        className="h-12"
                        required
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-[#0B0B0B]/80">
                          {t("lasLenasPage.form.email")} *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder={t("lasLenasPage.form.emailPlaceholder")}
                          value={formData.email}
                          onChange={(e) => updateForm("email", e.target.value)}
                          className="h-12"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="whatsapp" className="text-[#0B0B0B]/80">
                          {t("lasLenasPage.form.whatsapp")} *
                        </Label>
                        <Input
                          id="whatsapp"
                          type="tel"
                          placeholder={t("lasLenasPage.form.whatsappPlaceholder")}
                          value={formData.whatsapp}
                          onChange={(e) => updateForm("whatsapp", e.target.value)}
                          className="h-12"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 6: Observations */}
                <div className="p-6 md:p-8 border-b border-[#0B0B0B]/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-xuma-primary text-white flex items-center justify-center text-sm font-bold">
                      6
                    </div>
                    <h3 className="font-semibold text-[#0B0B0B] text-lg">{t("lasLenasPage.form.step6")}</h3>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label htmlFor="horario" className="text-[#0B0B0B]/80">{XL.horario}</Label>
                      <input
                        id="horario"
                        placeholder={XL.horarioPh}
                        value={horario}
                        onChange={(e) => setHorario(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-xuma-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="equipo" className="text-[#0B0B0B]/80">{XL.equipo}</Label>
                      <select
                        id="equipo"
                        value={equipo}
                        onChange={(e) => setEquipo(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-xuma-primary"
                      >
                        {XL.equipoOpts.map((o, i) => <option key={o} value={i}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mb-4">
                    <ComoNosConociste value={conocio} onChange={setConocio} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="observations" className="text-[#0B0B0B]/80">
                      {t("lasLenasPage.form.observationsLabel")}
                    </Label>
                    <textarea
                      id="observations"
                      placeholder={t("lasLenasPage.form.observationsPlaceholder")}
                      value={formData.observations}
                      onChange={(e) => updateForm("observations", e.target.value)}
                      className="w-full min-h-[100px] px-4 py-3 rounded-lg border border-input bg-background text-sm resize-y focus:outline-none focus:ring-2 focus:ring-xuma-primary focus:ring-offset-2"
                      rows={3}
                    />
                  </div>
                </div>

                {/* Submit Section */}
                <div className="p-6 md:p-8 bg-gradient-to-br from-xuma-primary/10 to-xuma-primary/5">
                  <Button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className="w-full h-14 bg-xuma-primary hover:bg-xuma-primary-dark text-white text-base md:text-lg font-semibold whitespace-normal leading-tight transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>{t("lasLenasPage.form.submitting")}</>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5 mr-2" />
                        {t("lasLenasPage.form.submit")}
                      </>
                    )}
                  </Button>
                  
                  {/* Micro-copy */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 text-sm text-[#0B0B0B]/60">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-xuma-primary" />
                      <span>{t("lasLenasPage.form.responseTime")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-xuma-primary" />
                      <span>{t("lasLenasPage.form.quickCoordination")}</span>
                    </div>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Trust badges below form */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex items-center gap-2 text-[#0B0B0B]/60">
              <Check className="w-4 h-4 text-xuma-primary" />
              <span className="text-sm">{t("lasLenasPage.form.noCommitment")}</span>
            </div>
            <div className="flex items-center gap-2 text-[#0B0B0B]/60">
              <Check className="w-4 h-4 text-xuma-primary" />
              <span className="text-sm">{t("lasLenasPage.form.immediateResponse")}</span>
            </div>
            <div className="flex items-center gap-2 text-[#0B0B0B]/60">
              <Check className="w-4 h-4 text-xuma-primary" />
              <span className="text-sm">{t("lasLenasPage.form.freeQuote")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
