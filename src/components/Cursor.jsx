import { useEffect, useRef } from 'react';

// Cursor personalizado: solo en dispositivos con mouse, respeta "reducir movimiento".
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, cx = -100, cy = -100, frame = 0;

    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target.closest?.('a, button, [data-cursor], input, select');
      el.dataset.state = target ? target.dataset.cursor || 'hover' : '';
      if (!frame) frame = requestAnimationFrame(loop);
    };
    // Al hacer clic se reinicia el estado: si el clic navega, el "Ver" no queda pegado
    const onDown = () => {
      el.classList.add('is-down');
      el.dataset.state = '';
    };
    const onUp = () => el.classList.remove('is-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span className="cursor-label">Ver</span>
    </div>
  );
}
