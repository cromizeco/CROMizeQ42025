import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Terms of Service | Cromize - CRO Agency for Shopify Stores",
  description:
    "Read Cromize's terms of service for our conversion rate optimization services, including service delivery, payment terms, and client responsibilities.",
  keywords: "terms of service, cromize terms, cro services terms, conversion optimization agreement",
  openGraph: {
    title: "Terms of Service | Cromize",
    description: "Terms of service for Cromize conversion rate optimization services.",
    url: "https://cromize.com/terms-of-service",
    siteName: "Cromize",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | Cromize",
    description: "Terms of service for Cromize conversion rate optimization services.",
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/terms-of-service",
  },
}

export default function TermsOfServicePage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/terms-of-service",
    name: "Terms of Service - Cromize",
    description: "Terms of service for Cromize conversion rate optimization services",
    url: "https://cromize.com/terms-of-service",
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
          name: "Terms of Service",
          item: "https://cromize.com/terms-of-service",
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
            <h1 className="text-4xl font-heading font-bold text-white mb-8">Terms of Service</h1>
            <div className="text-white/80 font-body mb-8 space-y-2">
              <p>
                <strong>Effective Date:</strong> December 9, 2024
              </p>
              <p>
                <strong>Trade Name:</strong> Cromize
              </p>
              <p>
                <strong>Contact Email:</strong> hello@cromize.com
              </p>
            </div>

            <div className="space-y-8 text-white/90 font-body leading-relaxed">
              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">1. Overview</h2>
                <p>
                  Welcome to Cromize. These Terms of Service ("Terms") govern your access to and use of our website,
                  products, and services, including conversion rate optimization, landing page design, and ongoing CRO
                  services. By working with Cromize or using our services, you agree to be bound by these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">2. Services Provided</h2>
                <p>Cromize offers the following core services:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Conversion Rate Optimization (CRO) Audits</strong> - Comprehensive analysis and
                    recommendations
                  </li>
                  <li>
                    <strong>Landing Page Design & Development</strong> - Custom high-converting landing pages
                  </li>
                  <li>
                    <strong>Ongoing CRO Services</strong> - Monthly optimization cycles with A/B testing
                  </li>
                  <li>
                    <strong>CRO Consultation</strong> - Strategic guidance and optimization planning
                  </li>
                </ul>
                <p className="mt-4">
                  All services are delivered by a specialized team with expertise in ecommerce UX, CRO, and design
                  strategy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">
                  3. Service Delivery & Client Responsibilities
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    You agree to provide all necessary inputs (website access, brand information, analytics data, etc.)
                    in a timely manner.
                  </li>
                  <li>
                    We strive to meet outlined timelines. However, delays caused by incomplete inputs or client-side
                    delays are not Cromize's responsibility.
                  </li>
                  <li>
                    Deliverables may include PDF reports, Figma designs, Shopify/Replo implementations, video
                    walkthroughs, or related documentation depending on the scope.
                  </li>
                  <li>
                    Client is responsible for implementing recommendations and providing feedback within agreed
                    timeframes.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">4. Payment Terms</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Payment is due upfront for one-time services unless otherwise agreed in writing.</li>
                  <li>
                    Ongoing services are billed monthly in advance. First payment is due before work begins, subsequent
                    payments are due on the same date each month.
                  </li>
                  <li>Pricing is as listed on our website or via custom quote provided to you.</li>
                  <li>Payments are accepted via our approved payment processors.</li>
                  <li>Late payments may result in service suspension until account is current.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">5. Refund Policy</h2>
                <p>
                  Refer to our full{" "}
                  <a href="/refund-policy" className="text-[#fcb218] hover:underline">
                    Refund Policy
                  </a>{" "}
                  for details. In summary:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    Full refunds are offered <strong>only if cancellation is requested before work begins</strong>.
                  </li>
                  <li>
                    <strong>No refunds will be granted once project work has started</strong> or for ongoing services
                    after the first deliverable.
                  </li>
                  <li>Ongoing services can be cancelled with 30 days notice for future billing cycles.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">6. Intellectual Property</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    All deliverables (reports, designs, implementations) become yours to use once full payment has been
                    received.
                  </li>
                  <li>
                    Cromize retains the right to showcase deliverables in its portfolio and marketing materials unless
                    agreed otherwise in writing.
                  </li>
                  <li>
                    You retain all rights to your existing brand assets, content, and proprietary business information.
                  </li>
                  <li>Cromize methodologies and processes remain our intellectual property.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">7. Confidentiality</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Cromize will not disclose or reuse any proprietary client data, business strategy, or private
                    analytics outside the purpose of delivering your project.
                  </li>
                  <li>
                    You agree not to distribute Cromize materials, methodologies, or proprietary processes without
                    written permission.
                  </li>
                  <li>
                    Both parties agree to maintain confidentiality of sensitive business information shared during the
                    engagement.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">8. Limitation of Liability</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Our services are consultative and strategic by nature. Cromize makes no guarantees of specific
                    revenue, traffic, or conversion rate increases.
                  </li>
                  <li>
                    Results depend on many factors including implementation quality, market conditions, and business
                    execution.
                  </li>
                  <li>
                    We are not liable for any indirect, incidental, or consequential damages arising from the use of our
                    services.
                  </li>
                  <li>
                    Our total liability shall not exceed the amount paid for the specific service that gave rise to the
                    claim.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">9. Termination</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Either party may terminate ongoing services with 30 days written notice. One-time projects cannot be
                    terminated once work has begun.
                  </li>
                  <li>
                    In case of early termination of ongoing services, any work completed until that point remains
                    billable.
                  </li>
                  <li>
                    We reserve the right to terminate services immediately for non-payment or breach of these terms.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">10. Changes to Terms</h2>
                <p>
                  We may update these Terms from time to time. Material changes will be communicated via email or
                  website notice. Continued use of our services after changes implies acceptance of the updated terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">11. Contact Us</h2>
                <p>Have questions or concerns about these terms? Contact us:</p>
                <div className="mt-4 p-4 glass-border rounded-lg bg-white/5">
                  <p>
                    <strong>Cromize</strong>
                    <br />
                    Email: hello@cromize.com
                    <br />
                    Address: 30 N Gould St, Ste R, Sheridan, WY 82801, USA
                    <br />
                    Phone: +1 302 803 4764
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
        <AppverseFooter />
      </main>

      <Script
        id="terms-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
