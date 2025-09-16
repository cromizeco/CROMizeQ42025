"use client"

import { Button } from "@/components/ui/button"

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white mb-6 leading-[1.1] tracking-[-0.02em] text-balance">
            Case Studies That Drive Results
          </h2>
          <p className="text-lg text-white/80 font-body max-w-3xl mx-auto">
            Real results from real brands. See how our data-driven strategies transformed their conversion rates and
            revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Landing Page Design Card */}
          <div className="glass-border bg-neutral-900/50 rounded-lg p-8 hover:bg-neutral-900/70 transition-all duration-300">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-[#FCB218]/20 text-[#FCB218] text-sm font-semibold rounded-full mb-4">
                LANDING PAGE DESIGN
              </span>
              <h3 className="text-2xl font-heading text-white mb-4 leading-tight">
                Custom Landing Pages That Printed Revenue From Day One
              </h3>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-2">Luno Skincare (Shopify | DTC Beauty)</h4>
              <p className="text-white/70 font-body leading-relaxed mb-6">
                Launched 3 custom advertorials + bundle page in 6 days. All pages were custom-coded in their theme — no
                Replo, no drag-drop builders.
              </p>
            </div>

            {/* Chart placeholder */}
            <div className="bg-gradient-to-br from-green-500/20 to-yellow-500/20 rounded-lg p-6 mb-6 relative overflow-hidden">
              <div className="flex justify-between items-end h-24">
                <div className="flex items-end space-x-2">
                  <div className="w-2 h-16 bg-yellow-500 rounded-t"></div>
                  <div className="w-2 h-20 bg-green-500 rounded-t"></div>
                  <div className="w-2 h-12 bg-blue-500 rounded-t"></div>
                </div>
              </div>
              <div className="flex justify-between text-sm text-white/80 mt-4">
                <span>— AOV +42%</span>
                <span>— ROAS 3.2x</span>
                <span>— Drop-off -37%</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-[#FCB218] mt-1">⚡</span>
                <p className="text-white/80 text-sm">
                  Built from scratch with full copy, design, and dev — SEO-optimized, mobile-first, fast loading, no
                  templates ever.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#FCB218] mt-1">📹</span>
                <p className="text-white/80 text-sm">
                  We ship personalized video teardowns + 30-page action docs pre-build.
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-white/70 text-sm mb-4">
                Get a personalized 15-min teardown video, 30-page PDF with actionable insights, and quick-win checklist
                you can implement in under 24 hours.
              </p>
              <Button
                className="cromize-button font-button px-6 py-2"
                onClick={() => window.open("https://calendly.com/cromize/strategy-call", "_blank")}
              >
                Book a Call
              </Button>
            </div>
          </div>

          {/* Ongoing CRO Card */}
          <div className="glass-border bg-neutral-900/50 rounded-lg p-8 hover:bg-neutral-900/70 transition-all duration-300">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-400 text-sm font-semibold rounded-full mb-4">
                ONGOING CRO
              </span>
              <h3 className="text-2xl font-heading text-white mb-4 leading-tight">
                Incremental Wins That Compound Into Serious Revenue
              </h3>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-2">ALPHAWEAR (Shopify | Activewear)</h4>
              <p className="text-white/70 font-body leading-relaxed mb-6">
                Working with us monthly, they saw predictable growth from small A/B wins.
              </p>
            </div>

            {/* Chart placeholder */}
            <div className="bg-gradient-to-br from-purple-500/20 to-orange-500/20 rounded-lg p-6 mb-6 relative overflow-hidden">
              <div className="flex justify-between items-end h-24">
                <div className="flex items-end space-x-2">
                  <div className="w-2 h-12 bg-orange-500 rounded-t"></div>
                  <div className="w-2 h-16 bg-green-500 rounded-t"></div>
                  <div className="w-2 h-20 bg-purple-500 rounded-t"></div>
                </div>
              </div>
              <div className="flex justify-between text-sm text-white/80 mt-4">
                <span>— Conversion +17%</span>
                <span>— Checkouts +26%</span>
                <span>— MRR +$117K</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">📊</span>
                <p className="text-white/80 text-sm">
                  Bi-weekly optimization sprints with detailed reports and live funnel strategy.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-400 mt-1">🎯</span>
                <p className="text-white/80 text-sm">
                  Everything is built on your ad & funnel data — no fluff or vanity tweaks.
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-white/70 text-sm mb-4">
                Monthly optimization sprints with detailed reports, A/B test results, and strategic recommendations for
                continuous growth.
              </p>
              <Button
                className="cromize-button font-button px-6 py-2"
                onClick={() => window.open("https://calendly.com/cromize/strategy-call", "_blank")}
              >
                Book a Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
