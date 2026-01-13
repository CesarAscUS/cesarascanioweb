import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MatrixRain from '@/components/ui/MatrixRain';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cesar Ascanio | Automatización IA & Desarrollo Web-App',
  description: 'Especialista en Automatización de Procesos con IA, n8n, Python y Desarrollo de Aplicaciones Web escalables.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>
        <MatrixRain />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
