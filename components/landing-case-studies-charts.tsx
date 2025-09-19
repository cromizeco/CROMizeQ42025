"use client"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from "recharts"

export function LandingCaseStudiesCharts() {
  // Hismile CVR data
  const hismileData = [
    { month: "Jan", before: 2.1, after: 2.1 },
    { month: "Feb", before: 2.3, after: 2.3 },
    { month: "Mar", before: 2.2, after: 2.2 },
    { month: "Apr", before: 2.4, after: 3.5 }, // Landing page launch
    { month: "May", before: 2.1, after: 3.8 },
    { month: "Jun", before: 2.3, after: 4.1 },
  ]

  // CurlLab AOV data
  const curllabData = [
    { month: "Jan", aov: 45, roas: 2.8 },
    { month: "Feb", aov: 47, roas: 2.9 },
    { month: "Mar", aov: 46, roas: 2.7 },
    { month: "Apr", aov: 55, roas: 3.2 }, // Landing page launch
    { month: "May", aov: 58, roas: 3.4 },
    { month: "Jun", aov: 61, roas: 3.6 },
  ]

  return (
    <section id="case-studies" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            Real Results From Real Clients
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            See how our custom landing pages have transformed businesses across different industries.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Hismile Case Study */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-pink-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">HS</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Hismile</h3>
                <p className="text-gray-400">Oral Care</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span className="text-green-400 font-semibold text-lg">+47% lift in CVR</span>
                <span className="text-gray-400">(before/after format)</span>
              </div>
            </div>

            {/* Chart */}
            <div className="h-48 mb-6 bg-gradient-to-br from-green-500/10 to-emerald-600/10 rounded-xl p-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hismileData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="before"
                    stroke="#6B7280"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="after"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: "#10B981", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="text-sm text-gray-300">
              <p className="font-medium text-white mb-2">What we did:</p>
              <p>
                Built product-focused landing page for retargeting funnel with new hook, risk reversal block, and
                optimized mobile layout.
              </p>
            </div>
          </div>

          {/* CurlLab Case Study */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">CL</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">CurlLab</h3>
                <p className="text-gray-400">Hair Care</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <span className="text-yellow-400 font-semibold text-lg">1.2x increase in AOV</span>
                <span className="text-gray-400">and 13% ROAS boost</span>
              </div>
            </div>

            {/* Chart */}
            <div className="h-48 mb-6 bg-gradient-to-br from-yellow-500/10 to-orange-600/10 rounded-xl p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={curllabData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <Area type="monotone" dataKey="aov" stroke="#F59E0B" fill="url(#aovGradient)" strokeWidth={3} />
                  <defs>
                    <linearGradient id="aovGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="text-sm text-gray-300">
              <p className="font-medium text-white mb-2">What we did:</p>
              <p>
                Designed a bundle landing page + FOMO urgency section + split-tested CTA messaging for maximum
                conversion impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
