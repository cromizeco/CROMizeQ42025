import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Refund Policy | Cromize - CRO Agency for Shopify Stores",
  description:
    "Read Cromize's refund policy for our conversion rate optimization services. Clear terms on refund eligibility and our commitment to client satisfaction.",
  keywords: "refund policy, cromize refund, cro services refund, money back guarantee",
  openGraph: {
    title: "Refund Policy | Cromize",
    description: "Refund policy for Cromize conversion rate optimization services.",
    url: "https://cromize.com/refund-policy",
    siteName: "Cromize",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Refund Policy | Cromize",
    description: "Refund policy for Cromize conversion rate optimization services.",
    creator: "@cromizeco",
  },
  alternates: {
    canonical: "https://cromize.com/refund-policy",
  },
}

export default function RefundPolicyPage() {
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://cromize.com/refund-policy",
    name: "Refund Policy - Cromize",
    description: "Refund policy for Cromize conversion rate optimization services",
    url: "https://cromize.com/refund-policy",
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
          name: "Refund Policy",
          item: "https://cromize.com/refund-policy",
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
            <h1 className="text-4xl font-heading font-bold text-white mb-8">Refund Policy</h1>

            <div className="space-y-8 text-white/90 font-body leading-relaxed">
              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Our Commitment</h2>
                <p>
                  At Cromize, we focus on delivering value through expert CRO audits, high-performing landing page
                  designs, and ongoing optimization services. Our services are strategic, time-bound, and often custom
                  to each project, so we maintain a clear and honest refund policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Refund Eligibility</h2>

                <div className="space-y-6">
                  <div className="p-6 glass-border rounded-lg bg-white/5">
                    <h3 className="text-xl font-heading font-bold text-white mb-3">Free Services</h3>
                    <p>
                      <strong>Free CRO Audits and Consultations:</strong> These are completely free—no payment, no
                      commitment required.
                    </p>
                  </div>

                  <div className="p-6 glass-border rounded-lg bg-white/5">
                    <h3 className="text-xl font-heading font-bold text-white mb-3">Paid Services</h3>
                    <p className="mb-4">
                      This includes CRO Audits, Landing Page Design, Ongoing CRO Services, and Custom Projects:
                    </p>

                    <div className="space-y-4">
                      <div className="border-l-4 border-green-500 pl-4">
                        <h4 className="font-semibold text-white mb-2">✅ Before Work Starts</h4>
                        <p>
                          If you cancel <strong>before</strong> any work has begun, you're eligible for a{" "}
                          <strong className="text-[#fcb218]">100% refund</strong> within 5 business days.
                        </p>
                      </div>

                      <div className="border-l-4 border-red-500 pl-4">
                        <h4 className="font-semibold text-white mb-2">❌ After Work Begins</h4>
                        <p>
                          Once we've started any part of the work (research, audit preparation, design planning, A/B
                          test setup, etc.), <strong className="text-red-400">no refunds</strong> will be issued. This
                          covers our time, planning, and partial delivery efforts.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 glass-border rounded-lg bg-white/5">
                    <h3 className="text-xl font-heading font-bold text-white mb-3">Ongoing Services</h3>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        <strong>Monthly CRO Services:</strong> Can be cancelled with 30 days notice for future billing
                        cycles.
                      </li>
                      <li>
                        <strong>No refunds</strong> for the current month once any deliverables have been provided.
                      </li>
                      <li>
                        Work completed in the current billing cycle remains billable even if service is cancelled
                        mid-cycle.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">What Constitutes "Work Started"</h2>
                <p>Work is considered to have started when we begin any of the following activities:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Initial website analysis and audit preparation</li>
                  <li>Research and competitive analysis</li>
                  <li>Strategy development and planning</li>
                  <li>Design wireframing or mockup creation</li>
                  <li>A/B test setup and configuration</li>
                  <li>Content creation or copywriting</li>
                  <li>Any deliverable preparation or development</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">How to Request a Refund</h2>
                <div className="p-6 glass-border rounded-lg bg-white/5">
                  <p className="mb-4">
                    Send an email to <strong className="text-[#fcb218]">hello@cromize.com</strong> with the following
                    information:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Your name and contact information</li>
                    <li>Project details and service purchased</li>
                    <li>Reason for cancellation</li>
                    <li>Any relevant documentation or correspondence</li>
                  </ul>
                  <p className="mt-4">
                    <strong>Response Time:</strong> We will respond to refund requests within 2 business days and
                    process eligible refunds within 5 business days.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Disputes or Concerns</h2>
                <p>
                  If you're unhappy with a deliverable or service quality, please reach out to us first. We aim to
                  resolve issues through:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Additional revisions and improvements</li>
                  <li>Clarifications and explanations</li>
                  <li>Additional support and guidance</li>
                  <li>Service adjustments where possible</li>
                </ul>
                <p className="mt-4">
                  We're committed to client satisfaction and will work with you to address concerns before considering
                  refunds.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Exceptions and Special Cases</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Technical Issues:</strong> If we cannot deliver services due to technical limitations on our
                    end, a full refund will be provided.
                  </li>
                  <li>
                    <strong>Service Unavailability:</strong> If we cannot provide the agreed service for any reason, you
                    will receive a full refund.
                  </li>
                  <li>
                    <strong>Fraudulent Charges:</strong> Any unauthorized or fraudulent charges will be immediately
                    refunded upon verification.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Legal Note</h2>
                <p>
                  This refund policy applies to all services purchased directly from Cromize. By working with us, you
                  agree to the terms outlined here and our{" "}
                  <a href="/terms-of-service" className="text-[#fcb218] hover:underline">
                    Terms of Service
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">Contact Information</h2>
                <div className="p-6 glass-border rounded-lg bg-white/5">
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
        id="refund-policy-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
