export function LandingReviews() {
  const caseStudies = [
    {
      brand: "MidnightGlow",
      category: "Skincare",
      result: "47% lift in CVR from Meta ads",
      description:
        "Built product-focused landing page for retargeting funnel with new hook, risk reversal block, and optimized mobile layout.",
    },
    {
      brand: "CoreLabs",
      category: "Wellness Supplements",
      result: "3.2x ROAS with bundle LP",
      description: "Designed a bundle landing page + FOMO urgency section + split-tested CTA messaging.",
    },
  ]

  return (
    <section id="reviews" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            Landing Pages That Drive Real Revenue
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-yellow-400/50 transition-all duration-300"
            >
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-white">{study.brand}</h3>
                  <span className="text-gray-400">({study.category})</span>
                </div>
                <div className="text-3xl font-bold text-yellow-400 mb-4">{study.result}</div>
              </div>

              <p className="text-gray-300 leading-relaxed">
                <strong className="text-white">What we did:</strong> {study.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
