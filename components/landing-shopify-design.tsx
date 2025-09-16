"use client"
import { CheckCircle, Code, Zap, Smartphone, Search, BarChart3 } from "lucide-react"

export function LandingShopifyDesign() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            A Fully Custom Landing Page Designed to Convert
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            From click to cart, every pixel and word is built to move your visitors to action. No templates. No fluff.
            Just focused design made for your product, offer, and brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Strategy Card */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6">
              <CheckCircle className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Strategy-first approach</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Based on customer psychology, funnel flow & A/B test insights
            </p>
          </div>

          {/* Copywriting Card */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6">
              <BarChart3 className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Persuasive copywriting</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Hooks, CTAs, FAQs, objections, product claims</p>
          </div>

          {/* Design Card */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6">
              <Smartphone className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Conversion-optimized design</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Built in Figma and tailored to your brand</p>
          </div>

          {/* Development Card */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6">
              <Code className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Developed in your Shopify theme</h3>
            <p className="text-gray-300 text-sm leading-relaxed">SEO-friendly, mobile-first, and blazing fast</p>
          </div>

          {/* Speed Card */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">6-day delivery</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Fast turnaround without sacrificing quality</p>
          </div>

          {/* SEO Card */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-6 lg:p-8">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-6">
              <Search className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">SEO & Performance Optimized</h3>
            <p className="text-gray-300 text-sm leading-relaxed">Built for speed, search engines, and conversions</p>
          </div>
        </div>
      </div>
    </section>
  )
}
