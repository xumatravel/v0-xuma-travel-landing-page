"use client"

// Freno antirobot de los formularios (28/12/2026).
// 1) Campo trampa invisible: una persona no lo ve ni lo llena; los robots que rellenan todo, sí.
// 2) Tiempo desde que se abrió la página: nadie completa un formulario en menos de 3 segundos.
// El servidor descarta en silencio lo que cae en cualquiera de las dos.

import { origenGuardado } from "@/components/origen-trafico"

const inicio = typeof performance !== "undefined" ? performance.now() : 0

export function TrampaRobot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        No completar este campo
        <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

/** Datos que viajan con cada consulta para que el servidor detecte robots. */
export function datosAntirobot(): { sitio_web: string; ms: number; origen: string } {
  const campo = typeof document !== "undefined" ? (document.querySelector('input[name="sitio_web"]') as HTMLInputElement | null) : null
  const ms = typeof performance !== "undefined" ? Math.round(performance.now() - inicio) : 99999
  return { sitio_web: campo?.value ?? "", ms, origen: origenGuardado() }
}
