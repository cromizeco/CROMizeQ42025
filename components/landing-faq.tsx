"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function LandingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "What makes your landing pages convert better?",
      answer:
        "We combine data-driven strategy, persuasive copywriting, and conversion-focused design. Every element is optimized for your specific audience and funnel stage.",
    },
    {
      question: "Do you work with Shopify stores only?",
      answer:
        "Yes, we specialize in Shopify for seamless theme integration and optimal performance. This allows us to deliver faster and ensure compatibility.",
    },
    {
      question: "How long does it take to build a landing page?",
      answer:
        "Most landing pages are completed in 5-6 days. This includes strategy, copywriting, design, development, and testing.",
    },
    {
      question: "What's included in the $1,400 price?",
      answer:
        "Everything: strategic brief, complete copywriting, custom design, Shopify development, mobile optimization, and performance optimization.",
    },
    {
      question: "Can you help with ad traffic and conversion tracking?",
      answer:
        "Absolutely. We build pages with proper tracking setup and can advise on traffic strategies to maximize your conversion rates.",
    },
    {
      question: "Do you provide revisions?",
      answer: "Yes, we include 2 rounds of revisions to ensure the page meets your expectations and conversion goals.",
    },
    {
      question: "What if I need multiple landing pages?",
      answer:
        "Additional pages are $1,200 each when bundled. We'll ensure consistent branding and messaging across your entire funnel.",
    },
    {
      question: "Do you guarantee conversion improvements?",
      answer:
        "While we can't guarantee specific numbers, our pages typically see 20-40% higher conversion rates compared to generic templates.",
    },
  ]

  return (
    <section id="faq" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            Landing Page FAQs
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
