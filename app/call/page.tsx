import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { LogoMarquee } from "@/components/logo-marquee"
import Script from "next/script"
import Link from "next/link"
import Image from "next/image"
import { Twitter, Instagram, Youtube, Linkedin } from "lucide-react"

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
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-6">
                <p className="text-gray-400 text-sm font-medium tracking-wide">TRUSTED BY 180+ BRANDS</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#fcb218] fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
                Book Your Free CRO Call
              </h1>
              <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-pretty">
                Get a 30-minute consultation and discover how to boost your conversions by 30-50%.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div
                className="calendly-inline-widget bg-transparent"
                data-url="https://calendly.com/cromize/30min?primary_color=fcb218&background_color=000000&text_color=ffffff&hide_gdpr_banner=1&hide_event_type_details=1&embed_type=Inline&embed_domain=cromize.com"
                style={{
                  minWidth: "320px",
                  height: "800px",
                  border: "none",
                  borderRadius: "8px",
                  overflow: "hidden",
                  background: "transparent",
                }}
              />
            </div>
          </div>
        </section>

        <LogoMarquee showTitle={false} />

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

        <footer className="border-t border-white/10 pb-8 md:pb-10">
          <div className="container mx-auto px-4 py-10">
            <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
              {/* Brand - 50% width */}
              <div className="space-y-4">
                <div className="flex items-center gap-1.5">
                  <Image
                    src="/cromize-logo.svg"
                    alt="Cromize CRO Agency"
                    width={140}
                    height={28}
                    className="h-7 w-auto"
                  />
                </div>
                <p className="max-w-md text-sm text-neutral-400 font-body leading-relaxed tracking-wide">
                  Expert CRO strategies for Shopify stores and ecommerce brands. Turn more visitors into paying
                  customers with data-driven optimization that delivers measurable results and sustainable growth.
                </p>
              </div>

              {/* Important Pages - 25% width */}
              <div>
                <h5 className="mb-3 text-xs font-button uppercase tracking-widest text-neutral-400">Important Pages</h5>
                <ul className="space-y-2 text-sm text-neutral-300 font-body">
                  {[
                    { name: "Home", href: "/" },
                    { name: "About", href: "/about" },
                    { name: "Contact", href: "/contact" },
                    { name: "Book a Call", href: "/call" },
                    { name: "Landing Page Design", href: "/landing-page-design" },
                    { name: "Shopify Ongoing CRO", href: "/ongoing-cro" },
                    { name: "FAQ", href: "/#faq" },
                    { name: "Reviews", href: "/#reviews" },
                    { name: "Case Studies", href: "/#features" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="hover:text-[#fcb218] transition-colors tracking-wide">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connect - 25% width */}
              <div>
                <h5 className="mb-3 text-xs font-button uppercase tracking-widest text-neutral-400">Connect</h5>
                <ul className="space-y-2 text-sm text-neutral-300 font-body">
                  <li className="flex items-center gap-2">
                    <Twitter className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://x.com/cromizeco"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="hover:text-[#fcb218] transition-colors tracking-wide"
                      aria-label="Follow Cromize on X/Twitter"
                    >
                      X/Twitter
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://www.instagram.com/cromize_"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="hover:text-[#fcb218] transition-colors tracking-wide"
                      aria-label="Follow Cromize on Instagram"
                    >
                      Instagram
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Youtube className="h-4 w-4 text-neutral-400" />
                    <a
                      href="http://youtube.com/@cromize"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="hover:text-[#fcb218] transition-colors tracking-wide"
                      aria-label="Subscribe to Cromize on YouTube"
                    >
                      YouTube
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://www.linkedin.com/company/cromize/"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="hover:text-[#fcb218] transition-colors tracking-wide"
                      aria-label="Connect with Cromize on LinkedIn"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row font-body">
              <p>
                © 2025 —{" "}
                <Link href="/" className="hover:text-[#fcb218] transition-colors tracking-wide">
                  CROMIZE
                </Link>
              </p>
              <div className="flex items-center gap-6">
                <Link href="/privacy-policy" className="hover:text-[#fcb218] transition-colors tracking-wide">
                  Privacy Policy
                </Link>
                <Link href="/refund-policy" className="hover:text-[#fcb218] transition-colors tracking-wide">
                  Refund Policy
                </Link>
                <Link href="/terms-of-service" className="hover:text-[#fcb218] transition-colors tracking-wide">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </footer>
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
