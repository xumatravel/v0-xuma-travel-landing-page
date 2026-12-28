import type { Metadata, Viewport } from 'next'
import { Montserrat, Open_Sans } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from '@/components/providers'
import './globals.css'
import { OrigenTrafico } from '@/components/origen-trafico'

// Google Ads & Google Tag Configuration
const GOOGLE_ADS_ID = 'AW-18149304102'
const GOOGLE_TAG_ID = 'GT-57899HWW'

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: '--font-montserrat',
  display: 'swap',
});

const openSans = Open_Sans({ 
  subsets: ["latin"],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.xuma.com.ar'),
  title: 'XUMA TRAVEL | Traslados a Las Leñas y viajes en Mendoza',
  description: 'Transporte oficial de Las Leñas desde hace más de 20 años y empresa familiar de San Rafael desde 1986. Traslados privados y compartidos, paquetes de ski, bodegas y aeropuerto en Mendoza.',
  keywords: 'traslados Las Leñas, transfer Las Leñas, paquetes ski Las Leñas, traslados Mendoza, bodegas Valle de Uco, transfer aeropuerto Mendoza, San Rafael, Malargüe',
  applicationName: 'XUMA TRAVEL',
  authors: [{ name: 'XUMA TRAVEL', url: 'https://www.xuma.com.ar' }],
  creator: 'XUMA TRAVEL',
  publisher: 'XUMA TRAVEL',
  appleWebApp: { title: 'XUMA TRAVEL' },
  openGraph: {
    siteName: 'XUMA TRAVEL',
    url: 'https://www.xuma.com.ar',
    title: 'XUMA TRAVEL | Traslados a Las Leñas y viajes en Mendoza',
    description: 'Transporte oficial de Las Leñas. Traslados, paquetes de ski y viajes en Mendoza.',
    type: 'website',
    locale: 'es_AR',
    alternateLocale: ['pt_BR', 'en_US'],
    images: [{ url: '/og-xuma.jpg', width: 1200, height: 630, alt: 'Camioneta de XUMA Travel frente a la cordillera de Mendoza' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-xuma.jpg'] },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${openSans.variable}`}>
      <head>
        {/* Nombre del sitio para Google ("XUMA TRAVEL" y no "Vercel") */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'XUMA TRAVEL',
                alternateName: ['XUMA', 'Xuma Travel'],
                url: 'https://www.xuma.com.ar/',
              },
              {
                '@context': 'https://schema.org',
                '@type': 'TravelAgency',
                name: 'XUMA TRAVEL',
                url: 'https://www.xuma.com.ar/',
                logo: 'https://www.xuma.com.ar/icon-512.png',
                image: 'https://www.xuma.com.ar/images/hero-mountains.jpg',
                address: { '@type': 'PostalAddress', addressRegion: 'Mendoza', addressCountry: 'AR' },
                areaServed: ['Mendoza', 'San Rafael', 'Malargüe', 'Las Leñas'],
              },
            ]),
          }}
        />
        {/* Google Tag (gtag.js) - Google Ads & Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            // Google Tag Configuration
            gtag('config', '${GOOGLE_TAG_ID}');
            
            // Google Ads Configuration
            gtag('config', '${GOOGLE_ADS_ID}');

            // ============================================
            // CONVERSIONES DE GOOGLE ADS
            // ============================================
            // Para agregar una conversión, usa el siguiente código en el evento correspondiente:
            //
            // gtag('event', 'conversion', {
            //   'send_to': '${GOOGLE_ADS_ID}/CONVERSION_LABEL',
            //   'value': 1.0,
            //   'currency': 'ARS'
            // });
            //
            // Ejemplo para conversión de formulario de cotización:
            // gtag('event', 'conversion', {
            //   'send_to': '${GOOGLE_ADS_ID}/formulario_cotizacion',
            // });
            // ============================================
          `}
        </Script>
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
        <OrigenTrafico />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
