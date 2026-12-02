"use client"

import { Shield, Clock, Car, Users } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function LasLenasTrust() {
  const { t } = useI18n()

  const stats = [
    {
      icon: Car,
      value: "40+",
      label: t("lasLenasPage.trust.transfers"),
    },
    {
      icon: Shield,
      value: "20+",
      label: t("lasLenasPage.trust.safe"),
    },
    {
      icon: Clock,
      value: "ES · PT · EN",
      label: t("lasLenasPage.trust.service"),
    },
    {
      icon: Users,
      value: "400+",
      label: t("lasLenasPage.trust.satisfaction"),
    },
  ]

  return (
    <section className="bg-[#0B0B0B] py-8 border-y border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-xuma-primary/20 mb-3">
                <stat.icon className="w-6 h-6 text-xuma-accent" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-white/60 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
