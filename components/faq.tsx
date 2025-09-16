"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  faqs?: FAQItem[]
  title?: string
  subtitle?: string
}

const defaultFAQs: FAQItem[] = [
  {
    question: "What makes Cromize different from other CRO or landing page agencies?",
    answer:
      'Most agencies rely on drag-and-drop builders, cookie-cutter templates, or bloated app stacks. At Cromize, we design and develop directly inside your Shopify theme, so your pages are: Fully custom and lightning-fast, SEO-friendly and mobile-first, Built to convert from day one. We don\'t "tweak." We rebuild with purpose and proven strategy.',
  },
  {
    question: "Do you use tools like Replo, PageFly, or GemPages?",
    answer:
      "No. Unlike most agencies, we don't use any external page builders. These often add unnecessary scripts and slow down your site. We build natively inside your Shopify theme for optimal performance and scalability.",
  },
  {
    question: "How much does a landing page cost?",
    answer:
      "Each custom landing page (product page, advertorial, bundle, quiz, cart, or more) costs $1,400, including: Strategy & CRO research, Full copywriting, Custom Figma design, Shopify theme development. You own the assets — no ongoing fees or locked builders.",
  },
  {
    question: "What kind of brands do you work with?",
    answer:
      "We specialize in Shopify DTC brands doing $500k–$20M+ in annual revenue across wellness, skincare, fashion, pet, and consumables. If you're running paid ads and struggling with conversion, we're a fit.",
  },
  {
    question: "How does the Ongoing CRO service work?",
    answer:
      "We run monthly CRO sprints focused on full-funnel improvements, not just surface-level tweaks. This includes: Site-wide audits, A/B testing & insights, UX/checkout experiments, Ad-to-landing page alignment, Monthly strategy reports. You'll get 2 new high-impact pages per month included — extra pages are $1,400 each.",
  },
  {
    question: "Do you only optimize product pages?",
    answer:
      "No — we design and optimize across the funnel: Advertorials, Quizzes, Bundles, Landing pages, Product launches, Cart/checkout pages. Each is custom-crafted to match your funnel, traffic source, and audience behavior.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free 15-min strategy call. We'll audit your store, show you what's broken (with data), and give you a clear action plan — whether you work with us or not.",
  },
  {
    question: "Is there a minimum commitment?",
    answer:
      "For Landing Pages: No commitment. You can start with a single page. For Ongoing CRO: We recommend a 3-month cycle to see measurable lifts, but there's no long-term lock-in.",
  },
]

export function FAQ({
  faqs = defaultFAQs,
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about our CRO services",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 px-4" id="faq">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
          <p className="font-body text-xl text-white/70 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-border rounded-lg overflow-hidden hover:glass-border-enhanced transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <h3 className="font-heading font-semibold text-white text-lg pr-4">{faq.question}</h3>
                <ChevronDown
                  className={`h-5 w-5 text-[#FCB218] transition-transform duration-200 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-8 pb-6">
                  <div className="font-body text-white/80 leading-relaxed">{faq.answer}</div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-white/80 font-body mb-6 max-w-2xl mx-auto leading-relaxed">
            Still have questions? Get a personalized CRO strategy session and discover exactly how we can boost your
            conversions.
          </p>
          <Button asChild className="cromize-button font-button px-20 py-8 text-xl rounded-lg text-black">
            <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
              Get Your CRO Audit
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
