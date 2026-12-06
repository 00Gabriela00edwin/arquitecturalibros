import { useEffect, useRef } from 'react';

/*
 * Tipografía cinética con fuente variable (Archivo: ejes wdth 62–125, wght 100–900).
 * - Sin puntero: las letras "respiran" en una ola continua (CSS puro).
 * - Con mouse: cada letra se ensancha y engrosa según su cercanía al cursor.
 * Todo en un único requestAnimationFrame, sin librerías.
 */
export default function KineticWord({ lines, trackRef }) {
  const rootRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const area = trackRef?.current ?? root;
    if (!root || !area) return;
    if (!matchMedia('(pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = [...root.querySelectorAll('.kw-letter')];
    let frame = 0;
    let px = 0;
    let py = 0;

    const paint = () => {
      frame = 0;
      const radius = Math.max(window.innerWidth * 0.28, 260);
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const dx = px - (r.left + r.width / 2);
        const dy = py - (r.top + r.height / 2);
        const t = Math.max(0, 1 - Math.hypot(dx, dy) / radius); // 0 lejos → 1 cerca
        const e = t * t * (3 - 2 * t); // smoothstep
        el.style.fontVariationSettings = `"wdth" ${(68 + e * 57).toFixed(1)}, "wght" ${(300 + e * 600).toFixed(0)}`;
      }
    };

    const onMove = (ev) => {
      px = ev.clientX;
      py = ev.clientY;
      root.classList.add('is-tracking');
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      root.classList.remove('is-tracking');
      for (const el of letters) el.style.fontVariationSettings = '';
    };

    area.addEventListener('pointermove', onMove, { passive: true });
    area.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
    };
  }, [trackRef]);

  // Cota viva: mide el ancho real de la primera línea mientras las letras se estiran.
  useEffect(() => {
    const track = rootRef.current?.querySelector('.kw-track');
    const label = labelRef.current;
    if (!track || !label || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => {
      const meters = entry.contentRect.width / 100;
      label.textContent = `${meters.toFixed(2).replace('.', ',')} m`;
    });
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  let index = 0;
  return (
    <h1 className="kw" ref={rootRef} aria-label={lines.join('')}>
      {lines.map((line, li) => (
        <span className="kw-line" key={li} aria-hidden="true">
          <span className="kw-track">
            {li === 0 && (
              <span className="kw-dim">
                <span className="kw-dim-label" ref={labelRef} />
              </span>
            )}
            {[...line].map((ch, ci) => (
              <span className="kw-letter" key={ci} style={{ '--i': index++ }}>
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}
