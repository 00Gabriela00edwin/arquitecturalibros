/*
 * Instrumentos de dibujo del arquitecto, dibujados en SVG (sin imágenes externas):
 * lámpara articulada, escuadra, compás, microfibra, flecha de norte y escala gráfica.
 * Son decorativos: todos llevan aria-hidden.
 */

export function Lamp({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 260 300" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {/* Prensa sujeta al borde superior */}
        <path d="M200 0 V22 H238 V0" />
        <rect x="211" y="22" width="16" height="16" rx="3" fill="currentColor" />
        {/* Brazo superior + resorte */}
        <path d="M219 38 L150 150" />
        <path d="M232 46 L163 158" strokeWidth="2.5" />
        <path d="M206 70 l10 6 -6 10 10 6 -6 10 10 6 -6 10 10 6" strokeWidth="2" />
        {/* Articulación */}
        <circle cx="152" cy="152" r="9" fill="var(--paper)" />
        {/* Brazo inferior + resorte */}
        <path d="M146 158 L86 104" />
        <path d="M156 168 L96 114" strokeWidth="2.5" />
        <path d="M128 150 l-6 -10 10 -4 -6 -10 10 -4 -6 -10" strokeWidth="2" />
        <circle cx="86" cy="104" r="7" fill="var(--paper)" />
      </g>
      {/* Pantalla cónica */}
      <path d="M70 92 L100 112 L96 196 L8 168 Z" fill="currentColor" />
      <path d="M8 168 L96 196" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="54" cy="184" rx="20" ry="8" transform="rotate(18 54 184)" fill="#ffd98a" className="lamp-bulb" />
    </svg>
  );
}

export function SetSquare({ className = '' }) {
  // Escuadra de 45° de acrílico, con escala en el cateto horizontal
  const ticks = Array.from({ length: 21 }, (_, i) => {
    const x = 20 + i * 10;
    const h = i % 5 === 0 ? 14 : 7;
    return <line key={i} x1={x} y1={250} x2={x} y2={250 - h} />;
  });
  return (
    <svg className={className} viewBox="0 0 270 270" aria-hidden="true">
      <path
        d="M10 260 L10 10 L260 260 Z M50 220 L50 106 L164 220 Z"
        fillRule="evenodd"
        fill="var(--accent)"
        fillOpacity="0.16"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g stroke="var(--accent)" strokeWidth="1.5">{ticks}</g>
      <circle cx="30" cy="60" r="6" fill="none" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

export function Compass({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 300 340" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Arco trazado */}
        <path className="compass-arc" d="M40 300 A150 150 0 0 1 260 300" strokeWidth="2" strokeDasharray="6 8" />
        {/* Mango y cabezal */}
        <rect x="140" y="6" width="20" height="40" rx="6" strokeWidth="4" />
        <circle cx="150" cy="62" r="14" strokeWidth="4" />
        {/* Patas */}
        <path d="M142 74 L90 296" strokeWidth="7" />
        <path d="M158 74 L210 296" strokeWidth="7" />
        {/* Punta seca y mina */}
        <path d="M90 296 L86 318" strokeWidth="2.5" />
        <path d="M210 296 L216 316" strokeWidth="5" />
        {/* Tornillo de apertura */}
        <path d="M112 200 H188" strokeWidth="3" />
        <circle cx="150" cy="200" r="6" fill="currentColor" />
      </g>
    </svg>
  );
}

export function Fineliner({ className = '' }) {
  // Microfibra apoyada en horizontal, con la punta hacia la derecha
  return (
    <svg className={className} viewBox="0 0 240 28" aria-hidden="true">
      <rect x="0" y="4" width="150" height="20" rx="4" fill="#111110" />
      <rect x="26" y="4" width="8" height="20" fill="#3a3936" />
      <text x="48" y="18" fontSize="9" fontWeight="700" fill="#ece8df" letterSpacing="1" fontFamily="Archivo, sans-serif">
        0.3 · FINELINER
      </text>
      <path d="M150 6 H190 L214 11 V17 L190 22 H150 Z" fill="#2a2926" />
      <rect x="150" y="6" width="10" height="16" fill="var(--accent)" />
      <rect x="214" y="12" width="20" height="4" fill="#9a968d" />
      <rect x="234" y="13" width="6" height="2" fill="#111110" />
    </svg>
  );
}

export function NorthArrow({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 60 80" aria-hidden="true">
      <circle cx="30" cy="44" r="24" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M30 18 L40 58 L30 50 L20 58 Z" fill="currentColor" />
      <path d="M30 18 L30 50 L20 58 Z" fill="var(--accent)" />
      <text x="30" y="12" textAnchor="middle" fontSize="12" fontWeight="800" fill="currentColor" fontFamily="Archivo, sans-serif">
        N
      </text>
    </svg>
  );
}

export function ScaleBar({ className = '' }) {
  const labels = ['0', '1', '2', '5', '10 m'];
  const xs = [0, 30, 60, 120, 210];
  return (
    <svg className={className} viewBox="0 0 240 34" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5">
        <rect x="10" y="6" width="210" height="8" fill="none" />
        <rect x="10" y="6" width="30" height="8" fill="currentColor" />
        <rect x="70" y="6" width="60" height="8" fill="currentColor" />
      </g>
      <g fill="currentColor" fontSize="13" fontFamily="Archivo, sans-serif" textAnchor="middle">
        {labels.map((l, i) => (
          <text key={l} x={10 + xs[i]} y="30">
            {l}
          </text>
        ))}
      </g>
    </svg>
  );
}
