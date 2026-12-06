import { Link } from 'react-router-dom';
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

export function Success() {
  return (
    <section className="page page--center success">
      <title>Pedido recibido | Archi-Books</title>
      <p className="eyebrow">Pedido recibido</p>
      <h1 className="display">Gracias.</h1>
      <p className="serif success-lead">
        Tu biblioteca acaba de crecer. Te escribimos para coordinar el pago y el envío.
      </p>
      <Link to="/" className="btn btn--accent">Volver a la tienda</Link>
      <p className="success-demo">Tienda de demostración: no se realizó ningún cargo.</p>
    </section>
  );
}
