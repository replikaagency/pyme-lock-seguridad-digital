import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], display: 'swap' });

export const metadata = {
  title: 'Pyme Lock | Evaluación Ejecutiva de Ciberseguridad',
  description: 'Entiende tu nivel de exposición frente a ciberriesgos en menos de 60 segundos con auditorías externas y verificación interna.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={outfit.className}>{children}</body>
    </html>
  );
}
