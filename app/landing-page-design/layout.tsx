import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Landing Page Design for Shopify & Ecommerce | CRO Agency - Cromize",
  description:
    "Professional landing page design services for Shopify stores. High-converting landing pages that turn visitors into customers. Expert CRO agency specializing in ecommerce landing page optimization.",
  keywords: [
    "landing page design",
    "landing page design for Shopify",
    "design landing page",
    "CRO agency for ecommerce",
    "Shopify landing page design",
    "ecommerce landing page optimization",
    "high converting landing pages",
    "landing page CRO",
    "Shopify page design",
    "conversion landing pages",
    "landing page agency",
    "ecommerce page design",
    "Shopify conversion pages",
    "landing page optimization",
    "CRO landing page design",
  ].join(", "),
  openGraph: {
    title: "Landing Page Design for Shopify & Ecommerce | CRO Agency - Cromize",
    description:
      "Professional landing page design services for Shopify stores. High-converting landing pages that turn visitors into customers.",
    url: "https://cromize.com/landing-page-design",
    siteName: "Cromize",
    images: [
      {
        url: "/og-landing-page-design.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize Landing Page Design Services for Shopify & Ecommerce",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Landing Page Design for Shopify & Ecommerce | CRO Agency - Cromize",
    description:
      "Professional landing page design services for Shopify stores. High-converting landing pages that turn visitors into customers.",
    images: ["/og-landing-page-design.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "/landing-page-design",
  },
}

export default function LandingPageDesignLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
