import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { LogoMarquee } from "@/components/logo-marquee"
import Script from "next/script"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Book a Free CRO Strategy Call | Cromize - Conversion Rate Optimization Experts",
  description:
    "Schedule your free 30-minute CRO strategy call with Cromize. Get expert conversion rate optimization advice for your Shopify store. Discover how to boost conversions by 30-50% with proven strategies.",
  keywords: [
    "book CRO call",
    "free conversion audit",
    "CRO strategy call",
    "conversion rate optimization consultation",
    "Shopify CRO expert",
    "ecommerce optimization call",
    "free CRO consultation",
    "conversion optimization meeting",
    "CRO strategy session",
    "Shopify conversion expert call",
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
    url: "https://cromize.com/call",
    title: "Book a Free CRO Strategy Call | Cromize - Conversion Optimization Experts",
    description:
      "Schedule your free 30-minute CRO strategy call with Cromize. Get expert conversion rate optimization advice and discover how to boost your Shopify store conversions by 30-50%.",
    siteName: "Cromize",
    images: [
      {
        url: "/cromize-call-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Book a Free CRO Strategy Call with Cromize - Conversion Rate Optimization Experts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Free CRO Strategy Call | Cromize - Conversion Optimization Experts",
    description:
      "Schedule your free 30-minute CRO strategy call with Cromize. Get expert conversion rate optimization advice for your Shopify store.",
    images: ["/cromize-call-og-image.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/call",
  },
  other: {
    "article:author": "Cromize Team",
    "article:publisher": "https://cromize.com",
  },
}

export default function CallPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/call",
    name: "Book a Free CRO Strategy Call - Cromize",
    description:
      "Schedule a free 30-minute CRO strategy call with Cromize. Get expert conversion rate optimization consultation for your Shopify store and discover proven strategies to boost conversions.",
    url: "https://cromize.com/call",
    mainEntity: {
      "@type": "Organization",
      name: "Cromize",
      url: "https://cromize.com",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Service",
        availableLanguage: "English",
        areaServed: "Worldwide",
      },
      sameAs: [
        "https://x.com/cromizeco",
        "https://www.instagram.com/cromize_",
        "https://www.linkedin.com/company/cromize/",
        "http://youtube.com/@cromize",
      ],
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
          name: "Book a Call",
          item: "https://cromize.com/call",
        },
      ],
    },
  }

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Free CRO Strategy Call",
    description:
      "Free 30-minute conversion rate optimization strategy call for Shopify and ecommerce stores. Get expert CRO advice and actionable recommendations.",
    provider: {
      "@type": "Organization",
      name: "Cromize",
      url: "https://cromize.com",
    },
    serviceType: "Conversion Rate Optimization Consultation",
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free 30-minute CRO strategy consultation",
      availability: "https://schema.org/InStock",
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />

        {/* Hero Section */}
        <section className="py-16 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
                Book Your Free CRO Strategy Call
              </h1>
              <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-pretty">
                Schedule a 30-minute consultation to discover how we can boost your conversion rates by 30-50%. Get
                actionable insights and a custom CRO roadmap for your Shopify store.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/cromize/30min?primary_color=1a1a1a&hide_gdpr_banner=1&hide_event_type_details=1&embed_type=Inline&embed_domain=cromize.com"
                style={{
                  minWidth: "320px",
                  height: "700px",
                  border: "none",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              />
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <LogoMarquee />

        {/* Bottom CTA */}
        <section className="py-16 bg-gradient-to-r from-gray-900 to-black border-t border-gray-800">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Prefer to Connect Another Way?</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Want to reach out via contact form or email instead? We're here to help however works best for you.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#fcb218] hover:bg-[#fcb218]/90 text-black font-semibold px-8 py-4 rounded-xl transition-colors duration-300"
            >
              Contact Us Instead →
            </Link>
          </div>
        </section>

        <AppverseFooter />
      </main>

      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" />

      {/* JSON-LD structured data */}
      <Script
        id="call-page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />

      <Script
        id="call-service-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceStructuredData),
        }}
      />
    </>
  )
}
