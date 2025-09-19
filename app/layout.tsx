import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Sora, DM_Sans } from "next/font/google"
import Script from "next/script"
// import Plasma from "@/components/plasma"

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Cromize | #1 CRO Agency for Shopify & Ecommerce Stores - Boost Conversions by 47%",
  description:
    "Increase your Shopify store conversions by 30-50% with Cromize's proven CRO strategies. Expert conversion rate optimization, A/B testing, and landing page design for 6-8 figure ecommerce brands. Get your free CRO audit today.",
  generator: "Next.js",
  applicationName: "Cromize CRO Agency",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Shopify CRO agency",
    "conversion rate optimization",
    "ecommerce CRO",
    "Shopify conversion optimization",
    "landing page design Shopify",
    "A/B testing ecommerce",
    "Shopify store optimization",
    "ecommerce conversion agency",
    "DTC CRO services",
    "Shopify Plus optimization",
    "conversion audit",
    "ecommerce growth agency",
    "Shopify marketing optimization",
    "checkout optimization",
    "product page optimization",
  ].join(", "),
  authors: [{ name: "Cromize CRO Team" }],
  creator: "Cromize",
  publisher: "Cromize",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://cromize.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Cromize | #1 CRO Agency for Shopify & Ecommerce - Boost Conversions by 47%",
    description:
      "Increase your Shopify store conversions by 30-50% with Cromize's proven CRO strategies. Expert conversion rate optimization for 6-8 figure ecommerce brands.",
    url: "https://cromize.com",
    siteName: "Cromize",
    images: [
      {
        url: "/cromize-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize CRO Agency - Boost Your Shopify Conversions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cromize | #1 CRO Agency for Shopify & Ecommerce - Boost Conversions by 47%",
    description:
      "Increase your Shopify store conversions by 30-50% with Cromize's proven CRO strategies. Expert conversion rate optimization for 6-8 figure ecommerce brands.",
    images: ["/cromize-og-image.jpg"],
    creator: "@cromizeco",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "business",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <head>
        <link
          rel="preload"
          href="/fonts/Sora.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/fonts/DMSans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          fetchPriority="high"
        />

        {/* Additional SEO meta tags */}
        <meta name="theme-color" content="#fcb218" />
        <meta name="color-scheme" content="dark" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />

        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//wa.link" />

        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-M67CD32J');`}
        </Script>

        {/* Google Analytics (deferred) */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-W6LV22900R" strategy="lazyOnload" />
        <Script id="gtag-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-W6LV22900R');
          `}
        </Script>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M67CD32J"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <div className="fixed inset-0 z-0 bg-black">
          <div
            className="w-full h-full opacity-40"
            style={{
              background: `radial-gradient(ellipse at center, #FCB21820 0%, transparent 70%)`,
            }}
          />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
