const ars = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

export const price = (value) => ars.format(Number(value) || 0);

// Un nombre de view-transition válido (no puede empezar con dígito).
export const coverName = (id) => `cover-${String(id).replace(/[^a-zA-Z0-9_-]/g, '')}`;

export const pad2 = (n) => String(n).padStart(2, '0');
