import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { price, coverName, pad2 } from '../lib/format';

export default function BookCard({ book, index, onAdd }) {
  return (
    <article className="card" style={{ '--d': `${(index % 4) * 60}ms` }}>
      <Link to={`/libro/${book.id}`} viewTransition className="card-cover" data-cursor="view" aria-label={`Ver ${book.title}`}>
        <span className="card-num">N°{pad2(index + 1)}</span>
        {book.img ? (
          <img
            src={book.img}
            alt=""
            loading={index < 4 ? 'eager' : 'lazy'}
            decoding="async"
            width="600"
            height="800"
            style={{ viewTransitionName: coverName(book.id) }}
          />
        ) : (
          <span className="card-placeholder">{book.title}</span>
        )}
      </Link>
      <div className="card-body">
        <div>
          <h3 className="card-title">
            <Link to={`/libro/${book.id}`} viewTransition>{book.title}</Link>
          </h3>
          <p className="card-author">{book.author}</p>
        </div>
        <div className="card-buy">
          <span className="card-price">{price(book.price)}</span>
          <button className="card-add" onClick={() => onAdd(book)} aria-label={`Agregar ${book.title} al carrito`}>
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function CardSkeleton() {
  return (
    <div className="card card--skeleton" aria-hidden="true">
      <div className="card-cover" />
      <div className="card-body">
        <span />
        <span />
      </div>
    </div>
  );
}
