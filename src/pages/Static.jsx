import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Marquee } from '../components/Chrome';

export function About() {
  return (
    <>
      <title>Nosotros | Archi-Books</title>
      <section className="page about">
        <p className="eyebrow">Nosotros</p>
        <h1 className="display">
          Un colectivo <em className="serif">que lee</em> planos y libros.
        </h1>
        <div className="about-cols">
          <p className="about-lead">
            Somos un colectivo de arquitectos y diseñadores dedicados a difundir la literatura que construye
            pensamiento.
          </p>
          <p>
            Elegimos cada título por lo que aporta a la práctica: teoría que se puede usar en el tablero, historia
            que explica el presente y monografías que enseñan a mirar. Si buscás algo puntual, escribinos a{' '}
            <a className="link" href="mailto:info@archibooks.com">info@archibooks.com</a>.
          </p>
        </div>
      </section>
      <Marquee dark words={['Leer', 'Dibujar', 'Construir', 'Habitar', 'Pensar', 'Proyectar']} />
    </>
  );
}

const RESULTS = {
  approved: {
    eyebrow: 'Pago recibido',
    title: 'Gracias.',
    text: 'Tu biblioteca acaba de crecer. Mercado Pago te envía el comprobante por correo.',
    cta: 'Volver a la tienda',
  },
  pending: {
    eyebrow: 'Pago pendiente',
    title: 'Casi.',
    text: 'Tu pago está en proceso. Mercado Pago te avisará por correo cuando se acredite.',
    cta: 'Volver a la tienda',
  },
  failed: {
    eyebrow: 'Pago no completado',
    title: 'Ups.',
    text: 'El pago no se completó y no se te cobró nada. Tu carrito sigue guardado para que lo intentes de nuevo.',
    cta: 'Volver al carrito',
  },
};

export function Success({ onClear, onOpenCart }) {
  // Mercado Pago vuelve con ?status=approved | pending | rejected | null
  const [params] = useSearchParams();
  const status = params.get('status') || params.get('collection_status');
  const kind = status === 'approved' ? 'approved' : status === 'pending' || status === 'in_process' ? 'pending' : 'failed';
  const r = RESULTS[kind];

  // El carrito solo se vacía si el pago fue aprobado o quedó en proceso.
  useEffect(() => {
    if (kind !== 'failed') onClear();
  }, [kind, onClear]);

  return (
    <section className={`page page--center success success--${kind}`}>
      <title>{`${r.eyebrow} | Archi-Books`}</title>
      <p className="eyebrow">{r.eyebrow}</p>
      <h1 className="display">{r.title}</h1>
      <p className="serif success-lead">{r.text}</p>
      {kind === 'failed' ? (
        <button className="btn btn--accent" onClick={onOpenCart}>{r.cta}</button>
      ) : (
        <Link to="/" className="btn btn--accent">{r.cta}</Link>
      )}
    </section>
  );
}
