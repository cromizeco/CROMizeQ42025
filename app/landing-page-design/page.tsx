import { SiteHeader } from "@/components/site-header"
import { LandingHero } from "@/components/landing-hero"
import { LandingFAQ } from "@/components/landing-faq"
import { AppverseFooter } from "@/components/appverse-footer"
import { LandingCredibility } from "@/components/landing-credibility"
import { LandingOffering } from "@/components/landing-offering"
import { LandingFunnelTabs } from "@/components/landing-funnel-tabs"
import { LandingBrandShowcase } from "@/components/landing-brand-showcase"
import { LandingPricingSimple } from "@/components/landing-pricing-simple"
import { LandingComparisonTable } from "@/components/landing-comparison-table"
import { LandingCaseStudiesCharts } from "@/components/landing-case-studies-charts"
import { LandingPageReviews } from "@/components/landing-page-reviews"
import { LandingPageProcess } from "@/components/landing-page-process"
import Script from "next/script"
import type { Metadata } from "next"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Landing Page Design for Shopify & Ecommerce | Cromize",
  description:
    "Custom-built landing pages that turn ad clicks into actual sales. Strategy, copy, design, and dev — all done in 6 days. Boost your conversion rates with high-converting landing pages.",
  keywords: [
    "landing page design",
    "Shopify landing pages",
    "ecommerce landing page",
    "conversion landing page",
    "custom landing page design",
    "landing page optimization",
    "high converting landing pages",
    "landing page development",
    "DTC landing pages",
  ],
  authors: [{ name: "Cromize Design Team", url: "https://cromize.com" }],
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
    url: "https://cromize.com/landing-page-design",
    title: "Landing Page Design for Shopify & Ecommerce | Cromize",
    description:
      "Custom-built landing pages that turn ad clicks into actual sales. Strategy, copy, design, and dev — all done in 6 days.",
    siteName: "Cromize",
    images: [
      {
        url: "/cromize-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize Landing Page Design Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landing Page Design for Shopify & Ecommerce | Cromize",
    description:
      "Custom-built landing pages that turn ad clicks into actual sales. Strategy, copy, design, and dev — all done in 6 days.",
    images: ["/cromize-og-image.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/landing-page-design",
  },
}

export default function LandingPageDesignPage() {
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://cromize.com/landing-page-design#pricing",
    name: "Landing Page Design Service",
    description:
      "Custom landing page design and development for Shopify stores - Strategy, copy, design, and dev in 6 days",
    url: "https://cromize.com/landing-page-design#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "Landing Page Design for Ecommerce",
      description: "Professional landing page design service with strategy, copy, design, and development",
      offers: [
        {
          "@type": "Offer",
          name: "One-Page Landing Funnel",
          price: "2833",
          priceCurrency: "USD",
          description: "Strategy + Copy + Design + Development",
        },
      ],
    },
  }

  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/landing-page-design",
    name: "Landing Page Design for Shopify & Ecommerce | Cromize",
    description:
      "Custom-built landing pages that turn ad clicks into actual sales. Strategy, copy, design, and dev — all done in 6 days.",
    url: "https://cromize.com/landing-page-design",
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
        "@id": "https://cromize.com/landing-page-design#pricing",
        name: "Landing Page Design Service Section",
        url: "https://cromize.com/landing-page-design#pricing",
      },
    ],
  }

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Landing Page Design Service",
    description:
      "Custom landing page design and development for Shopify and ecommerce stores with strategy, copywriting, design, and development",
    provider: {
      "@type": "Organization",
      name: "Cromize",
      url: "https://cromize.com",
    },
    serviceType: "Web Design and Development",
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      name: "One-Page Landing Funnel",
      description: "Complete landing page solution including strategy, copy, design, and development",
      price: "2833",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: "2024-01-01",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Landing Page Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landing Page Strategy",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landing Page Copywriting",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landing Page Design",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Landing Page Development",
          },
        },
      ],
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <LandingHero />
        <LandingCredibility />
        <LandingOffering />
        <LandingPageProcess />
        <LandingFunnelTabs />
        <LandingBrandShowcase />
        <LandingPageReviews />
        <LandingCaseStudiesCharts />
        <LandingPricingSimple />
        <LandingComparisonTable />
        <LandingFAQ />
        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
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
