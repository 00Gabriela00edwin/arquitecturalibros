// Catálogo de la tienda.
// Para usar la plantilla con libros reales, editá src/data/libros.json:
//   id, title, author, category, price, year, pages, desc
// y poné cada tapa en public/covers/<id>.svg (o .jpg/.png cambiando la extensión abajo).
// Las tapas ilustradas de muestra se regeneran con: npm run generar-tapas
import data from './libros.json';

export const books = data.map((b) => ({ ...b, img: b.img ?? `/covers/${b.id}.svg` }));
