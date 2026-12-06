import { useCallback, useEffect, useMemo, useState } from 'react';

const KEY = 'archibooks.cart.v1';

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

export function useCart() {
  const [cart, setCart] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* almacenamiento lleno o bloqueado: el carrito sigue en memoria */
    }
  }, [cart]);

  const add = useCallback((book) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === book.id);
      if (existing) return prev.map((i) => (i.id === book.id ? { ...i, quantity: i.quantity + 1 } : i));
      const { id, title, author, price, img } = book;
      return [...prev, { id, title, author, price: Number(price) || 0, img, quantity: 1 }];
    });
  }, []);

  const update = useCallback((id, delta) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i)));
  }, []);

  const remove = useCallback((id) => setCart((prev) => prev.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setCart([]), []);

  const count = useMemo(() => cart.reduce((a, i) => a + i.quantity, 0), [cart]);
  const total = useMemo(() => cart.reduce((a, i) => a + i.price * i.quantity, 0), [cart]);

  return { cart, add, update, remove, clear, count, total };
}
