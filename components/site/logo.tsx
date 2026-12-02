// Logo oficial de XUMA (trazado del archivo logos-xuma-02 del Drive) con "TRAVEL" debajo.
// Usa currentColor: blanco sobre fondo oscuro, negro sobre claro.
const XUMA_PATH = "M469.0 0.0 L469.0 78.1 L484.5 78.1 L484.7 15.5 L531.5 15.6 L531.5 46.8 L500.3 46.9 L500.3 62.5 L531.4 62.5 L531.5 78.1 L547.1 78.1 L547.1 0.0Z M312.7 0.0 L312.7 78.1 L328.2 78.1 L328.3 15.5 L343.9 15.6 L343.9 78.1 L359.5 78.1 L359.6 15.5 L375.2 15.7 L375.2 78.1 L390.7 78.1 L390.7 0.0Z M156.3 0.0 L156.3 78.1 L234.4 78.1 L234.4 0.0 L218.8 0.0 L218.7 62.6 L171.8 62.4 L171.8 0.0Z M0.0 0.0 L29.2 39.0 L0.0 78.1 L19.5 78.1 L39.0 52.0 L58.5 78.1 L78.0 78.1 L48.8 39.1 L78.0 0.0 L58.5 0.0 L39.0 26.1 L19.5 0.0Z"

export function XumaLogo({ className = "", size = 18, travel = true }: { className?: string; size?: number; travel?: boolean }) {
  const width = (size * 547.1) / 78.1
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} style={{ width }} aria-label="XUMA TRAVEL">
      <svg viewBox="0 0 547.1 78.1" width={width} height={size} fill="currentColor" aria-hidden="true" className="block">
        <path fillRule="evenodd" d={XUMA_PATH} />
      </svg>
      {travel && (
        <span
          className="flex justify-between font-semibold opacity-75"
          style={{ fontSize: Math.max(8, size * 0.42), marginTop: size * 0.38 }}
          aria-hidden="true"
        >
          {"TRAVEL".split("").map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </span>
      )}
    </span>
  )
}
