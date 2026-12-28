// Catch-all: con múltiples root layouts, el not-found global necesita una
// ruta que capture cualquier path desconocido y dispare notFound().
import { notFound } from 'next/navigation';
import { notFoundMetadata } from '@/lib/seo/metadata';

// También aquí, no solo en not-found.tsx: el HTML usa la de not-found, pero el
// payload de hidratación usa la de esta página y repondría la de la home.
export const metadata = notFoundMetadata('es');

export default function CatchAll() {
    notFound();
}
