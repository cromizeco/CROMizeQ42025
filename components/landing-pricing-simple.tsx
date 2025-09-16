"use client"

export function LandingPricingSimple() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            Simple Pricing. Proven Value.
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto text-balance">
            Everything you need to create a high-converting landing page, delivered in 6 days with no hidden costs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 p-1">
              <div className="bg-black/60 backdrop-blur-xl rounded-3xl p-8 lg:p-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Side - Pricing */}
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-4">One-Page Landing Funnel</h3>
                    <p className="text-gray-400 mb-8 text-lg">
                      Complete strategy, copy, design, and development package
                    </p>

                    <div className="mb-8">
                      <div className="flex items-baseline justify-center lg:justify-start gap-2">
                        <span className="text-5xl lg:text-6xl font-bold text-yellow-400">$1,400</span>
                        <span className="text-gray-400 text-lg">USD</span>
                      </div>
                      <p className="text-gray-500 mt-2">One-time payment, no recurring fees</p>
                    </div>

                    <button className="w-full lg:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg mb-6">
                      Book a Strategy Call →
                    </button>

                    <p className="text-gray-400 text-sm">Free consultation • No commitment required</p>
                  </div>

                  {/* Right Side - Features */}
                  <div>
                    <h4 className="text-white font-semibold mb-6 text-xl">What's Included:</h4>
                    <div className="grid gap-4">
                      {[
                        { title: "Strategic Brief", desc: "Customer psychology & conversion strategy" },
                        { title: "Complete Copywriting", desc: "Headlines, CTAs, and persuasive content" },
                        { title: "Custom Figma Design", desc: "Mobile-first, conversion-optimized layout" },
                        { title: "Shopify Development", desc: "Built directly into your existing theme" },
                        { title: "Mobile Optimization", desc: "Perfect experience on all devices" },
                        { title: "Performance & SEO", desc: "Fast loading, search engine friendly" },
                      ].map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                        >
                          <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center mt-0.5 flex-shrink-0">
                            <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <div>
                            <span className="text-white font-medium block">{feature.title}</span>
                            <span className="text-gray-400 text-sm">{feature.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Add-on */}
          <div className="text-center mt-12 p-8 bg-black/20 border border-white/10 backdrop-blur-xl rounded-2xl">
            <h4 className="text-white font-semibold mb-4 text-xl">Need Multiple Pages?</h4>
            <p className="text-gray-300 text-lg">
              Get additional landing pages for <span className="text-yellow-400 font-semibold">$1,200 each</span> when
              bundled in the same project.
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Perfect for A/B testing different approaches or targeting multiple audiences
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
