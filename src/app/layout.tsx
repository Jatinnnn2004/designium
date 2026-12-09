import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import LoadingIntro from '@/components/LoadingIntro';
import { CmsProvider } from '@/components/CmsProvider';
import { readCmsData } from '@/lib/cms-server';
import { BRAND_DATA } from '@/data/projects';

export const dynamic = 'force-dynamic';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://designium.in'),
  title: {
    default: 'DESIGNIUM — Architecture | Interior Design | Construction | BIM (Delhi NCR)',
    template: '%s | DESIGNIUM'
  },
  description:
    'Award-level architectural design, luxury residential and corporate interiors, construction execution, and BIM solutions based in Delhi NCR, India.',
  keywords: [
    'Designium',
    'Architects Delhi NCR',
    'Interior Design Gurugram',
    'Construction Execution Delhi NCR',
    'BIM Solutions India',
    'Ar. Kuldeep Raghav',
    'Building Facades Architecture',
    'BIM Coordination Delhi'
  ],
  authors: [{ name: 'Ar. Kuldeep Raghav - DESIGNIUM' }],
  creator: 'DESIGNIUM',
  publisher: 'DESIGNIUM',
  icons: {
    icon: [
      { url: '/images/brand/logo-d-mark-dark.png', type: 'image/png', sizes: '64x64' },
      { url: '/favicon.ico' },
    ],
    apple: '/images/brand/d-mark-square-dark.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://designium.in',
    title: 'DESIGNIUM â€” Architecture | Interior Design | Construction | BIM',
    description:
      'Premier multidisciplinary architectural studio in Delhi NCR offering Architecture, Interior Design, Construction, and BIM Solutions under one roof.',
    siteName: 'DESIGNIUM',
    images: [
      {
        url: '/images/hero/hero-dusk-residence.webp',
        width: 1162,
        height: 1280,
        alt: 'DESIGNIUM Luxury Architectural Facade at Dusk'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DESIGNIUM â€” Architecture | Interior Design | Construction | BIM',
    description:
      'Premier multidisciplinary architectural studio in Delhi NCR delivering turnkey residential, corporate, construction, and BIM assignments.',
    images: ['/images/hero/hero-dusk-residence.webp'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialCmsData = readCmsData();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ArchitecturalFirm',
    'name': BRAND_DATA.name,
    'description': BRAND_DATA.description,
    'url': 'https://designium.in',
    'telephone': BRAND_DATA.phones[0].raw,
    'email': BRAND_DATA.email,
    'sameAs': [BRAND_DATA.socials.instagram],
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': BRAND_DATA.address.line1,
      'addressLocality': 'Pandav Nagar, Mayur Vihar Phase 1, East Delhi',
      'addressRegion': 'Delhi NCR',
      'postalCode': BRAND_DATA.address.postalCode,
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': BRAND_DATA.address.lat,
      'longitude': BRAND_DATA.address.lng
    },
    'founder': {
      '@type': 'Person',
      'name': 'Ar. Kuldeep Raghav',
      'jobTitle': 'Principal Architect & Founder'
    },
    'knowsAbout': [
      'Architecture',
      'Interior Design',
      'Construction & Civil Execution',
      'Building Information Modeling (BIM)'
    ],
    'priceRange': 'â‚¹â‚¹â‚¹â‚¹'
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#F7F4F1] text-[#2B2B2B]">
        <CmsProvider initialData={initialCmsData}>
          <LoadingIntro />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </CmsProvider>
      </body>
    </html>
  );
}

