import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Privacy Policy | Cromize - CRO Agency for Shopify Stores",
  description:
    "Read Cromize's privacy policy to understand how we collect, use, and protect your personal information when using our conversion rate optimization services.",
  keywords: "privacy policy, cromize privacy, data protection, personal information, cro agency privacy",
  openGraph: {
    title: "Privacy Policy | Cromize",
    description: "Learn how Cromize protects your privacy and handles your personal information.",
    url: "https://cromize.com/privacy-policy",
    siteName: "Cromize",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Cromize",
    description: "Learn how Cromize protects your privacy and handles your personal information.",
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/privacy-policy",
  },
}

export default function PrivacyPolicyPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/privacy-policy",
    name: "Privacy Policy - Cromize",
    description: "Privacy policy for Cromize conversion rate optimization services",
    url: "https://cromize.com/privacy-policy",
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
          name: "Privacy Policy",
          item: "https://cromize.com/privacy-policy",
        },
      ],
    },
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <div className="container mx-auto px-4 py-16 max-w-4xl">
          <div className="prose prose-invert max-w-none">
            <h1 className="text-4xl font-heading font-bold text-white mb-8">Privacy Policy</h1>
            <p className="text-white/80 font-body mb-8">Last updated: December 9, 2024</p>

            <div className="space-y-8 text-white/90 font-body leading-relaxed">
              <section>
                <p>
                  Cromize operates this website and provides conversion rate optimization services (the "Services").
                  This Privacy Policy describes how we collect, use, and disclose your personal information when you
                  visit, use our services, or otherwise communicate with us.
                </p>
                <p>
                  Please read this Privacy Policy carefully. By using our Services, you acknowledge that you have read
                  this Privacy Policy and understand how we collect, use, and disclose your information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Personal Information We Collect</h2>
                <p>
                  When we use the term "personal information," we are referring to information that identifies or can
                  reasonably be linked to you. We may collect the following categories of personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Contact details</strong> including your name, email address, phone number, and company
                    information.
                  </li>
                  <li>
                    <strong>Business information</strong> including your website URL, monthly revenue, current
                    conversion rates, and business goals.
                  </li>
                  <li>
                    <strong>Communications with us</strong> including information you provide when contacting us for
                    services or support.
                  </li>
                  <li>
                    <strong>Device information</strong> including your IP address, browser type, and other technical
                    information.
                  </li>
                  <li>
                    <strong>Usage information</strong> including how you interact with our website and services.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">How We Use Your Information</h2>
                <p>We use your personal information for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Provide Services:</strong> To deliver our CRO services, create audit reports, design landing
                    pages, and provide ongoing optimization.
                  </li>
                  <li>
                    <strong>Communication:</strong> To respond to your inquiries, provide customer support, and send
                    service-related communications.
                  </li>
                  <li>
                    <strong>Marketing:</strong> To send you marketing communications about our services (you can opt out
                    at any time).
                  </li>
                  <li>
                    <strong>Improvement:</strong> To analyze and improve our services and website functionality.
                  </li>
                  <li>
                    <strong>Legal Compliance:</strong> To comply with applicable laws and protect our legal rights.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">How We Share Your Information</h2>
                <p>We may share your personal information in the following circumstances:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Service Providers:</strong> With third-party vendors who help us provide our services (e.g.,
                    hosting, analytics, payment processing).
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> When required by law or to protect our rights and safety.
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.
                  </li>
                  <li>
                    <strong>With Your Consent:</strong> When you direct us to share information with third parties.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information
                  against unauthorized access, alteration, disclosure, or destruction. However, no method of
                  transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Your Rights</h2>
                <p>
                  Depending on your location, you may have the following rights regarding your personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Access:</strong> Request access to the personal information we hold about you.
                  </li>
                  <li>
                    <strong>Correction:</strong> Request correction of inaccurate personal information.
                  </li>
                  <li>
                    <strong>Deletion:</strong> Request deletion of your personal information.
                  </li>
                  <li>
                    <strong>Portability:</strong> Request a copy of your personal information in a portable format.
                  </li>
                  <li>
                    <strong>Opt-out:</strong> Opt out of marketing communications at any time.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Cookies and Tracking</h2>
                <p>
                  We use cookies and similar technologies to improve your experience on our website, analyze usage
                  patterns, and provide personalized content. You can control cookie settings through your browser
                  preferences.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by
                  posting the updated policy on our website and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
                </p>
                <div className="mt-4 p-4 glass-border rounded-lg bg-white/5">
                  <p>
                    <strong>Cromize</strong>
                    <br />
                    Email: hello@cromize.com
                    <br />
                    Address: 30 N Gould St, Ste R, Sheridan, WY 82801, USA
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
        <AppverseFooter />
      </main>

      <Script
        id="privacy-policy-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
