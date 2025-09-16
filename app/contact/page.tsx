import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { ContactForm } from "@/components/contact-form"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Contact Cromize - Get Your Free CRO Audit | Conversion Rate Optimization",
  description:
    "Contact Cromize for a free CRO audit and consultation. Get expert conversion rate optimization for your Shopify store. Boost conversions by 30-50% with our proven strategies.",
  keywords:
    "contact cromize, free cro audit, conversion rate optimization consultation, shopify cro expert, ecommerce optimization contact",
  openGraph: {
    title: "Contact Cromize - Get Your Free CRO Audit",
    description:
      "Contact Cromize for a free CRO audit and consultation. Expert conversion rate optimization for Shopify stores.",
    url: "https://cromize.com/contact",
    siteName: "Cromize",
    images: [
      {
        url: "/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Cromize for CRO consultation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Cromize - Get Your Free CRO Audit",
    description:
      "Contact Cromize for a free CRO audit and consultation. Expert conversion rate optimization for Shopify stores.",
    images: ["/og-contact.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/contact",
  },
}

export default function ContactPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://cromize.com/contact",
    name: "Contact Cromize - CRO Consultation",
    description:
      "Get in touch with Cromize for conversion rate optimization services and free CRO audit for your Shopify store.",
    url: "https://cromize.com/contact",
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
          name: "Contact",
          item: "https://cromize.com/contact",
        },
      ],
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <ContactForm />
        <AppverseFooter />
      </main>

      <Script
        id="contact-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
