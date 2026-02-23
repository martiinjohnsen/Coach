import { Inter, Oswald } from 'next/font/google';
import './stilfiler/globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
});

export const metadata = {
  title: 'Smeby Gym - Personlig Trener',
  description: 'Profesjonell coaching og personlig trening.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="no">
      <body
        className={`${inter.variable} ${oswald.variable}`}
        style={{
          margin: 0,
          padding: 0,
          fontFamily: 'var(--font-inter), system-ui, -apple-system, sans-serif',
          overflowX: 'hidden',
        }}
      >
        {children}
      </body>
    </html>
  );
}
