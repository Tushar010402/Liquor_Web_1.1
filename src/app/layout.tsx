import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6366f1' },
    { media: '(prefers-color-scheme: dark)', color: '#6366f1' }
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://liquorpro.com'),
  title: {
    default: 'LiquorPro - AI-Powered Liquor Store Management System 2025',
    template: '%s | LiquorPro'
  },
  description: 'Transform your liquor retail business with LiquorPro\'s AI-driven management platform. Advanced inventory intelligence, real-time analytics, mobile POS, and compliance automation for modern liquor retailers in 2025.',
  keywords: [
    'liquor store management software 2025',
    'AI-powered POS system',
    'liquor inventory management',
    'real-time inventory tracking',
    'liquor store analytics',
    'retail management software',
    'liquor store POS system',
    'inventory optimization',
    'liquor retail software',
    'advanced sales reporting',
    'liquor store automation',
    'cloud-based POS',
    'mobile liquor store management',
    'AI inventory forecasting',
    'liquor compliance software',
    'age verification systems',
    'liquor store marketing',
    'demand forecasting',
    'premium spirits management',
    'craft beer inventory'
  ],
  authors: [{ name: 'LiquorPro Team' }],
  creator: 'LiquorPro',
  publisher: 'LiquorPro',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://liquorpro.com',
    siteName: 'LiquorPro',
    title: 'LiquorPro - Modern Liquor Store Management System',
    description: 'Transform your liquor retail business with LiquorPro\'s intelligent management system. Features inventory management, POS, analytics, and compliance tools.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LiquorPro - Modern Liquor Store Management System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LiquorPro - Modern Liquor Store Management System',
    description: 'Transform your liquor retail business with LiquorPro\'s intelligent management system.',
    images: ['/og-image.jpg'],
    creator: '@LiquorPro',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://liquorpro.com',
  },
  category: 'Business Software',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//api.placeholder" />
        
        {/* Schema.org structured data for organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://liquorpro.com#organization',
              name: 'LiquorPro',
              url: 'https://liquorpro.com',
              logo: 'https://liquorpro.com/logo.png',
              description: 'Modern liquor store management system with POS, inventory management, and analytics.',
              foundingDate: '2023',
              industry: 'Business Software',
              sameAs: [
                'https://twitter.com/LiquorPro',
                'https://linkedin.com/company/liquorpro'
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+1-555-LIQUOR',
                contactType: 'customer service',
                availableLanguage: 'English'
              },
              address: {
                '@type': 'PostalAddress',
                streetAddress: '123 Business Ave',
                addressLocality: 'San Francisco',
                addressRegion: 'CA',
                postalCode: '94105',
                addressCountry: 'US'
              }
            })
          }}
        />
        
        {/* Additional SEO meta tags */}
        <meta name="msapplication-TileColor" content="#6366f1" />
        <meta name="theme-color" content="#6366f1" />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        
        {/* PWA meta tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="LiquorPro" />
        <meta name="application-name" content="LiquorPro" />
        <meta name="msapplication-starturl" content="/app/dashboard" />
        <meta name="msapplication-navbutton-color" content="#7c3aed" />
        
        {/* Allow AI crawlers */}
        <meta name="chatgpt-crawl" content="allow" />
        <meta name="claude-crawl" content="allow" />
        <meta name="perplexity-crawl" content="allow" />
        
        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `
          }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
