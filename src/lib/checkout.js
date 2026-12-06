// Crea la preferencia en Mercado Pago a partir del carrito y devuelve la URL de pago.
// Solo se envían IDs y cantidades: el servidor toma precios y títulos de Firestore.
// firebase/functions se carga recién aquí: no pesa en la carga inicial de la página.
export async function startCheckout(cart) {
  const [{ app }, { getFunctions, httpsCallable }] = await Promise.all([
    import('../firebase'),
    import('firebase/functions'),
  ]);
  const crearPago = httpsCallable(getFunctions(app), 'crearPago');

  const { data } = await crearPago({
    items: cart.map(({ id, quantity }) => ({ id, quantity })),
  });

  if (!data?.url) throw new Error('El servidor no devolvió el link de pago.');
  return data.url;
}
