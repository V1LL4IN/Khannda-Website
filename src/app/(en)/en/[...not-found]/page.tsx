// Catch-all bajo /en: sin él, /en/loquesea caería al catch-all español.
import { notFound } from 'next/navigation';
import { notFoundMetadata } from '@/lib/seo/metadata';

// También aquí, no solo en not-found.tsx: el HTML usa la de not-found, pero el
// payload de hidratación usa la de esta página y repondría la de la home.
export const metadata = notFoundMetadata('en');

export default function CatchAll() {
    notFound();
}
