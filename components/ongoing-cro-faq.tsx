"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FAQItem {
  question: string
  answer: string
}

const ongoingCROFAQs: FAQItem[] = [
  {
    question: "What's included in ongoing CRO services?",
    answer:
      "Our ongoing CRO includes 3 new pages monthly, continuous A/B testing, bi-weekly performance reviews, conversion audits, optimization recommendations, and detailed reporting. We continuously test and improve your store's conversion rate.",
  },
  {
    question: "How often do you run A/B tests?",
    answer:
      "We typically run 2-4 A/B tests per month, depending on your traffic volume and testing goals. Each test runs for statistical significance before implementing winning variations.",
  },
  {
    question: "What results can I expect from CRO?",
    answer:
      "Most clients see 15-30% conversion rate improvements within the first 3 months, with continued growth over time. Results vary based on current performance and optimization opportunities.",
  },
  {
    question: "How do you decide what to test each month?",
    answer:
      "We analyze your performance data, review campaign metrics, identify bottlenecks in your funnel, and prioritize tests based on potential impact and traffic volume. Strategy is data-driven, not guesswork.",
  },
  {
    question: "Can I pause or cancel the service?",
    answer:
      "Yes, our ongoing CRO service is month-to-month with no long-term contracts. You can pause or cancel with 30 days notice. We recommend at least 3 months to see significant results.",
  },
  {
    question: "Do you work with our existing ad campaigns?",
    answer:
      "Absolutely. We coordinate with your ad campaigns to create pages that match your traffic sources, audiences, and offers. This ensures maximum conversion rates from your paid traffic.",
  },
  {
    question: "How do you track and report results?",
    answer:
      "We provide monthly reports showing conversion rate changes, revenue impact, test results, and recommendations for the next cycle. All tracking is transparent with clear ROI metrics.",
  },
  {
    question: "What if our traffic is too low for testing?",
    answer:
      "We can still optimize based on best practices and user behavior analysis. For stores with lower traffic, we focus on high-impact changes and may extend test durations for statistical significance.",
  },
]

export function OngoingCROFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 px-4" id="faq">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">Ongoing CRO FAQ</h2>
          <p className="font-body text-xl text-white/70 max-w-2xl mx-auto">
            Everything you need to know about our ongoing CRO optimization service
          </p>
        </div>

        <div className="space-y-4">
          {ongoingCROFAQs.map((faq, index) => (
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
            Ready to start continuous optimization? Get a personalized CRO strategy session and see how ongoing
            optimization can scale your business.
          </p>
          <Button asChild className="cromize-button font-button px-16 py-6 text-xl rounded-lg">
            <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
              Start Ongoing CRO
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
