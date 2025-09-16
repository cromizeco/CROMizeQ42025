import { SiteHeader } from "@/components/site-header"
import { OngoingCROHero } from "@/components/ongoing-cro-hero"
import { OngoingCROFeatures } from "@/components/ongoing-cro-features"
import { LogoMarquee } from "@/components/logo-marquee"
import { OngoingCROPricing } from "@/components/ongoing-cro-pricing"
import { Reviews } from "@/components/reviews"
import { OngoingCROFAQ } from "@/components/ongoing-cro-faq"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"
import type { Metadata } from "next"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Ongoing CRO Services for Ecommerce | Monthly Conversion Optimization | Cromize",
  description:
    "Continuous conversion rate optimization services for ecommerce stores. Monthly A/B testing, performance monitoring, and conversion improvements for sustained 20-40% growth.",
  keywords: [
    "ongoing CRO services",
    "monthly conversion optimization",
    "continuous A/B testing",
    "ecommerce CRO retainer",
    "Shopify ongoing optimization",
    "monthly CRO services",
    "conversion rate improvement",
    "ecommerce growth optimization",
  ],
  authors: [{ name: "Cromize CRO Team", url: "https://cromize.com" }],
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
    url: "https://cromize.com/ongoing-cro",
    title: "Ongoing CRO Services for Ecommerce | Monthly Conversion Optimization",
    description:
      "Continuous conversion rate optimization services with monthly A/B testing and performance monitoring for sustained growth.",
    siteName: "Cromize",
    images: [
      {
        url: "/ongoing-cro-og.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize Ongoing CRO Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ongoing CRO Services for Ecommerce | Monthly Conversion Optimization",
    description: "Continuous conversion rate optimization services with monthly A/B testing for sustained growth.",
    images: ["/ongoing-cro-og.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/ongoing-cro",
  },
}

export default function OngoingCROPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/ongoing-cro",
    name: "Ongoing CRO Services for Ecommerce | Cromize",
    description:
      "Continuous conversion rate optimization services for ecommerce stores. Monthly A/B testing, performance monitoring, and conversion improvements for sustained growth.",
    url: "https://cromize.com/ongoing-cro",
    mainEntity: {
      "@type": "Service",
      name: "Ongoing CRO Services",
      description: "Continuous conversion rate optimization with monthly testing and improvements",
      provider: {
        "@type": "Organization",
        name: "Cromize",
        url: "https://cromize.com",
        sameAs: [
          "https://x.com/cromizeco",
          "https://www.instagram.com/cromize_",
          "https://www.linkedin.com/company/cromize/",
          "http://youtube.com/@cromize",
        ],
      },
      serviceType: "Conversion Rate Optimization",
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Ongoing CRO Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Monthly A/B Testing",
              description: "Continuous split testing to improve conversion rates",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Performance Monitoring",
              description: "Real-time tracking and optimization of key metrics",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Conversion Audits",
              description: "Regular audits to identify new optimization opportunities",
            },
          },
        ],
      },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://cromize.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Ongoing CRO",
          item: "https://cromize.com/ongoing-cro",
        },
      ],
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".feature-title"],
    },
  }

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What's included in ongoing CRO services?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our ongoing CRO includes monthly A/B testing, conversion audits, performance monitoring, optimization recommendations, and detailed reporting. We continuously test and improve your store's conversion rate.",
        },
      },
      {
        "@type": "Question",
        name: "How often do you run A/B tests?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We typically run 2-4 A/B tests per month, depending on your traffic volume and testing goals. Each test runs for statistical significance before implementing winning variations.",
        },
      },
      {
        "@type": "Question",
        name: "What results can I expect from ongoing CRO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most clients see 15-30% conversion rate improvements within the first 3 months, with continued growth over time. Results vary based on current performance and optimization opportunities.",
        },
      },
      {
        "@type": "Question",
        name: "How do you measure ongoing CRO success?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We track conversion rate improvements, revenue per visitor, average order value, cart abandonment rates, and overall ROI. Monthly reports show detailed performance metrics and test results.",
        },
      },
      {
        "@type": "Question",
        name: "Can ongoing CRO work with seasonal businesses?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we adapt our testing schedule and strategies to account for seasonal fluctuations, ensuring optimal performance during peak and off-peak periods.",
        },
      },
    ],
  }

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ongoing Conversion Rate Optimization",
    description:
      "Monthly CRO services including A/B testing, performance monitoring, and continuous optimization for ecommerce stores",
    provider: {
      "@type": "Organization",
      name: "Cromize",
      url: "https://cromize.com",
    },
    serviceType: "Digital Marketing",
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      name: "Monthly CRO Retainer",
      description: "Ongoing conversion rate optimization with monthly testing and improvements",
      price: "2997",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: "2024-01-01",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <OngoingCROHero />
        <OngoingCROFeatures />
        <LogoMarquee />
        <OngoingCROPricing />
        <Reviews />
        <OngoingCROFAQ />
        <AppverseFooter />
      </main>

      <Script
        id="service-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceStructuredData),
        }}
      />

      <Script
        id="ongoing-cro-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />

      <Script
        id="ongoing-cro-faq-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
    </>
  )
}
