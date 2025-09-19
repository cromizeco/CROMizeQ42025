import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LogoMarquee } from "@/components/logo-marquee"
import { Process } from "@/components/process"
import { Comparison } from "@/components/comparison"
import { Pricing } from "@/components/pricing"
import { Reviews } from "@/components/reviews"
import { FAQ } from "@/components/faq"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"
import type { Metadata } from "next"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Cromize | #1 CRO Agency for Shopify & Ecommerce Stores",
  description:
    "Boost your ecommerce conversions with Cromize's expert CRO strategies. Specialized in Shopify CRO, landing page design, and conversion optimization for DTC brands. Get 20-40% more sales.",
  keywords: [
    "CRO agency",
    "conversion rate optimization",
    "Shopify CRO",
    "ecommerce optimization",
    "landing page design",
    "DTC conversion optimization",
    "A/B testing",
    "conversion audit",
    "ecommerce CRO services",
  ],
  authors: [{ name: "Cromize Team", url: "https://cromize.com" }],
  creator: "Cromize",
  publisher: "Cromize",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cromize.com",
    title: "Cromize | #1 CRO Agency for Shopify & Ecommerce Stores",
    description:
      "Boost your ecommerce conversions with Cromize's expert CRO strategies. Get 20-40% more sales with our proven conversion optimization methods.",
    siteName: "Cromize",
    images: [
      {
        url: "/cromize-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize - CRO Agency for Ecommerce",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cromize | #1 CRO Agency for Shopify & Ecommerce Stores",
    description: "Boost your ecommerce conversions with Cromize's expert CRO strategies. Get 20-40% more sales.",
    images: ["/cromize-og-image.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com",
  },
  other: {
    "article:author": "Cromize Team",
    "article:publisher": "https://cromize.com",
  },
}

export default function Page() {
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://cromize.com/#pricing",
    name: "CRO Service Plans",
    description:
      "Conversion Rate Optimization pricing plans - Audit, Strategy, and Premium CRO packages for ecommerce stores",
    url: "https://cromize.com/#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "CRO Services for Ecommerce",
      description: "Professional conversion rate optimization services with three service tiers",
      offers: [
        {
          "@type": "Offer",
          name: "CRO Audit",
          price: "497",
          priceCurrency: "USD",
          description: "Comprehensive conversion audit with actionable recommendations",
        },
        {
          "@type": "Offer",
          name: "CRO Strategy",
          price: "1497",
          priceCurrency: "USD",
          description: "Full CRO implementation with A/B testing and optimization",
        },
        {
          "@type": "Offer",
          name: "Ongoing CRO",
          price: "2997",
          priceCurrency: "USD",
          description: "Continuous optimization with monthly testing and improvements",
        },
      ],
    },
  }

  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/",
    name: "Cromize | CRO Agency for Ecommerce Stores & Shopify",
    description:
      "Boost your ecommerce conversions with Cromize's expert CRO strategies. Specialized in Shopify CRO, landing page design, and conversion optimization for DTC brands.",
    url: "https://cromize.com/",
    mainEntity: {
      "@type": "Organization",
      name: "Cromize",
      url: "https://cromize.com",
      sameAs: [
        "https://twitter.com/cromizeco",
        "https://www.instagram.com/cromize_",
        "https://linkedin.com/company/cromize",
      ],
    },
    hasPart: [
      {
        "@type": "WebPageElement",
        "@id": "https://cromize.com/#pricing",
        name: "CRO Services Section",
        url: "https://cromize.com/#pricing",
      },
    ],
  }

  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cromize",
    url: "https://cromize.com",
    logo: "https://cromize.com/logo.png",
    description: "Leading CRO agency specializing in conversion rate optimization for Shopify and ecommerce stores",
    foundingDate: "2023",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-555-CRO-HELP",
      contactType: "customer service",
      availableLanguage: "English",
    },
    sameAs: [
      "https://twitter.com/cromizeco",
      "https://www.instagram.com/cromize_",
      "https://linkedin.com/company/cromize",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    serviceArea: {
      "@type": "Place",
      name: "Worldwide",
    },
  }

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Cromize",
    url: "https://cromize.com",
    description: "CRO agency for Shopify and ecommerce stores",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://cromize.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Conversion Rate Optimization Services",
    description:
      "Professional CRO services for ecommerce stores including audits, A/B testing, and ongoing optimization",
    provider: {
      "@type": "Organization",
      name: "Cromize",
    },
    serviceType: "Conversion Rate Optimization",
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "CRO Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CRO Audit",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "CRO Strategy",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ongoing CRO",
          },
        },
      ],
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <Hero />
        <Features />
        <LogoMarquee />
        <Process />
        <Pricing />
        <Comparison />
        <Reviews />
        <FAQ />

        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="organization-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />

      <Script
        id="website-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData),
        }}
      />

      <Script
        id="service-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceStructuredData),
        }}
      />

      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
