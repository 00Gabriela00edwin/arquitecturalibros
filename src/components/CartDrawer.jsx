import { useEffect, useRef, useState } from 'react';
import { X, Minus, Plus, Lock, Loader } from 'lucide-react';
import { price } from '../lib/format';
import { startCheckout } from '../lib/checkout';

// Cambiar a false cuando la tienda cobre de verdad (con credenciales de producción).
const DEMO_MODE = true;

export default function CartDrawer({ open, onClose, cart }) {
  const { cart: items, update, remove, total, count } = cart;
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  const pay = async () => {
    setError('');
    setPaying(true);
    try {
      window.location.href = await startCheckout(items);
    } catch (err) {
      console.error('Error al iniciar el pago:', err);
      setError('No pudimos conectar con Mercado Pago. Intentá de nuevo en unos segundos.');
      setPaying(false);
    }
  };

  return (
    <div className={`drawer${open ? ' is-open' : ''}`} inert={!open}>
      <div className="drawer-scrim" onClick={onClose} />
      <aside className="drawer-panel" role="dialog" aria-modal="true" aria-label="Carrito de compras">
        <header className="drawer-head">
          <h2>
            Carrito <sup>{count}</sup>
          </h2>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Cerrar carrito">
            <X size={22} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="serif">Tu biblioteca está esperando.</p>
            <button className="btn btn--ghost" onClick={onClose}>Seguir explorando</button>
          </div>
        ) : (
          <>
            <ul className="drawer-list">
              {items.map((item) => (
                <li key={item.id} className="line">
                  {item.img ? <img src={item.img} alt="" width="64" height="86" loading="lazy" /> : <span className="line-ph" />}
                  <div className="line-info">
                    <strong>{item.title}</strong>
                    <span>{item.author}</span>
                    <div className="qty">
                      <button onClick={() => update(item.id, -1)} aria-label="Quitar uno" disabled={item.quantity <= 1}>
                        <Minus size={14} />
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button onClick={() => update(item.id, 1)} aria-label="Agregar uno">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <span>{price(item.price * item.quantity)}</span>
                    <button className="line-remove" onClick={() => remove(item.id)}>Quitar</button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="drawer-foot">
              <div className="drawer-total">
                <span>Total</span>
                <strong>{price(total)}</strong>
              </div>
              <p className="drawer-note">Impuestos incluidos. El pago se procesa en Mercado Pago.</p>
              {DEMO_MODE && (
                <p className="drawer-demo">
                  <span>Demo</span> Integración de Mercado Pago en modo prueba: no se realizan cobros reales.
                </p>
              )}
              {error && <p className="drawer-error" role="alert">{error}</p>}
              <button className="btn btn--accent btn--block" onClick={pay} disabled={paying}>
                {paying ? (
                  <>
                    <Loader size={18} className="spin" /> Conectando…
                  </>
                ) : (
                  <>
                    <Lock size={16} /> Pagar {price(total)}
                  </>
                )}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
