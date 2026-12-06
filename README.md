# Archi-Books: plantilla de tienda de libros de arquitectura

Tienda online para librerías y editoriales de arquitectura, con identidad de taller de dibujo: tipografía gigante animada, navegación con forma de regla T, cajetín de plano, lámpara de arquitecto, plomada como indicador de scroll e instrumentos de dibujo.

**Demo:** https://arquitecturalibros.vercel.app

## Qué incluye

- **Portada animada:** "ARQUITECTURA" en tipografía variable que se estira con el mouse y se separa al hacer scroll, con una cota que mide la palabra en vivo.
- **Catálogo:** búsqueda por título o autor, filtros por categoría y orden por precio o título.
- **Ficha de libro:** descripción, ficha técnica, libros relacionados y transición animada de la tapa.
- **Carrito:** panel lateral que se guarda aunque se recargue la página, y confirmación de pedido.
- **Páginas:** Nosotros, confirmación de pedido y 404.
- **Diseño adaptable:** pensado primero para celular. Accesible y respeta "reducir movimiento".
- **Liviana:** sin servicios externos ni librerías de animación; unos 85 KB comprimidos.

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # versión final en dist/
```

## Personalizar

| Qué | Dónde |
| --- | --- |
| Libros (título, autor, categoría, precio, año, páginas, descripción) | `src/data/libros.json` |
| Tapas | `public/covers/<id>.svg` (o JPG/PNG: ver `src/data/books.js`) |
| Tapas ilustradas de muestra | `npm run generar-tapas` |
| Colores y tipografías | Variables al inicio de `src/index.css` |
| Textos de portada, manifiesto y beneficios | `src/pages/Home.jsx` |
| Nosotros y confirmación de pedido | `src/pages/Static.jsx` |
| Contacto, redes y medios de pago | `src/components/Chrome.jsx` y `src/components/CartDrawer.jsx` |
| Favicon e imagen para redes | `public/favicon.svg`, `public/og-image.jpg` |

**Pasarela de pago:** el botón "Finalizar compra" está en `src/components/CartDrawer.jsx` (función `checkout`). Ahí se conecta Mercado Pago, Stripe, un pedido por WhatsApp o lo que use cada tienda.

Los libros, autores y tapas de la demo son ficticios.

---

Diseño y desarrollo: Gabriela Edwin.
