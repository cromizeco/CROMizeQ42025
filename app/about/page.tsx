import type { Metadata } from "next"
import Script from "next/script"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About Cromize | Leading CRO Agency for Ecommerce Success",
  description:
    "Learn about Cromize's mission to help ecommerce brands achieve 20-40% conversion rate improvements. Expert CRO team specializing in Shopify optimization and data-driven growth strategies.",
  keywords: [
    "about cromize",
    "CRO agency team",
    "conversion rate optimization experts",
    "ecommerce optimization specialists",
    "Shopify CRO professionals",
    "conversion optimization company",
    "Sambhaw Kashyap",
    "Pictonix founder",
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
    url: "https://cromize.com/about",
    title: "About Cromize | Leading CRO Agency for Ecommerce Success",
    description:
      "Learn about Cromize's mission to help ecommerce brands achieve 20-40% conversion rate improvements through expert CRO strategies.",
    siteName: "Cromize",
    images: [
      {
        url: "/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "About Cromize CRO Agency Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Cromize | Leading CRO Agency for Ecommerce Success",
    description: "Learn about Cromize's mission to help ecommerce brands achieve 20-40% conversion rate improvements.",
    images: ["/about-og.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/about",
  },
}

export default function AboutPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cromize",
    url: "https://cromize.com",
    logo: "https://cromize.com/logo.png",
    description:
      "Cromize is a leading CRO agency specializing in conversion rate optimization for ecommerce stores and Shopify brands worldwide.",
    sameAs: [
      "https://twitter.com/cromizeco",
      "https://www.instagram.com/cromize_",
      "https://linkedin.com/company/cromize",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: "English",
      },
    ],
    areaServed: [
      { "@type": "Place", name: "Worldwide" },
      { "@type": "Place", name: "United States" },
      { "@type": "Place", name: "Canada" },
      { "@type": "Place", name: "United Kingdom" },
      { "@type": "Place", name: "Australia" },
    ],
    foundingDate: "2023",
    numberOfEmployees: "10-50",
    serviceArea: {
      "@type": "Place",
      name: "Worldwide",
    },
    knowsAbout: [
      "Conversion Rate Optimization",
      "Ecommerce Optimization",
      "Shopify CRO",
      "A/B Testing",
      "Landing Page Design",
      "User Experience Optimization",
    ],
    founder: {
      "@type": "Person",
      name: "Sambhaw Kashyap",
      jobTitle: "Founder & CEO",
      description: "Growth strategist and Shopify expert with over 1200+ brands scaled",
    },
  }

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://cromize.com/about",
    name: "About Cromize",
    description:
      "Learn about Cromize's mission, team, and approach to conversion rate optimization for ecommerce success",
    url: "https://cromize.com/about",
    mainEntity: {
      "@type": "Organization",
      name: "Cromize",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".feature-title"],
    },
  }

  return (
    <>
      {/* SEO Schema for Google + LLMs */}
      <Script
        id="organization-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />

      <Script
        id="about-page-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
        }}
      />

      <main className="min-h-[100dvh] text-white">
        <SiteHeader />

        {/* Hero Section */}
        <section className="relative bg-black text-white py-20 px-6 md:px-12 lg:px-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Built for Conversion, Backed by Experience
          </h1>
          <p className="text-lg md:text-xl max-w-4xl mx-auto opacity-90 leading-relaxed text-pretty">
            CROMIZE is a dedicated Conversion Rate Optimization and Landing Page Design agency born out of real-world
            Shopify experience. We help DTC brands fix funnel leaks, scale efficiently, and convert more — without
            wasting money on untested ideas.
          </p>
          <p className="text-base md:text-lg max-w-3xl mx-auto opacity-80 mt-4 text-pretty">
            Founded by Sambhaw Kashyap, a seasoned DTC growth partner and founder of Pictonix and Kashyap LLC, CROMIZE
            is the specialized extension of a proven Shopify legacy.
          </p>
        </section>

        {/* Why CROMIZE Exists */}
        <section className="py-16 bg-neutral-900 text-white px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 feature-title">Why We Built CROMIZE</h2>
              <p className="text-lg opacity-90 mb-6 leading-relaxed">
                After scaling Pictonix into a 5/5 rated full-service Shopify agency serving 1200+ brands across 6 years,
                we saw one clear truth:
              </p>
              <div className="bg-neutral-800 p-6 rounded-lg mb-6">
                <p className="text-xl font-semibold text-[#fcb218] mb-2">
                  💬 Most eCom stores don't need more traffic.
                </p>
                <p className="text-xl font-semibold">They need better landing pages and CRO.</p>
              </div>
              <p className="text-lg opacity-90 mb-6">
                CROMIZE was launched to hyper-focus on what really moves the revenue needle:
              </p>
              <div className="space-y-3">
                {[
                  "Smart landing page strategy",
                  "Conversion-first design",
                  "Deep CRO optimization",
                  "Fast feedback, fast execution",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-[#fcb218]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-white/90">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-lg font-semibold mt-6 text-[#fcb218]">No distractions. No fluff. Just results.</p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-8 rounded-2xl shadow-2xl">
                <h3 className="text-xl font-bold mb-6 text-center text-[#fcb218]">The Conversion Reality</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-red-900/30 p-4 rounded-lg border border-red-500/30">
                    <span className="text-white font-medium">Traffic Focus</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-red-400 font-bold">2-3% CVR</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center py-2">
                    <svg className="w-6 h-6 text-[#fcb218]" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between bg-green-900/30 p-4 rounded-lg border border-green-500/30">
                    <span className="text-white font-medium">CRO Focus</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-green-400 font-bold">4-6% CVR</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-sm text-white/70">Same traffic, 2x revenue</p>
                  <p className="text-lg font-bold text-[#fcb218] mt-2">That's the CROMIZE difference</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Help */}
        <section className="py-16 bg-black text-white px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 feature-title">
              We Work With Brands That Are Ready to Scale
            </h2>
            <p className="text-lg opacity-90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Our ideal partners are Shopify-based brands doing 6- to 8-figures in annual revenue, who want to:
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: "🔧",
                  title: "Eliminate friction",
                  desc: "in their purchase flow",
                },
                {
                  icon: "📊",
                  title: "Unlock growth",
                  desc: "with data-backed decisions",
                },
                {
                  icon: "⚡",
                  title: "Build high-converting",
                  desc: "landing pages at speed",
                },
                {
                  icon: "🧪",
                  title: "Run structured",
                  desc: "A/B testing programs",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-neutral-900 p-6 rounded-2xl hover:scale-105 transform transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 feature-title">{item.title}</h3>
                  <p className="opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-lg opacity-90 mt-12 max-w-2xl mx-auto">
              Whether you're venture-backed or founder-led, if you're serious about scaling — we're your conversion
              growth engine.
            </p>
          </div>
        </section>

        {/* Our Principles */}
        <section className="py-16 bg-neutral-900 text-white px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 feature-title">What We Stand For</h2>
            <p className="text-lg opacity-90 mb-12 max-w-3xl mx-auto">
              We don't chase vanity metrics. We're CRO purists — obsessed with performance and obsessed with results.
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: "🧠",
                  title: "Conversion-Obsessed",
                  desc: "Every pixel and line of copy is built to convert.",
                },
                {
                  icon: "⚡",
                  title: "Speed-Driven",
                  desc: "We ship fast, communicate faster.",
                },
                {
                  icon: "💬",
                  title: "Transparent & Simple",
                  desc: "Clear pricing, simple process, real talk.",
                },
                {
                  icon: "📈",
                  title: "No Fluff, Only Proof",
                  desc: "Backed by data, not opinions.",
                },
                {
                  icon: "🏆",
                  title: "Results Guaranteed",
                  desc: "Or we work for free.",
                },
                {
                  icon: "🎯",
                  title: "ROI-First Mindset",
                  desc: "Every optimization must pay for itself.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-neutral-800 p-6 rounded-2xl hover:scale-105 transform transition-all duration-300 border border-neutral-700 hover:border-[#fcb218]/30"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 feature-title">{item.title}</h3>
                  <p className="opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 bg-black text-white px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 feature-title">Meet the Founder</h2>
            </div>
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className="relative">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Sabmbhaw%20Growtomax-K1tydRbAF2iHwFLFScFVazBHgGM4Di.png"
                  alt="Sambhaw Kashyap, Founder and CEO of Cromize - CRO expert and Shopify growth strategist with 1200+ brands scaled"
                  width={400}
                  height={400}
                  className="rounded-2xl shadow-2xl mx-auto border-4 border-[#fcb218]/20"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#fcb218] text-black px-4 py-2 rounded-lg font-bold text-sm">
                  1200+ Brands Scaled
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Sambhaw Kashyap</h3>
                <p className="text-lg opacity-90 mb-6 leading-relaxed">
                  Sambhaw Kashyap is a growth strategist, Shopify expert, and the founder of both Pictonix and Kashyap
                  LLC — a Wyoming, USA registered company.
                </p>
                <p className="text-lg opacity-90 mb-6 leading-relaxed">
                  With over 1200+ Shopify brands scaled under his leadership, he launched CROMIZE to deliver faster,
                  sharper, and outcome-focused CRO and landing page services — built for today's DTC velocity.
                </p>
                <blockquote className="bg-neutral-900 p-6 rounded-lg border-l-4 border-[#fcb218]">
                  <p className="text-xl italic mb-4">
                    "At CROMIZE, we cut the noise and double down on real outcomes — more conversions, more revenue, no
                    wasted time."
                  </p>
                  <cite className="text-[#fcb218] font-semibold">— Sambhaw Kashyap, Founder</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Tools & Tech Stack */}
        <section className="py-16 bg-neutral-900 text-white px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 feature-title">
              We Operate Like an In-House Growth Team
            </h2>
            <p className="text-lg opacity-90 mb-12 max-w-3xl mx-auto">
              Our optimization playbook is powered by world-class tools and an all-in-house team.
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 mb-8">
              {["Microsoft Clarity", "Google Analytics", "Shopify Apps", "Google Tag Manager", "Hotjar"].map(
                (tool, index) => (
                  <div
                    key={index}
                    className="bg-neutral-800 p-4 rounded-lg hover:scale-105 transform transition-all duration-300"
                  >
                    <div className="text-2xl mb-2">🛠️</div>
                    <h3 className="font-semibold">{tool}</h3>
                  </div>
                ),
              )}
            </div>
            <p className="text-lg font-semibold text-[#fcb218]">
              No outsourcing. No delays. Just tightly executed experiments that turn into revenue.
            </p>
          </div>
        </section>

        <AppverseFooter />
      </main>
    </>
  )
}
