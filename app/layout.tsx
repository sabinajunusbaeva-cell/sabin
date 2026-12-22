import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Тихая гавань — книга', description: 'Цифровая книга о пути домой и тихих переменах.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
