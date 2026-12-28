"use client"

// De dónde llegó la persona a la web (28/12/2026): se guarda la PRIMERA llegada durante 30 días
// y viaja con cada consulta a XUMA OS. Así se separa "Google Ads" de "Google normal / Maps".
import { useEffect } from "react"

const CLAVE = "xuma_origen"
const DIAS = 30

function detectar(): string {
  const q = new URLSearchParams(window.location.search)
  if (q.get("gclid") || q.get("gbraid") || q.get("wbraid") || q.get("utm_medium") === "cpc") return "Google Ads"
  const fuente = q.get("utm_source")
  if (fuente) return `Campaña: ${fuente}${q.get("utm_medium") ? ` / ${q.get("utm_medium")}` : ""}`.slice(0, 120)
  let host = ""
  try { host = document.referrer ? new URL(document.referrer).hostname : "" } catch { host = "" }
  if (!host || host.endsWith("xuma.com.ar")) return "Directo (escribió la dirección o desde un link guardado)"
  if (/google\./.test(host)) return "Google (búsqueda normal o Maps)"
  if (/instagram\./.test(host)) return "Instagram"
  if (/facebook\.|fb\./.test(host)) return "Facebook"
  if (/whatsapp|wa\.me/.test(host)) return "WhatsApp"
  if (/bing\.|yahoo\.|duckduckgo\./.test(host)) return "Otro buscador"
  return `Otro sitio: ${host}`.slice(0, 120)
}

export function OrigenTrafico() {
  useEffect(() => {
    try {
      const previo = JSON.parse(localStorage.getItem(CLAVE) || "null") as { o: string; t: number } | null
      const vigente = previo && Date.now() - previo.t < DIAS * 86400000
      const ahora = detectar()
      // Si ahora viene de un anuncio, eso pisa una llegada anterior que no lo era
      if (!vigente || (ahora === "Google Ads" && previo?.o !== "Google Ads")) {
        localStorage.setItem(CLAVE, JSON.stringify({ o: ahora, t: Date.now() }))
      }
    } catch { /* sin almacenamiento: se resuelve al enviar */ }
  }, [])
  return null
}

export function origenGuardado(): string {
  try {
    const v = JSON.parse(localStorage.getItem(CLAVE) || "null") as { o: string } | null
    if (v?.o) return v.o
  } catch { /* nada */ }
  try { return detectar() } catch { return "" }
}
