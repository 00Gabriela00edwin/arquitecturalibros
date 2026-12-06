import { useCallback, useEffect, useRef, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { useCart } from './lib/useCart';
import { books } from './data/books';
import { Navbar, Footer, Toast } from './components/Chrome';
import CartDrawer from './components/CartDrawer';
import Cursor from './components/Cursor';
import Plumb from './components/Plumb';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import { About, Success } from './pages/Static';
import './App.css';

// Vuelve arriba al cambiar de página (salvo anclas como #catalogo)
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

// Rutas viejas → nuevas, para no romper enlaces compartidos
function LegacyBook() {
  const { id } = useParams();
  return <Navigate to={`/libro/${id}`} replace />;
}

function CartRoute({ onOpen }) {
  useEffect(() => onOpen(), [onOpen]);
  return <Navigate to="/" replace />;
}

export default function App() {
  const cart = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(0);

  const openCart = useCallback(() => {
    setToast(null);
    setDrawerOpen(true);
  }, []);
  const closeCart = useCallback(() => setDrawerOpen(false), []);

  const { add } = cart;
  const addToCart = useCallback(
    (book) => {
      add(book);
      clearTimeout(toastTimer.current);
      setToast({ key: Date.now(), title: book.title, img: book.img });
      toastTimer.current = setTimeout(() => setToast(null), 3200);
    },
    [add],
  );

  return (
    <>
      <a href="#main" className="skip">Saltar al contenido</a>
      <ScrollToTop />
      <Cursor />
      <Plumb />
      <Navbar count={cart.count} onCart={openCart} />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home books={books} onAdd={addToCart} />} />
          <Route path="/libro/:id" element={<BookDetail books={books} onAdd={addToCart} />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/pedido" element={<Success />} />
          <Route path="/success" element={<Navigate to="/" replace />} />
          <Route path="/book/:id" element={<LegacyBook />} />
          <Route path="/about" element={<Navigate to="/nosotros" replace />} />
          <Route path="/cart" element={<CartRoute onOpen={openCart} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <Toast toast={toast} onOpenCart={openCart} />
      <CartDrawer open={drawerOpen} onClose={closeCart} cart={cart} />
    </>
  );
}
