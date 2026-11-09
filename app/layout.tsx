import './globals.css';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
});

const description =
  'Tech Lead con más de 13 años en backend y sistemas distribuidos. Lidero a 5 profesionales Senior sobre más de 10 productos digitales del sector salud, con Node.js, TypeScript, Kafka y AWS.';

export const metadata: Metadata = {
  metadataBase: new URL('https://luisvallejo.netlify.app'),
  title: 'Luis Fernando Vallejo Aguilar - Tech Lead',
  description,
  openGraph: {
    title: 'Luis Fernando Vallejo Aguilar - Tech Lead',
    description,
    url: 'https://luisvallejo.netlify.app',
    siteName: 'Luis Fernando Vallejo Aguilar',
    images: [{ url: '/avatar.jpeg' }],
    locale: 'es_PE',
    type: 'profile',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${poppins.variable}`}>
      <body className={`${poppins.className} antialiased`}>{children}</body>
    </html>
  );
}