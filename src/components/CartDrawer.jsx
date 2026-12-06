import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ArrowRight, Loader } from 'lucide-react';
import { price } from '../lib/format';

const PAYMENT_METHODS = ['Crédito', 'Débito', 'Transferencia', 'Efectivo'];

export default function CartDrawer({ open, onClose, cart }) {
  const { cart: items, update, remove, clear, total, count } = cart;
  const [paying, setPaying] = useState(false);
  const closeRef = useRef(null);
  const navigate = useNavigate();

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

  // Plantilla: el pedido se confirma en la página /pedido.
  // Acá se conecta la pasarela de pago que elija cada tienda.
  const checkout = () => {
    setPaying(true);
    setTimeout(() => {
      clear();
      setPaying(false);
      onClose();
      navigate('/pedido', { viewTransition: true });
    }, 900);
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
              <p className="drawer-note">Impuestos incluidos. Aceptamos todos los medios de pago.</p>
              <ul className="pay-methods" aria-label="Medios de pago">
                {PAYMENT_METHODS.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <button className="btn btn--accent btn--block" onClick={checkout} disabled={paying}>
                {paying ? (
                  <>
                    <Loader size={18} className="spin" /> Procesando…
                  </>
                ) : (
                  <>
                    Finalizar compra <ArrowRight size={18} />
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
