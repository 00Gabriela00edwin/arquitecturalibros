import { useEffect, useRef } from 'react';

/*
 * Plomada como indicador de scroll.
 * - El hilo se alarga según cuánto se bajó en la página.
 * - Con el movimiento la plomada se inclina por inercia y, al frenar, se balancea
 *   (resorte amortiguado en un solo requestAnimationFrame que se detiene en reposo).
 * - Se puede arrastrar la plomada para desplazarse, como una barra de scroll.
 * - Muestra una cota de nivel (−x,xx m) con la profundidad de lectura.
 */
const TOP = 12; // px desde el borde superior donde está el clavo
const MIN = 84; // largo mínimo del hilo: la plomada arranca debajo de la barra
const BOTTOM = 56; // espacio libre abajo

export default function Plumb() {
  const rootRef = useRef(null);
  const pendulumRef = useRef(null);
  const threadRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const pendulum = pendulumRef.current;
    const thread = threadRef.current;
    const label = labelRef.current;
    if (!root || !pendulum || !thread || !label) return;

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let lastY = window.scrollY;
    let length = MIN;
    let angle = 0;
    let omega = 0;
    let dragging = false;
    let idle = 0;

    const range = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const maxLen = () => window.innerHeight - TOP - BOTTOM;

    const tick = () => {
      frame = 0;
      const y = window.scrollY;
      const v = y - lastY;
      lastY = y;

      // Largo del hilo: sigue al avance con un poco de suavizado
      const target = MIN + (y / range()) * (maxLen() - MIN);
      length += (target - length) * 0.25;

      // Péndulo: la velocidad del scroll empuja; el resorte lo devuelve al centro
      if (!still) {
        const push = Math.max(-14, Math.min(14, v * 0.35));
        omega += (push - angle) * 0.06;
        omega *= 0.9;
        angle += omega;
      }

      thread.style.height = `${length}px`;
      pendulum.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      label.textContent = y < 1 ? '±0,00 m' : `−${(y / 100).toFixed(2).replace('.', ',')} m`;

      const moving = Math.abs(target - length) > 0.3 || Math.abs(angle) > 0.05 || Math.abs(omega) > 0.05 || v !== 0;
      if (moving) frame = requestAnimationFrame(tick);

      // La cota de nivel se muestra mientras hay movimiento y se apaga después
      if (v !== 0 || dragging) {
        root.classList.add('is-active');
        clearTimeout(idle);
        idle = setTimeout(() => root.classList.remove('is-active'), 1200);
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Arrastrar la plomada = desplazarse por la página
    const onDown = (e) => {
      if (e.target.closest('.plumb-bob') === null) return;
      dragging = true;
      root.classList.add('is-dragging');
      root.setPointerCapture(e.pointerId);
      e.preventDefault();
    };
    const onMove = (e) => {
      if (!dragging) return;
      const p = (e.clientY - TOP - MIN) / (maxLen() - MIN);
      window.scrollTo({ top: Math.max(0, Math.min(1, p)) * range(), behavior: 'instant' });
    };
    const onUp = (e) => {
      dragging = false;
      root.classList.remove('is-dragging');
      if (root.hasPointerCapture(e.pointerId)) root.releasePointerCapture(e.pointerId);
    };

    tick();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div className="plumb" ref={rootRef} aria-hidden="true">
      <span className="plumb-nail" />
      <div className="plumb-pendulum" ref={pendulumRef}>
        <span className="plumb-thread" ref={threadRef} />
        <span className="plumb-bob" data-cursor="hover">
          <svg viewBox="0 0 20 34">
            <defs>
              <linearGradient id="brass" x1="0" x2="1">
                <stop offset="0" stopColor="#7a5418" />
                <stop offset="0.45" stopColor="#e3b55a" />
                <stop offset="1" stopColor="#8d6220" />
              </linearGradient>
            </defs>
            <rect x="7" y="0" width="6" height="4" rx="1" fill="#3a3936" />
            <path d="M3 4 H17 V12 L10 34 L3 12 Z" fill="url(#brass)" />
            <path d="M3 12 H17" stroke="#5e4214" strokeWidth="1" />
          </svg>
          <span className="plumb-level" ref={labelRef} />
        </span>
      </div>
    </div>
  );
}
