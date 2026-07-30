import type { Metadata } from 'next';
import { Roboto, Roboto_Condensed, Work_Sans } from 'next/font/google';
import { brand } from '@/data/site';
import './globals.css';

const workSans = Work_Sans({ subsets: ['latin-ext'], variable: '--font-work-sans', display: 'swap' });
const roboto = Roboto({ subsets: ['latin-ext'], weight: ['400', '500', '700'], variable: '--font-roboto', display: 'swap' });
const robotoCondensed = Roboto_Condensed({
  subsets: ['latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-roboto-condensed',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rüştüler İnşaat & Gayrimenkul — Sapanca & Kırkpınar Villa, Arsa, Yatırım',
  description:
    'Sapanca ve Kırkpınar’da göl manzaralı satılık villa, kiralık villa, imarlı arsa ve yatırım portföyü. Tapu ve imar kontrolü tamamlanmış 37 aktif ilan, yerinde danışmanlık.',
  keywords: [
    'Sapanca satılık villa',
    'Kırkpınar villa',
    'Sapanca kiralık villa',
    'Sapanca imarlı arsa',
    'Sapanca emlak',
    'Sakarya gayrimenkul',
  ],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: brand.legalName,
    title: 'Sapanca & Kırkpınar’da göl manzaralı yaşamın doğru adresi',
    description:
      'Göl manzaralı satılık ve kiralık villalar, imarlı arsalar ve yatırım fırsatları. Kırkpınar’daki ofisimizden yerinde danışmanlık.',
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RealEstateAgent',
      '@id': '#agency',
      name: brand.legalName,
      description: brand.tagline,
      telephone: ['+902645922489', '+905327687293'],
      email: brand.email,
      areaServed: [
        { '@type': 'Place', name: 'Sapanca, Sakarya' },
        { '@type': 'Place', name: 'Kırkpınar, Sapanca' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Hasanpaşa Mah. İstasyon Cad. No: 8a',
        addressLocality: 'Sapanca',
        addressRegion: 'Sakarya',
        addressCountry: 'TR',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
      knowsLanguage: ['tr'],
    },
    {
      '@type': 'WebSite',
      name: brand.legalName,
      inLanguage: 'tr-TR',
      publisher: { '@id': '#agency' },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${workSans.variable} ${roboto.variable} ${robotoCondensed.variable}`}>
      <body>
        <a
          href="#portfoy"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-900"
        >
          İçeriğe geç
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
