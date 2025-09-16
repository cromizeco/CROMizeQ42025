"use client"
import { useState, useEffect } from "react"
import { Minus, Plus } from "lucide-react"

export function LandingROICalculator() {
  const [monthlyVisitors, setMonthlyVisitors] = useState(10000)
  const [currentCVR, setCurrentCVR] = useState(2.0)
  const [avgOrderValue, setAvgOrderValue] = useState(75)
  const [improvement, setImprovement] = useState(35)

  const [results, setResults] = useState({
    currentConversions: 200,
    currentRevenue: 15000,
    newConversions: 270,
    newRevenue: 20250,
    additionalRevenue: 5250,
    revenueIncrease: 35.0,
    annualIncrease: 63000,
  })

  useEffect(() => {
    const currentConversions = (monthlyVisitors * currentCVR) / 100
    const currentRevenue = currentConversions * avgOrderValue

    const newCVR = currentCVR * (1 + improvement / 100)
    const newConversions = (monthlyVisitors * newCVR) / 100
    const newRevenue = newConversions * avgOrderValue

    const additionalRevenue = newRevenue - currentRevenue
    const revenueIncreasePercent = ((newRevenue - currentRevenue) / currentRevenue) * 100
    const annualIncrease = additionalRevenue * 12

    setResults({
      currentConversions: Math.round(currentConversions),
      currentRevenue: Math.round(currentRevenue),
      newConversions: Math.round(newConversions),
      newRevenue: Math.round(newRevenue),
      additionalRevenue: Math.round(additionalRevenue),
      revenueIncrease: Math.round(revenueIncreasePercent * 100) / 100,
      annualIncrease: Math.round(annualIncrease),
    })
  }, [monthlyVisitors, currentCVR, avgOrderValue, improvement])

  const InputField = ({
    label,
    value,
    onChange,
    min = 0,
    max = 1000000,
    step = 1,
    prefix = "",
    suffix = "",
  }: {
    label: string
    value: number
    onChange: (value: number) => void
    min?: number
    max?: number
    step?: number
    prefix?: string
    suffix?: string
  }) => (
    <div className="space-y-3">
      <label className="text-white font-medium block">{label}</label>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, value - step))}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
        >
          <Minus className="w-4 h-4 text-white" />
        </button>
        <div className="flex-1 relative">
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            min={min}
            max={max}
            step={step}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-center font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          {prefix && <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">{prefix}</span>}
          {suffix && (
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">{suffix}</span>
          )}
        </div>
        <button
          onClick={() => onChange(Math.min(max, value + step))}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
        >
          <Plus className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  )

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-medium mb-4">LANDING PAGE ROI CALCULATOR</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            Calculate Your Landing Page ROI
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto text-balance">
            See how much additional revenue a high-converting landing page could generate for your business.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <InputField
                label="Monthly website visitors"
                value={monthlyVisitors}
                onChange={setMonthlyVisitors}
                min={1000}
                max={1000000}
                step={1000}
              />

              <InputField
                label="Current conversion rate"
                value={currentCVR}
                onChange={setCurrentCVR}
                min={0.1}
                max={20}
                step={0.1}
                suffix="%"
              />

              <InputField
                label="Average order value"
                value={avgOrderValue}
                onChange={setAvgOrderValue}
                min={1}
                max={5000}
                step={5}
                prefix="$"
              />

              <InputField
                label="Expected conversion improvement"
                value={improvement}
                onChange={setImprovement}
                min={10}
                max={100}
                step={5}
                suffix="%"
              />

              {/* Current Stats */}
              <div className="bg-white/5 rounded-xl p-6 space-y-4">
                <h4 className="text-white font-semibold mb-4">Your Current Performance</h4>
                <div className="flex justify-between">
                  <span className="text-gray-300">Monthly conversions</span>
                  <span className="text-white font-semibold">{results.currentConversions.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Monthly revenue</span>
                  <span className="text-white font-semibold">${results.currentRevenue.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 space-y-6 border border-white/20">
              <h4 className="text-white font-semibold text-xl mb-6">With a High-Converting Landing Page</h4>

              <div className="flex justify-between items-center">
                <span className="text-gray-300">New monthly conversions</span>
                <span className="text-white font-semibold text-xl">{results.newConversions.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-300">New monthly revenue</span>
                <span className="text-white font-semibold text-xl">${results.newRevenue.toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-300">Additional monthly revenue</span>
                <span className="text-green-400 font-semibold text-xl">
                  +${results.additionalRevenue.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-300">Revenue increase</span>
                <span className="text-green-400 font-semibold text-xl">+{results.revenueIncrease}%</span>
              </div>

              <div className="border-t border-gray-600 pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Additional annual revenue</span>
                  <span className="text-yellow-400 font-bold text-2xl">${results.annualIncrease.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-yellow-400/10 rounded-xl p-4 mt-6">
                <p className="text-yellow-400 text-sm text-center">
                  ROI on $1,400 investment:{" "}
                  <span className="font-bold">{Math.round((results.annualIncrease / 1400) * 100)}%</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <div className="mb-6">
              <p className="text-white font-semibold mb-2">Ready to turn these projections into reality?</p>
              <p className="text-gray-300">
                Our landing pages typically see 20-40% conversion improvements within the first month.
              </p>
            </div>

            <a
              href="https://calendly.com/cromize/30min"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-block bg-[#fcb218] hover:bg-[#fcb218]/90 text-black font-semibold px-8 py-5 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              Get Your Landing Page Built →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
