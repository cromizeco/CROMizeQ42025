import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "FAQ - Conversion Rate Optimization Questions | Cromize CRO Agency",
  description:
    "Get answers to frequently asked questions about CRO services, Shopify optimization, A/B testing, and conversion rate improvement strategies from Cromize experts.",
  keywords: [
    "CRO FAQ",
    "conversion rate optimization questions",
    "Shopify CRO FAQ",
    "ecommerce optimization questions",
    "A/B testing FAQ",
    "conversion optimization help",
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
    url: "https://cromize.com/faq",
    title: "FAQ - Conversion Rate Optimization Questions | Cromize",
    description:
      "Get answers to frequently asked questions about CRO services and conversion rate optimization strategies.",
    siteName: "Cromize",
    images: [
      {
        url: "/faq-og.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize CRO FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ - Conversion Rate Optimization Questions | Cromize",
    description: "Get answers to frequently asked questions about CRO services and conversion optimization.",
    images: ["/faq-og.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/faq",
  },
}

export default function FAQPage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://cromize.com/faq",
    name: "Conversion Rate Optimization FAQ",
    description: "Frequently asked questions about CRO services, Shopify optimization, and conversion rate improvement",
    url: "https://cromize.com/faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is conversion rate optimization (CRO)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Conversion rate optimization (CRO) is the systematic process of increasing the percentage of website visitors who complete a desired action, such as making a purchase, signing up for a newsletter, or filling out a form. It involves analyzing user behavior, testing different elements, and making data-driven improvements to boost conversions.",
        },
      },
      {
        "@type": "Question",
        name: "How much can CRO improve my conversion rates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our clients typically see 20-40% improvements in conversion rates within the first 3-6 months. Results vary based on your current conversion rate, industry, and the optimization strategies implemented. Some clients have achieved even higher improvements of 50-100% or more.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to see CRO results?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Initial improvements can often be seen within 2-4 weeks of implementing basic optimizations. However, significant and sustained results typically take 3-6 months as we run comprehensive A/B tests and gather sufficient data to make informed decisions.",
        },
      },
      {
        "@type": "Question",
        name: "Do you specialize in Shopify CRO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we specialize in Shopify conversion rate optimization. Our team has deep expertise in Shopify's platform, themes, and apps, allowing us to implement platform-specific optimizations that maximize your store's conversion potential.",
        },
      },
      {
        "@type": "Question",
        name: "What's included in a CRO audit?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our comprehensive CRO audit includes: conversion funnel analysis, user experience review, technical performance assessment, competitor analysis, mobile optimization review, checkout process evaluation, and a prioritized list of actionable recommendations with expected impact estimates.",
        },
      },
      {
        "@type": "Question",
        name: "How do you measure CRO success?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We measure success through key metrics including conversion rate improvements, revenue per visitor increases, average order value changes, cart abandonment rate reductions, and overall ROI. We provide detailed monthly reports showing progress and performance data.",
        },
      },
      {
        "@type": "Question",
        name: "Can you work with our existing analytics setup?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. We work with Google Analytics, Shopify Analytics, and other tracking tools you may already have in place. We can also recommend and implement additional tracking solutions if needed to better measure conversion performance.",
        },
      },
      {
        "@type": "Question",
        name: "What types of A/B tests do you run?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We run various types of A/B tests including: homepage optimization, product page improvements, checkout flow optimization, pricing and offer testing, email capture optimization, mobile experience improvements, and landing page variations.",
        },
      },
      {
        "@type": "Question",
        name: "Do you provide ongoing CRO services?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we offer ongoing CRO services that include continuous testing, monthly optimization implementations, performance monitoring, quarterly strategy reviews, and regular reporting. Ongoing optimization typically yields the best long-term results.",
        },
      },
      {
        "@type": "Question",
        name: "How do we get started with CRO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Getting started is easy. Contact us for a free consultation where we'll discuss your goals, review your current performance, and recommend the best CRO approach for your business. We can begin with an audit or jump straight into optimization based on your needs.",
        },
      },
    ],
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
          name: "FAQ",
          item: "https://cromize.com/faq",
        },
      ],
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".faq-question"],
    },
  }

  return (
    <>
      <SiteHeader />
      <section className="bg-[#0a0a0a] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-10 shadow-xl">
              <div className="relative space-y-12">
                <header className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight text-lime-300">Frequently Asked Questions</h1>
                  <p className="text-neutral-400 text-lg">
                    Answers to common questions about conversion rate optimization, CRO services, and how we help
                    ecommerce brands boost their conversions.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    1. What is conversion rate optimization (CRO)?
                  </h2>
                  <p className="text-neutral-300">
                    Conversion rate optimization (CRO) is the systematic process of increasing the percentage of website
                    visitors who complete a desired action, such as making a purchase, signing up for a newsletter, or
                    filling out a form. It involves analyzing user behavior, testing different elements, and making
                    data-driven improvements to boost conversions.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    2. How much can CRO improve my conversion rates?
                  </h2>
                  <p className="text-neutral-300">
                    Our clients typically see 20-40% improvements in conversion rates within the first 3-6 months.
                    Results vary based on your current conversion rate, industry, and the optimization strategies
                    implemented. Some clients have achieved even higher improvements of 50-100% or more.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    3. How long does it take to see CRO results?
                  </h2>
                  <p className="text-neutral-300">
                    Initial improvements can often be seen within 2-4 weeks of implementing basic optimizations.
                    However, significant and sustained results typically take 3-6 months as we run comprehensive A/B
                    tests and gather sufficient data to make informed decisions.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    4. Do you specialize in Shopify CRO?
                  </h2>
                  <p className="text-neutral-300">
                    Yes, we specialize in Shopify conversion rate optimization. Our team has deep expertise in Shopify's
                    platform, themes, and apps, allowing us to implement platform-specific optimizations that maximize
                    your store's conversion potential.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">5. What's included in a CRO audit?</h2>
                  <p className="text-neutral-300">
                    Our comprehensive CRO audit includes: conversion funnel analysis, user experience review, technical
                    performance assessment, competitor analysis, mobile optimization review, checkout process
                    evaluation, and a prioritized list of actionable recommendations with expected impact estimates.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">6. How do you measure CRO success?</h2>
                  <p className="text-neutral-300">
                    We measure success through key metrics including conversion rate improvements, revenue per visitor
                    increases, average order value changes, cart abandonment rate reductions, and overall ROI. We
                    provide detailed monthly reports showing progress and performance data.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    7. Can you work with our existing analytics setup?
                  </h2>
                  <p className="text-neutral-300">
                    Absolutely. We work with Google Analytics, Shopify Analytics, and other tracking tools you may
                    already have in place. We can also recommend and implement additional tracking solutions if needed
                    to better measure conversion performance.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    8. What types of A/B tests do you run?
                  </h2>
                  <p className="text-neutral-300">
                    We run various types of A/B tests including: homepage optimization, product page improvements,
                    checkout flow optimization, pricing and offer testing, email capture optimization, mobile experience
                    improvements, and landing page variations.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    9. Do you provide ongoing CRO services?
                  </h2>
                  <p className="text-neutral-300">
                    Yes, we offer ongoing CRO services that include continuous testing, monthly optimization
                    implementations, performance monitoring, quarterly strategy reviews, and regular reporting. Ongoing
                    optimization typically yields the best long-term results.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white faq-question">
                    10. How do we get started with CRO?
                  </h2>
                  <p className="text-neutral-300">
                    Getting started is easy.{" "}
                    <a href="/contact" className="text-lime-300 underline">
                      Contact us
                    </a>{" "}
                    for a free consultation where we'll discuss your goals, review your current performance, and
                    recommend the best CRO approach for your business. We can begin with an audit or jump straight into
                    optimization based on your needs.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Script
        id="faq-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />

      <AppverseFooter />
    </>
  )
}
