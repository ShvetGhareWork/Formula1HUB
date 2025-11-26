import './globals.css';
import { Inter, Racing_Sans_One } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const racingSans = Racing_Sans_One({ 
  weight: '400',
  subsets: ['latin'], 
  variable: '--font-racing' 
});

export const metadata = {
  title: 'F1Hub - Formula 1 Analytics & Historical Data',
  description: 'Comprehensive Formula 1 statistics, race analytics, driver profiles, and historical data from 1950 to present.',
  keywords: ['Formula 1', 'F1', 'Racing', 'Statistics', 'Analytics', 'Drivers', 'Constructors'],
  authors: [{ name: 'F1Hub Team' }],
  openGraph: {
    title: 'F1Hub - Formula 1 Analytics Platform',
    description: 'Explore comprehensive F1 data, driver stats, race insights, and historical records.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'F1Hub - Formula 1 Analytics',
    description: 'Comprehensive F1 statistics and race analytics',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${racingSans.variable} antialiased`}>
        <div className="min-h-screen flex flex-col bg-f1-black">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
