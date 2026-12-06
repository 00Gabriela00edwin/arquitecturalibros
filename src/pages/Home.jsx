import { useMemo, useRef, useState } from 'react';
import { ArrowDown, Search } from 'lucide-react';
import KineticWord from '../components/KineticWord';
import BookCard, { CardSkeleton } from '../components/BookCard';
import { Marquee } from '../components/Chrome';
import { Lamp, SetSquare, Compass, Fineliner } from '../components/Tools';

const MANIFESTO =
  'Un buen libro de arquitectura no se lee: se habita. Seleccionamos textos que ordenan la mirada, desarman certezas y vuelven a levantar el oficio desde sus cimientos.';

const normalize = (s = '') =>
  String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Home({ books, loading, error, onAdd }) {
  const heroRef = useRef(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('destacados');
  const [category, setCategory] = useState('Todos');

  // Las categorías aparecen solas si los libros en Firestore tienen el campo "category".
  const categories = useMemo(() => {
    const set = new Set(books.map((b) => b.category).filter(Boolean));
    return set.size ? ['Todos', ...set] : [];
  }, [books]);

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    let list = books.filter(
      (b) =>
        (category === 'Todos' || b.category === category) &&
        (!q || normalize(`${b.title} ${b.author}`).includes(q)),
    );
    if (sort === 'precio-asc') list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === 'precio-desc') list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === 'titulo') list = [...list].sort((a, b) => String(a.title).localeCompare(String(b.title), 'es'));
    return list;
  }, [books, query, sort, category]);

  return (
    <>
      <title>Archi-Books | Librería de Arquitectura</title>

      <section className="hero" ref={heroRef}>
        {/* Cajetín: el rótulo de una lámina de planos */}
        <dl className="hero-meta cajetin">
          <div>
            <dt>Proyecto</dt>
            <dd>Archi-Books</dd>
          </div>
          <div className="hide-sm">
            <dt>Tema</dt>
            <dd>Librería de arquitectura</dd>
          </div>
          <div className="hide-sm">
            <dt>Ubicación</dt>
            <dd>Buenos Aires — AR</dd>
          </div>
          <div>
            <dt>Escala</dt>
            <dd>1:1</dd>
          </div>
          <div>
            <dt>Lámina</dt>
            <dd>A-01</dd>
          </div>
        </dl>

        <div className="hero-lamp" aria-hidden="true">
          <Lamp className="lamp" />
          <span className="lamp-light" />
        </div>
        <SetSquare className="hero-square" />

        <KineticWord lines={['ARQUI', 'TECTURA']} trackRef={heroRef} />

        <div className="hero-foot">
          <p className="hero-tagline">
            Libros que <em>construyen</em> pensamiento.
          </p>
          <a href="#catalogo" className="hero-cta" data-cursor="hover">
            <span className="hero-badge" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text>
                  <textPath href="#circ">VER CATÁLOGO · VER CATÁLOGO · </textPath>
                </text>
              </svg>
              <ArrowDown className="hero-badge-arrow" size={26} />
            </span>
            <span className="sr-only">Ver catálogo</span>
          </a>
        </div>
      </section>

      <Marquee />

      <section className="catalog" id="catalogo">
        {/* Una microfibra traza la línea a medida que se baja por la página */}
        <div className="pen-line" aria-hidden="true">
          <span className="pen-ink" />
          <Fineliner className="pen" />
        </div>
        <header className="section-head">
          <h2 className="display reveal">
            Catálogo
          </h2>
          <p className="section-intro reveal">
            Teoría y práctica arquitectónica, seleccionada por arquitectos. Cada título está elegido por lo que
            aporta al proyecto, no por la temporada.
          </p>
        </header>

        <div className="toolbar">
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar por título o autor"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar libros"
            />
          </label>
          {categories.length > 0 && (
            <div className="chips" role="group" aria-label="Filtrar por categoría">
              {categories.map((c) => (
                <button key={c} className={`chip${c === category ? ' is-active' : ''}`} onClick={() => setCategory(c)} aria-pressed={c === category}>
                  {c}
                </button>
              ))}
            </div>
          )}
          <label className="sort">
            <span>Ordenar</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="destacados">Destacados</option>
              <option value="titulo">Título A–Z</option>
              <option value="precio-asc">Menor precio</option>
              <option value="precio-desc">Mayor precio</option>
            </select>
          </label>
        </div>

        {error ? (
          <p className="empty">No pudimos cargar el catálogo. Revisá tu conexión y recargá la página.</p>
        ) : loading ? (
          <div className="grid">
            {Array.from({ length: 8 }, (_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="empty">
            <p className="serif">Ningún título coincide con “{query}”.</p>
            <button className="btn btn--ghost" onClick={() => { setQuery(''); setCategory('Todos'); }}>
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="grid">
            {visible.map((book, i) => (
              <BookCard key={book.id} book={book} index={i} onAdd={onAdd} />
            ))}
          </div>
        )}
      </section>

      <section className="manifesto" aria-label="Manifiesto">
        <Compass className="manifesto-compass" />
        <p className="eyebrow">Manifiesto</p>
        <p className="manifesto-text">
          {MANIFESTO.split(' ').map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
      </section>

      <section className="pillars">
        {[
          ['Curaduría', 'Un colectivo de arquitectos y diseñadores elige cada título del catálogo.'],
          ['Pago seguro', 'Pagás con Mercado Pago: tarjetas, transferencia o dinero en cuenta.'],
          ['Asesoramiento', '¿Buscás algo puntual para tu tesis o tu estudio? Escribinos y te orientamos.'],
        ].map(([t, d]) => (
          <article key={t} className="pillar reveal">
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </section>
    </>
  );
}
