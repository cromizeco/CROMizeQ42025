"use client"
import { useState } from "react"
import { ChevronDown, Target, Users, ShoppingCart, Heart } from "lucide-react"

export function LandingFunnelTabs() {
  const [activeTab, setActiveTab] = useState("awareness")

  const funnelStages = [
    {
      id: "awareness",
      title: "Awareness Stage",
      subtitle: "Cold Traffic & Discovery",
      description: "Capture attention from users who don't know your brand yet",
      icon: Target,
      features: [
        "Problem-focused headlines that resonate",
        "Social proof and credibility indicators",
        "Educational content that builds trust",
        "Low-commitment lead magnets",
      ],
      mobileGraphic: (
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5" />
            <span className="font-semibold">Discovery Phase</span>
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-white/30 rounded w-full"></div>
            <div className="h-3 bg-white/30 rounded w-3/4"></div>
            <div className="h-8 bg-white/90 rounded flex items-center justify-center mt-3">
              <span className="text-blue-600 font-medium text-sm">Learn More</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "consideration",
      title: "Consideration Stage",
      subtitle: "Warm Traffic & Evaluation",
      description: "Convert visitors who are comparing solutions",
      icon: Users,
      features: [
        "Feature comparisons and benefits",
        "Detailed product demonstrations",
        "Customer testimonials and reviews",
        "Risk-reversal guarantees",
      ],
      mobileGraphic: (
        <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5" />
            <span className="font-semibold">Comparison Mode</span>
          </div>
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="h-3 bg-white/30 rounded flex-1"></div>
              <div className="h-3 bg-white/30 rounded flex-1"></div>
            </div>
            <div className="h-6 bg-white/20 rounded"></div>
            <div className="h-8 bg-white/90 rounded flex items-center justify-center">
              <span className="text-green-600 font-medium text-sm">Compare Now</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "decision",
      title: "Decision Stage",
      subtitle: "Hot Traffic & Purchase Intent",
      description: "Close the deal with high-intent visitors",
      icon: ShoppingCart,
      features: [
        "Strong value propositions and offers",
        "Urgency and scarcity elements",
        "Clear pricing and purchase flow",
        "Objection-handling content",
      ],
      mobileGraphic: (
        <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-semibold">Ready to Buy</span>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-white/30 rounded w-2/3"></div>
            <div className="h-6 bg-yellow-400 rounded text-center flex items-center justify-center">
              <span className="text-black font-bold text-sm">$49.99</span>
            </div>
            <div className="h-10 bg-white/90 rounded flex items-center justify-center">
              <span className="text-red-600 font-bold text-sm">BUY NOW</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "retention",
      title: "Retention Stage",
      subtitle: "Existing Customers & Upsells",
      description: "Maximize lifetime value from current customers",
      icon: Heart,
      features: [
        "Personalized product recommendations",
        "Loyalty program integration",
        "Cross-sell and upsell opportunities",
        "Customer success stories",
      ],
      mobileGraphic: (
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl p-4 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5" />
            <span className="font-semibold">VIP Customer</span>
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-white/30 rounded w-full"></div>
            <div className="flex gap-1">
              <div className="h-3 bg-yellow-400 rounded w-4"></div>
              <div className="h-3 bg-yellow-400 rounded w-4"></div>
              <div className="h-3 bg-yellow-400 rounded w-4"></div>
              <div className="h-3 bg-yellow-400 rounded w-4"></div>
              <div className="h-3 bg-yellow-400 rounded w-4"></div>
            </div>
            <div className="h-8 bg-white/90 rounded flex items-center justify-center">
              <span className="text-purple-600 font-medium text-sm">Upgrade</span>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            Perfect for Any Funnel Stage
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            Whether you're targeting cold traffic or existing customers, we design landing pages optimized for every
            stage of your funnel.
          </p>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden lg:block">
          <div className="flex justify-center mb-8">
            <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-2 flex">
              {funnelStages.map((stage) => {
                const IconComponent = stage.icon
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveTab(stage.id)}
                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                      activeTab === stage.id ? "bg-yellow-400 text-black" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {stage.title}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-8 lg:p-12">
            {funnelStages.map((stage) => (
              <div key={stage.id} className={`${activeTab === stage.id ? "block" : "hidden"}`}>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="mb-6">
                      <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-2">{stage.title}</h3>
                      <p className="text-yellow-400 font-medium mb-4">{stage.subtitle}</p>
                      <p className="text-gray-300 text-lg leading-relaxed">{stage.description}</p>
                    </div>

                    <ul className="space-y-3">
                      {stage.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative">
                    <div className="max-w-xs mx-auto">{stage.mobileGraphic}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden space-y-4">
          {funnelStages.map((stage) => {
            const IconComponent = stage.icon
            return (
              <div
                key={stage.id}
                className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveTab(activeTab === stage.id ? "" : stage.id)}
                  className="w-full p-6 text-left flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-5 h-5 text-yellow-400" />
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">{stage.title}</h3>
                      <p className="text-yellow-400 text-sm">{stage.subtitle}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      activeTab === stage.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeTab === stage.id && (
                  <div className="px-6 pb-6 border-t border-white/10">
                    <p className="text-gray-300 mb-4 mt-4">{stage.description}</p>
                    <div className="mb-4">{stage.mobileGraphic}</div>
                    <ul className="space-y-2">
                      {stage.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
