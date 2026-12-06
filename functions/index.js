const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { defineSecret } = require('firebase-functions/params');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { MercadoPagoConfig, Preference } = require('mercadopago');

initializeApp();

// El Access Token de Mercado Pago vive como secreto de Firebase, nunca en el código.
// Configurarlo una vez con:  firebase functions:secrets:set MP_ACCESS_TOKEN
const MP_ACCESS_TOKEN = defineSecret('MP_ACCESS_TOKEN');

// Orígenes a los que Mercado Pago puede devolver al cliente después del pago.
const ALLOWED_ORIGINS = [
  'https://arquitecturalibros.vercel.app',
  'https://archi-books.web.app',
  'https://archi-books.firebaseapp.com',
  'http://localhost:5173',
  'http://localhost:4173',
];
const DEFAULT_ORIGIN = ALLOWED_ORIGINS[0];

const MAX_LINES = 50;
const MAX_QTY = 20;

exports.crearPago = onCall({ secrets: [MP_ACCESS_TOKEN] }, async (request) => {
  const items = Array.isArray(request.data?.items) ? request.data.items : [];

  // 1. Validamos el carrito que manda la página: solo IDs y cantidades.
  if (items.length === 0 || items.length > MAX_LINES) {
    throw new HttpsError('invalid-argument', 'El carrito está vacío o es demasiado grande.');
  }
  const lines = items.map((item) => ({
    id: typeof item?.id === 'string' ? item.id : '',
    quantity: Number(item?.quantity),
  }));
  if (lines.some((l) => !l.id || !Number.isInteger(l.quantity) || l.quantity < 1 || l.quantity > MAX_QTY)) {
    throw new HttpsError('invalid-argument', 'Hay un producto o una cantidad inválida en el carrito.');
  }

  // 2. Los precios y títulos salen de Firestore, no del navegador:
  //    así nadie puede modificar la página para pagar menos.
  const db = getFirestore();
  const snaps = await db.getAll(...lines.map((l) => db.collection('books').doc(l.id)));
  const mpItems = snaps.map((snap, i) => {
    const book = snap.data();
    const price = Number(book?.price);
    if (!snap.exists || !Number.isFinite(price) || price <= 0) {
      throw new HttpsError('failed-precondition', 'Uno de los libros ya no está disponible.');
    }
    return {
      id: snap.id,
      title: String(book.title || 'Libro').slice(0, 250),
      unit_price: price,
      quantity: lines[i].quantity,
      currency_id: 'ARS',
    };
  });

  // 3. Mercado Pago devuelve al cliente a /success del mismo sitio desde donde compró.
  const origin = request.rawRequest?.headers?.origin;
  const site = ALLOWED_ORIGINS.includes(origin) ? origin : DEFAULT_ORIGIN;
  const back = `${site}/success`;

  try {
    const client = new MercadoPagoConfig({ accessToken: MP_ACCESS_TOKEN.value() });
    const result = await new Preference(client).create({
      body: {
        items: mpItems,
        back_urls: { success: back, failure: back, pending: back },
        // auto_return solo se acepta con URLs https (no en localhost)
        ...(back.startsWith('https://') && { auto_return: 'approved' }),
        statement_descriptor: 'ARCHI-BOOKS',
      },
    });
    return { url: result.init_point };
  } catch (error) {
    console.error('Error al crear preferencia:', error);
    throw new HttpsError('internal', 'No se pudo crear el pago.');
  }
});
