"use client"
import { Check, X } from "lucide-react"

export function LandingComparisonTable() {
  const features = [
    {
      feature: "Custom Strategy & Research",
      cromize: true,
      others: false,
      description: "Deep audience and competitor analysis",
    },
    {
      feature: "Conversion-Focused Copywriting",
      cromize: true,
      others: false,
      description: "Psychology-driven copy that drives action",
    },
    {
      feature: "Direct Shopify Integration",
      cromize: true,
      others: false,
      description: "Built into your theme, no third-party tools",
    },
    {
      feature: "Performance Optimization",
      cromize: true,
      others: false,
      description: "Lightning-fast loading for better conversions",
    },
    {
      feature: "6-Day Delivery",
      cromize: true,
      others: false,
      description: "Fast turnaround without compromising quality",
    },
    {
      feature: "2 Rounds of Revisions",
      cromize: true,
      others: false,
      description: "We work until you're 100% satisfied",
    },
  ]

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            Why Choose Cromize Over Other Agencies?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            Most agencies just design pretty pages. We build conversion machines that actually grow your business.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-3 gap-4 p-6 border-b border-white/10">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-white">Features</h3>
              </div>
              <div className="text-center">
                <div className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold">Cromize</div>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-400">Other Agencies</h3>
              </div>
            </div>

            {/* Feature Rows */}
            <div className="divide-y divide-white/10">
              {features.map((item, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 p-6 items-center hover:bg-white/5 transition-colors">
                  <div className="text-left">
                    <h4 className="text-white font-medium mb-1">{item.feature}</h4>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                  <div className="text-center">
                    {item.cromize ? (
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20">
                        <Check className="w-5 h-5 text-green-400" />
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-500/20">
                        <X className="w-5 h-5 text-red-400" />
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    {item.others ? (
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-500/20">
                        <Check className="w-5 h-5 text-green-400" />
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-500/20">
                        <X className="w-5 h-5 text-red-400" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Footer */}
            <div className="p-6 bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border-t border-white/10">
              <div className="text-center">
                <p className="text-white mb-4">Ready to see the Cromize difference?</p>
                <a
                  href="https://calendly.com/cromize/30min"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-block bg-[#fcb218] hover:bg-[#fcb218]/90 text-black font-semibold px-8 py-4 rounded-xl transition-colors"
                >
                  Book Your Strategy Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
