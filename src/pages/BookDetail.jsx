import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import BookCard from '../components/BookCard';
import { price, coverName } from '../lib/format';

export default function BookDetail({ books, loading, onAdd }) {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <section className="page page--center">
        {loading ? (
          <div className="detail-loading" aria-label="Cargando libro" />
        ) : (
          <>
            <title>Libro no encontrado | Archi-Books</title>
            <h1 className="display">404</h1>
            <p className="serif">Este libro no está en el catálogo.</p>
            <Link to="/" className="btn btn--ghost">Volver al catálogo</Link>
          </>
        )}
      </section>
    );
  }

  const related = books.filter((b) => b.id !== book.id).slice(0, 4);

  return (
    <>
      <title>{`${book.title} | Archi-Books`}</title>
      <section className="detail">
        <div className="detail-media">
          {book.img ? (
            <img src={book.img} alt={`Tapa de ${book.title}`} width="600" height="800" style={{ viewTransitionName: coverName(book.id) }} />
          ) : (
            <span className="card-placeholder">{book.title}</span>
          )}
        </div>

        <div className="detail-info">
          <Link to="/" viewTransition className="back">
            <ArrowLeft size={16} /> Catálogo
          </Link>
          {book.category && <p className="eyebrow">{book.category}</p>}
          <h1 className="detail-title">{book.title}</h1>
          <p className="detail-author serif">{book.author}</p>
          {book.desc && <p className="detail-desc">{book.desc}</p>}

          <div className="detail-buy">
            <span className="detail-price">{price(book.price)}</span>
            <button className="btn btn--accent" onClick={() => onAdd(book)}>
              <Plus size={18} /> Agregar al carrito
            </button>
          </div>

          <dl className="detail-specs">
            <div><dt>Autor</dt><dd>{book.author || '—'}</dd></div>
            {book.year && <div><dt>Año</dt><dd>{book.year}</dd></div>}
            {book.pages && <div><dt>Páginas</dt><dd>{book.pages}</dd></div>}
            <div><dt>Pago</dt><dd>Mercado Pago</dd></div>
          </dl>
        </div>
      </section>

      {related.length > 0 && (
        <section className="catalog catalog--related">
          <h2 className="display display--sm">También te puede interesar</h2>
          <div className="grid">
            {related.map((b, i) => (
              <BookCard key={b.id} book={b} index={i} onAdd={onAdd} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
