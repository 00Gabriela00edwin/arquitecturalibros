import { useMemo, useRef, useState } from 'react';
import { ArrowDown, Search } from 'lucide-react';
import KineticWord from '../components/KineticWord';
import BookCard, { CardSkeleton } from '../components/BookCard';
import { Marquee } from '../components/Chrome';
import { pad2 } from '../lib/format';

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
        <div className="hero-meta">
          <span>Librería de arquitectura</span>
          <span className="hide-sm">Buenos Aires — AR</span>
          <span>{loading ? '—' : pad2(books.length)} títulos en catálogo</span>
        </div>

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
        <header className="section-head">
          <h2 className="display reveal">
            Catálogo<sup>{loading ? '' : pad2(visible.length)}</sup>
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
        <p className="eyebrow">Manifiesto</p>
        <p className="manifesto-text">
          {MANIFESTO.split(' ').map((w, i) => (
            <span key={i}>{w} </span>
          ))}
        </p>
      </section>

      <section className="pillars">
        {[
          ['01', 'Curaduría', 'Un colectivo de arquitectos y diseñadores elige cada título del catálogo.'],
          ['02', 'Pago seguro', 'Pagás con Mercado Pago: tarjetas, transferencia o dinero en cuenta.'],
          ['03', 'Asesoramiento', '¿Buscás algo puntual para tu tesis o tu estudio? Escribinos y te orientamos.'],
        ].map(([n, t, d]) => (
          <article key={n} className="pillar reveal">
            <span className="pillar-num">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </section>
    </>
  );
}
