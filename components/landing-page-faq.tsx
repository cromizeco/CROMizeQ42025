"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FAQItem {
  question: string
  answer: string
}

const landingPageFAQs: FAQItem[] = [
  {
    question: "What types of landing pages do you create?",
    answer:
      "We create various types including advertorial pages, product pages, offer pages, lead generation pages, and presell pages. Each is designed specifically for your campaign goals and target audience.",
  },
  {
    question: "How long does it take to build a landing page?",
    answer:
      "Typically 5-7 business days from strategy to launch. This includes research, copywriting, design in Figma, development in Shopify/Replo, and optimization for conversions.",
  },
  {
    question: "Do you write the copy for the landing pages?",
    answer:
      "Yes, conversion-focused copywriting is included. Our team creates compelling headlines, persuasive body copy, and strong calls-to-action based on your audience and conversion goals.",
  },
  {
    question: "Are the landing pages mobile-optimized?",
    answer:
      "Absolutely. All our landing pages are designed mobile-first since over 70% of ecommerce traffic comes from mobile devices. We ensure fast loading and optimal user experience across all devices.",
  },
  {
    question: "Can you integrate with my existing Shopify store?",
    answer:
      "Yes, we build directly in your Shopify store or using tools like Replo. The pages integrate seamlessly with your existing checkout, inventory, and analytics systems.",
  },
  {
    question: "Do you provide A/B testing setup?",
    answer:
      "We set up conversion tracking and can help with A/B testing strategy. For ongoing testing and optimization, consider our Ongoing CRO service which includes monthly A/B tests.",
  },
  {
    question: "What if I need changes after the pages are built?",
    answer:
      "Each package includes 2 rounds of revisions. For ongoing updates and optimization, we offer maintenance packages or you can upgrade to our Ongoing CRO service.",
  },
  {
    question: "How do you ensure the pages will convert well?",
    answer:
      "We use proven conversion principles, analyze your audience data, study high-performing competitors, and apply our experience from 130+ successful projects. Every element is strategically placed for maximum conversions.",
  },
]

export function LandingPageFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 px-4" id="faq">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">Landing Page FAQ</h2>
          <p className="font-body text-xl text-white/70 max-w-2xl mx-auto">
            Everything you need to know about our landing page design service
          </p>
        </div>

        <div className="space-y-4">
          {landingPageFAQs.map((faq, index) => (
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
            Ready to create landing pages that convert? Get a personalized strategy session and see how we can boost
            your conversions.
          </p>
          <Button asChild className="cromize-button font-button px-16 py-6 text-xl rounded-lg">
            <a href="https://wa.link/rc25na" target="_blank" rel="noopener noreferrer">
              Get Your Landing Page
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
