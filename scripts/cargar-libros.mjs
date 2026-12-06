// Carga los libros de demostración en Firestore (colección "books").
//
// Uso:
//   npm run cargar-libros -- <ruta-a-la-clave.json>              agrega/actualiza los libros demo
//   npm run cargar-libros -- <ruta-a-la-clave.json> --reemplazar  además borra los libros que no son demo
//
// La clave se descarga en: Consola de Firebase → Configuración del proyecto →
// Cuentas de servicio → "Generar nueva clave privada". Guardala FUERA del proyecto
// y no la compartas: da acceso total a tu Firebase.
//
// Antes de escribir, siempre guarda una copia de los libros actuales en scripts/backup/.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const [keyPath, flag] = process.argv.slice(2);
if (!keyPath) {
  console.error('Falta la ruta a la clave de servicio.\nUso: npm run cargar-libros -- C:/ruta/clave.json [--reemplazar]');
  process.exit(1);
}
const replace = flag === '--reemplazar';

initializeApp({ credential: cert(JSON.parse(readFileSync(keyPath, 'utf8'))) });
const db = getFirestore();
const books = JSON.parse(readFileSync(new URL('./libros-demo.json', import.meta.url), 'utf8'));
const demoIds = new Set(books.map((b) => b.id));

// 1. Copia de seguridad
const current = await db.collection('books').get();
const backupDir = new URL('./backup/', import.meta.url);
mkdirSync(backupDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupFile = new URL(`books-${stamp}.json`, backupDir);
writeFileSync(backupFile, JSON.stringify(current.docs.map((d) => ({ id: d.id, ...d.data() })), null, 2));
console.log(`Copia de seguridad: ${current.size} libros → scripts/backup/books-${stamp}.json`);

// 2. Escritura en lote
const batch = db.batch();
for (const { id, ...data } of books) {
  batch.set(db.collection('books').doc(id), { ...data, img: `/covers/${id}.svg`, demo: true });
}
let removed = 0;
if (replace) {
  for (const doc of current.docs) {
    if (!demoIds.has(doc.id)) {
      batch.delete(doc.ref);
      removed++;
    }
  }
}
await batch.commit();

console.log(`Listo: ${books.length} libros demo cargados${replace ? `, ${removed} libros anteriores borrados` : ''}.`);
process.exit(0);
