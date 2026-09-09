// Isotipo propio: tres barras ascendentes (progreso/intensidad) partidas
// por una diagonal, como una marca de esfuerzo en aumento. Monocromo vía
// currentColor para adaptarse a fondo claro u oscuro.
export default function LogoMark({ size = 28, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="18" width="6" height="10" fill="currentColor" />
      <rect x="13" y="11" width="6" height="17" fill="currentColor" />
      <rect x="22" y="4" width="6" height="24" fill="currentColor" />
    </svg>
  );
}
