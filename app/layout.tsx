import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from '@/components/Header';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Farmer Market - किसान बाज़ार | Connect. Sell. Grow.',
  description: 'A farmer-friendly marketplace for buying and selling agricultural products. Visual-first design for easy navigation. | किसानों के लिए बाज़ार - खरीदें, बेचें, बढ़ें।',
  keywords: 'farmer market, agriculture, किसान बाज़ार, crops, machinery, dairy, fruits, vegetables',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#16a34a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} antialiased`}>
        <LanguageProvider>
          <Header />
          <main>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
