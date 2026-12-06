import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Instagram, Facebook, Twitter, ArrowUpRight } from 'lucide-react';
import { NorthArrow, ScaleBar } from './Tools';

export function Navbar({ count, onCart }) {
  const ref = useRef(null);

  // Oculta la barra al bajar y la muestra al subir (sin re-renders de React)
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      ref.current?.classList.toggle('is-hidden', y > last && y > 120);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    // La barra es una regla T: el logo es el cabezal y los enlaces van sobre la hoja graduada.
    <header className="nav" ref={ref}>
      <Link to="/" className="nav-logo tsq-head" aria-label="Archi-Books, inicio">
        <span className="tsq-screw" aria-hidden="true" />
        Archi<span className="nav-dash">—</span>Books<sup>®</sup>
        <span className="tsq-screw" aria-hidden="true" />
      </Link>
      <div className="tsq-blade">
        <nav className="nav-links" aria-label="Principal">
          <NavLink to="/" end>Catálogo</NavLink>
          <NavLink to="/nosotros">Nosotros</NavLink>
        </nav>
        <button className="nav-cart" onClick={onCart} aria-label={`Abrir carrito, ${count} libros`}>
          {/* key={count}: el contador "salta" cada vez que cambia */}
          Carrito <span className="nav-count" key={count}>{count}</span>
        </button>
        {/* Marca de lectura: avanza sobre la escala a medida que se baja por la página */}
        <span className="tsq-marker" aria-hidden="true" />
      </div>
    </header>
  );
}

const WORDS = ['Teoría', 'Proyecto', 'Urbanismo', 'Paisaje', 'Construcción', 'Historia', 'Tectónica', 'Interiorismo'];

export function Marquee({ words = WORDS, dark = false }) {
  const row = (hidden) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <span key={w}>
          {w}
          <i>✳</i>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee${dark ? ' marquee--dark' : ''}`}>
      <div className="marquee-inner">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Toast({ toast, onOpenCart }) {
  if (!toast) return null;
  return (
    <div className="toast" role="status" key={toast.key}>
      {toast.img && <img src={toast.img} alt="" width="40" height="54" />}
      <div>
        <small>Agregado al carrito</small>
        <strong>{toast.title}</strong>
      </div>
      <button onClick={onOpenCart}>Ver carrito</button>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <p className="eyebrow">Archi-Books</p>
          <p className="footer-lead">Curaduría de libros para mentes estructurales.</p>
          <p className="footer-pay">Aceptamos todos los medios de pago</p>
        </div>
        <div>
          <p className="eyebrow">Contacto</p>
          <a className="footer-link" href="mailto:info@archibooks.com">info@archibooks.com <ArrowUpRight size={16} /></a>
          <p>Av. Corrientes 1234, Buenos Aires</p>
        </div>
        <div>
          <p className="eyebrow">Redes</p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>
        <div>
          <p className="eyebrow">Navegar</p>
          <Link className="footer-link" to="/">Catálogo</Link>
          <Link className="footer-link" to="/nosotros">Nosotros</Link>
        </div>
      </div>
      <p className="footer-wordmark" aria-hidden="true">Archi—Books</p>
      <div className="footer-bottom">
        <span className="footer-plan" aria-hidden="true">
          <NorthArrow className="north" />
          <ScaleBar className="scalebar" />
        </span>
        <span>© {new Date().getFullYear()} Archi-Books</span>
        <span>
          Diseño y Desarrollo por <strong>Gabriela Edwin</strong>
        </span>
      </div>
    </footer>
  );
}
