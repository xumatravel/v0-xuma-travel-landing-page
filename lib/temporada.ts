// Temporada de la web, según la fecha en Mendoza. Cambiar las fechas acá y nada más.
// Verano: del 1/12 al 31/3 (excursiones y traslados en el sur y Mendoza).
// Invierno: del 1/4 al 30/11 (nieve, Las Leñas).
export type Temporada = "verano" | "invierno"

export const VERANO = { desde: { mes: 12, dia: 1 }, hasta: { mes: 3, dia: 31 } }

export function temporadaActual(fecha: Date = new Date()): Temporada {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Mendoza",
    month: "numeric",
    day: "numeric",
  }).formatToParts(fecha)
  const mes = Number(partes.find((p) => p.type === "month")?.value)
  const dia = Number(partes.find((p) => p.type === "day")?.value)
  const n = mes * 100 + dia
  const desde = VERANO.desde.mes * 100 + VERANO.desde.dia
  const hasta = VERANO.hasta.mes * 100 + VERANO.hasta.dia
  // El verano cruza el año (diciembre a marzo).
  const esVerano = desde > hasta ? n >= desde || n <= hasta : n >= desde && n <= hasta
  return esVerano ? "verano" : "invierno"
}
