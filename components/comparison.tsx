"use client"

export function Comparison() {
  const comparisonData = [
    {
      feature: "Landing Page Speed",
      cromize: true,
      cromizeText: "Built in your theme",
      others: false,
      othersText: "Slow page builders",
    },
    {
      feature: "Cost Per Page",
      cromize: true,
      cromizeText: "From $1,400 all-in",
      others: false,
      othersText: "$2,000-$3,000+",
    },
    {
      feature: "Monthly CRO",
      cromize: true,
      cromizeText: "Full-funnel optimization",
      others: false,
      othersText: "Vague reporting",
    },
    {
      feature: "A/B Testing",
      cromize: true,
      cromizeText: "Ongoing bi-weekly tests",
      others: false,
      othersText: "One-time testing",
    },
    {
      feature: "Copywriting Included",
      cromize: true,
      cromizeText: "Conversion-focused copy",
      others: false,
      othersText: "Usually outsourced",
    },
    {
      feature: "Launch Speed",
      cromize: true,
      cromizeText: "6 days turnaround",
      others: false,
      othersText: "3-6 weeks average",
    },
    {
      feature: "Performance Guarantee",
      cromize: true,
      cromizeText: "25-50% conversion lift",
      others: false,
      othersText: "No clear benchmarks",
    },
  ]

  return (
    <section id="comparison" className="container mx-auto px-4 py-16 sm:py-20">
      <div className="text-center mb-12 max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading tracking-tight text-white leading-[1.2] mb-6 tracking-[-0.02em]">
          Why Choose Cromize?
        </h2>
        <p className="text-lg sm:text-xl text-white/80 font-body leading-relaxed max-w-2xl mx-auto">
          Clear differences that actually impact your conversions
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="liquid-glass border border-white/10 bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden">
          <div className="grid grid-cols-3 border-b border-white/10 bg-white/10">
            <div className="p-4 md:p-6 text-center">
              <h3 className="text-base md:text-lg font-heading text-white tracking-[-0.01em]">Feature</h3>
            </div>
            <div className="p-4 md:p-6 bg-[#fcb218]/10 border-l border-white/10 text-center">
              <h3 className="text-base md:text-lg font-heading text-[#fcb218] tracking-[-0.01em]">Cromize</h3>
            </div>
            <div className="p-4 md:p-6 border-l border-white/10 text-center">
              <h3 className="text-base md:text-lg font-heading text-white tracking-[-0.01em]">Others</h3>
            </div>
          </div>

          {comparisonData.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors duration-200"
            >
              <div className="p-4 md:p-6 border-r border-white/10 flex items-center">
                <p className="text-sm md:text-base font-body text-white font-medium leading-relaxed">{row.feature}</p>
              </div>
              <div className="p-4 md:p-6 bg-[#fcb218]/5 border-r border-white/10 flex flex-col items-center justify-center text-center">
                <div className="flex items-center justify-center w-6 h-6 bg-[#fcb218] rounded-full mb-2">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-xs md:text-sm font-body text-white leading-tight">{row.cromizeText}</p>
              </div>
              <div className="p-4 md:p-6 flex flex-col items-center justify-center text-center">
                <div className="flex items-center justify-center w-6 h-6 bg-red-500/20 border border-red-500/30 rounded-full mb-2">
                  <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-xs md:text-sm font-body text-white leading-tight">{row.othersText}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-white/80 text-sm mb-4">Ready to see the difference?</p>
          <a
            href="https://calendly.com/cromize/30min"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-block bg-[#fcb218] hover:bg-[#fcb218]/90 text-black font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Get Your Free Audit
          </a>
        </div>
      </div>
    </section>
  )
}
