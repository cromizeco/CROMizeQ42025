import { TrendingUp, BarChart3 } from "lucide-react"

export function LandingCaseStudies() {
  return (
    <section id="case-studies" className="py-24 bg-gray-900/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            Landing Pages That Drive Real Revenue
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Case Study 1 - Hismile */}
          <div className="bg-black border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">HS</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Hismile</h3>
                <p className="text-gray-400">Oral Care</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <span className="text-2xl font-bold text-green-400">+47% lift in CVR</span>
                <span className="text-gray-400">(before/after format)</span>
              </div>

              <div className="bg-gray-900 rounded-lg p-4 mb-4">
                <div className="h-32 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded flex items-center justify-center">
                  <span className="text-green-400 font-semibold">CVR Growth Chart</span>
                </div>
              </div>
            </div>

            <p className="text-gray-300">
              <strong>What we did:</strong> Built product-focused landing page for retargeting funnel with new hook,
              risk reversal block, and optimized mobile layout.
            </p>
          </div>

          {/* Case Study 2 - CurlLab */}
          <div className="bg-black border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">CL</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">CurlLab</h3>
                <p className="text-gray-400">Hair Care</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-6 h-6 text-yellow-400" />
                <span className="text-2xl font-bold text-yellow-400">1.2x increase in AOV</span>
                <span className="text-gray-400">and 13% ROAS boost</span>
              </div>

              <div className="bg-gray-900 rounded-lg p-4 mb-4">
                <div className="h-32 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded flex items-center justify-center">
                  <span className="text-yellow-400 font-semibold">AOV & ROAS Growth</span>
                </div>
              </div>
            </div>

            <p className="text-gray-300">
              <strong>What we did:</strong> Designed a bundle landing page + FOMO urgency section + split-tested CTA
              messaging for maximum conversion impact.
            </p>
          </div>
          {/* </CHANGE> */}
        </div>
      </div>
    </section>
  )
}
