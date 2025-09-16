import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ongoing CRO Services for Ecommerce | Conversion Rate Optimization - Cromize",
  description:
    "Continuous conversion rate optimization services for ecommerce stores. Monthly A/B testing, ongoing CRO improvements, and sustained conversion growth for Shopify brands.",
  keywords: [
    "ongoing CRO",
    "CRO for ecommerce",
    "conversion rate optimization",
    "continuous CRO services",
    "monthly CRO optimization",
    "ecommerce CRO agency",
    "ongoing conversion optimization",
    "CRO subscription service",
    "monthly A/B testing",
    "ecommerce optimization services",
    "Shopify CRO services",
    "conversion optimization agency",
    "ongoing CRO management",
    "ecommerce growth optimization",
    "continuous conversion improvement",
  ].join(", "),
  openGraph: {
    title: "Ongoing CRO Services for Ecommerce | Conversion Rate Optimization - Cromize",
    description:
      "Continuous conversion rate optimization services for ecommerce stores. Monthly A/B testing and ongoing improvements.",
    url: "https://cromize.com/ongoing-cro",
    siteName: "Cromize",
    images: [
      {
        url: "/og-ongoing-cro.jpg",
        width: 1200,
        height: 630,
        alt: "Cromize Ongoing CRO Services for Ecommerce & Shopify",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ongoing CRO Services for Ecommerce | Conversion Rate Optimization - Cromize",
    description:
      "Continuous conversion rate optimization services for ecommerce stores. Monthly A/B testing and ongoing improvements.",
    images: ["/og-ongoing-cro.jpg"],
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "/ongoing-cro",
  },
}

export default function OngoingCROLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
