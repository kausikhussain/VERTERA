import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'THE GRAND HOTEL | Architectural 3D Hospitality & Suite Reservations',
  description:
    'Explore a seven-level coastal sanctuary in real-time interactive 3D — floor cutaways, walkways, suites, connected stone baths, infinity pool, dining pavilions, and instant reservations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-[#d6b26e] selection:text-[#17120c]">
        {children}
      </body>
    </html>
  );
}
