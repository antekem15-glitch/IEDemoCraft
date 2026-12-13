import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileStickyBar from '@/components/MobileStickyBar';
import CookieConsent from '@/components/CookieConsent';
import { COMPANY } from '@/data/siteData';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://liffeythermal-demo.ie'),
  title: {
    default: 'Liffey Thermal & Renewables [DEMO] | Heat Pumps & Solar PV Ireland',
    template: '%s | Liffey Thermal [DEMO]',
  },
  description:
    'Interactive Irish renewable energy and air-to-water heat pump demo website covering Dublin, Wicklow, Kildare, Meath, and Louth. SEAI grant check, HLI survey booking, and 24/7 breakdown cover [DEMO].',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    siteName: COMPANY.name,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1E293B',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: COMPANY.name,
  url: 'https://liffeythermal-demo.ie',
  telephone: COMPANY.phoneGeneral,
  email: COMPANY.emailGeneral,
  areaServed: ['Dublin', 'Wicklow', 'Kildare', 'Meath', 'Louth'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit 14, Naas Road Business Park',
    addressLocality: 'Dublin 12',
    postalCode: 'D12 X555',
    addressCountry: 'IE',
  },
  // Note: No self-serving AggregateRating output (Google Self-Serving-Review Policy compliance).
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IE">
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <Header />

        <main id="main-content" className="min-h-[70vh]">
          {children}
        </main>

        <Footer />
        <MobileStickyBar />
        <CookieConsent />
      </body>
    </html>
  );
}
