"use client"

import { useState } from "react"
import { Target, Users, ShoppingCart, Heart } from "lucide-react"

const stages = [
  {
    id: "awareness",
    title: "Awareness Stage",
    icon: Target,
    color: "bg-yellow-500",
    textColor: "text-yellow-500",
    content: {
      headline: "Cold Traffic & Discovery",
      subheading: "Grab attention from users who've never heard of you.",
      bullets: [
        "Scroll-stopping visual hooks",
        "Problem-focused headline and value prop",
        "Authority or social proof logos",
        "Education-driven content modules",
        "Low-commitment CTA (e.g., 'Get the Free Guide')",
      ],
    },
    wireframe: {
      title: "Discovery Phase",
      color: "bg-blue-500",
    },
  },
  {
    id: "consideration",
    title: "Consideration Stage",
    icon: Users,
    color: "bg-gray-600",
    textColor: "text-gray-300",
    content: {
      headline: "Build Trust & Stand Out",
      subheading: "Give users the clarity to consider your product over competitors.",
      bullets: [
        "Deep-dive feature breakdowns",
        "Product comparisons or alternatives",
        "How-it-works section",
        "Credibility indicators (testimonials, press)",
        "Case study highlights or transformation stories",
      ],
    },
    wireframe: {
      title: "Comparison Phase",
      color: "bg-purple-500",
    },
  },
  {
    id: "decision",
    title: "Decision Stage",
    icon: ShoppingCart,
    color: "bg-red-500",
    textColor: "text-red-400",
    content: {
      headline: "Remove Friction, Convert Faster",
      subheading: "Drive action with persuasive content and high-converting CTAs.",
      bullets: [
        "Conversion-focused hero (headline, offer, CTA)",
        "Limited-time incentives or urgency elements",
        "One-click checkout or add-to-cart",
        "Testimonials close to CTA",
        "FAQs around hesitation (shipping, returns)",
      ],
    },
    wireframe: {
      title: "Conversion Phase",
      color: "bg-red-500",
    },
  },
  {
    id: "retention",
    title: "Retention Stage",
    icon: Heart,
    color: "bg-purple-600",
    textColor: "text-purple-400",
    content: {
      headline: "Keep Customers Coming Back",
      subheading: "Use landing pages to re-engage buyers and increase LTV.",
      bullets: [
        "Exclusive member or VIP program landing",
        "Refill or repeat purchase upsell",
        "Cross-sell / bundles (Buy 2 Get 1)",
        "Loyalty reward program",
        "Referral or share incentive",
      ],
    },
    wireframe: {
      title: "Retention Phase",
      color: "bg-purple-600",
    },
  },
]

const WireframeContent = ({ stage }: { stage: (typeof stages)[0] }) => {
  const renderAwarenessWireframe = () => (
    <div className="space-y-3">
      {/* Hero Section with Visual Hook */}
      <div className="bg-gray-200 rounded-lg p-4 space-y-3">
        <div className="h-4 bg-gray-400 rounded w-full"></div>
        <div className="h-3 bg-gray-400 rounded w-3/4"></div>
        <div className="h-2 bg-gray-300 rounded w-1/2"></div>
        <div className="h-8 bg-blue-500 rounded-md w-36 flex items-center justify-center">
          <span className="text-white text-xs font-medium">Get Free Guide</span>
        </div>
      </div>

      {/* Short Video/Animated GIF */}
      <div className="bg-gray-200 rounded-lg p-4 flex items-center justify-center relative">
        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
          <div className="w-0 h-0 border-l-[8px] border-l-white border-y-[6px] border-y-transparent ml-1"></div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
          2:30
        </div>
      </div>

      {/* Logos Row - Featured In/Trusted By */}
      <div className="bg-gray-100 rounded-lg p-3">
        <div className="text-center mb-2">
          <div className="h-2 bg-gray-400 rounded w-20 mx-auto"></div>
        </div>
        <div className="flex justify-between space-x-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-6 bg-gray-300 rounded flex-1"></div>
          ))}
        </div>
      </div>

      {/* Mini FAQ Accordion */}
      <div className="space-y-2">
        <div className="bg-gray-200 rounded p-3 flex justify-between items-center">
          <div className="h-2 bg-gray-400 rounded w-2/3"></div>
          <div className="w-4 h-4 bg-gray-400 rounded transform rotate-45"></div>
        </div>
        <div className="bg-gray-200 rounded p-3 flex justify-between items-center">
          <div className="h-2 bg-gray-400 rounded w-1/2"></div>
          <div className="w-4 h-4 bg-gray-400 rounded"></div>
        </div>
        <div className="bg-gray-200 rounded p-3 flex justify-between items-center">
          <div className="h-2 bg-gray-400 rounded w-3/5"></div>
          <div className="w-4 h-4 bg-gray-400 rounded"></div>
        </div>
      </div>

      {/* Lead Magnet Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-2">
        <div className="h-3 bg-blue-600 rounded w-2/3"></div>
        <div className="h-2 bg-blue-400 rounded w-1/2"></div>
        <div className="flex space-x-2">
          <div className="h-8 bg-gray-200 rounded flex-1"></div>
          <div className="h-8 bg-blue-500 rounded px-3 flex items-center">
            <span className="text-white text-xs">Download</span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderConsiderationWireframe = () => (
    <div className="space-y-3">
      {/* Features & Benefits Grid */}
      <div className="grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-200 rounded-lg p-3 space-y-2">
            <div className="w-6 h-6 bg-purple-500 rounded"></div>
            <div className="h-2 bg-gray-400 rounded w-full"></div>
            <div className="h-2 bg-gray-300 rounded w-2/3"></div>
            <div className="h-1.5 bg-gray-300 rounded w-1/2"></div>
          </div>
        ))}
      </div>

      {/* Interactive Comparison Table */}
      <div className="bg-gray-200 rounded-lg p-3 space-y-2">
        <div className="flex justify-between items-center">
          <div className="h-2 bg-gray-400 rounded w-1/4"></div>
          <div className="h-2 bg-purple-500 rounded w-1/4 font-bold"></div>
          <div className="h-2 bg-gray-400 rounded w-1/4"></div>
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex justify-between items-center">
            <div className="h-2 bg-gray-300 rounded w-1/3"></div>
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-1 bg-white rounded"></div>
            </div>
            <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-0.5 bg-white rounded"></div>
            </div>
          </div>
        ))}
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-200 rounded-lg p-3 space-y-2">
        <div className="h-2 bg-purple-500 rounded w-1/2"></div>
        <div className="flex justify-between">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center space-y-1">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {i}
              </div>
              <div className="h-1 bg-gray-400 rounded w-12"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Pull Quotes/Testimonial Carousel */}
      <div className="bg-gray-200 rounded-lg p-3 space-y-2">
        <div className="flex justify-between items-center">
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            ))}
          </div>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          </div>
        </div>
        <div className="h-2 bg-gray-400 rounded w-full"></div>
        <div className="h-2 bg-gray-300 rounded w-3/4"></div>
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
          <div className="h-1.5 bg-gray-400 rounded w-1/3"></div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex justify-between space-x-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-green-100 border border-green-300 rounded p-2 flex-1 text-center">
            <div className="w-4 h-4 bg-green-500 rounded mx-auto mb-1"></div>
            <div className="h-1 bg-green-600 rounded w-2/3 mx-auto"></div>
          </div>
        ))}
      </div>

      {/* Sticky CTA Button */}
      <div className="bg-purple-500 rounded-lg p-2 text-center">
        <span className="text-white text-xs font-medium">Learn More</span>
      </div>
    </div>
  )

  const renderDecisionWireframe = () => (
    <div className="space-y-3">
      {/* Sticky Add-to-Cart Bar */}
      <div className="bg-red-500 rounded-lg p-3 flex justify-between items-center">
        <div className="text-white text-xs font-medium">Limited Time: 50% Off</div>
        <div className="bg-white rounded px-3 py-1">
          <span className="text-red-500 text-xs font-bold">$49</span>
        </div>
      </div>

      {/* Offer Banner */}
      <div className="bg-yellow-400 rounded-lg p-2 text-center relative">
        <span className="text-black text-xs font-bold">FREE SHIPPING + 30% OFF TODAY</span>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">!</span>
        </div>
      </div>

      {/* Scarcity Counter */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-3 space-y-2">
        <div className="text-center">
          <div className="h-2 bg-red-500 rounded w-1/2 mx-auto"></div>
          <div className="text-xs text-red-600 mt-1 font-medium">Only 3 left in stock!</div>
        </div>
        <div className="flex justify-center space-x-2">
          {["12", "34", "56"].map((time, i) => (
            <div key={i} className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              {time}
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Flow Steps */}
      <div className="bg-gray-100 rounded-lg p-3">
        <div className="flex justify-between items-center mb-2">
          <div className="h-2 bg-gray-400 rounded w-1/3"></div>
        </div>
        <div className="flex justify-between items-center">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  i === 1 ? "bg-red-500 text-white" : "bg-gray-300 text-gray-600"
                }`}
              >
                {i}
              </div>
              {i < 3 && <div className="w-8 h-0.5 bg-gray-300 mx-2"></div>}
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Close to CTA */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-3 space-y-2">
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-2 h-2 bg-yellow-400 rounded-full"></div>
          ))}
        </div>
        <div className="h-2 bg-gray-400 rounded w-full"></div>
        <div className="h-1.5 bg-gray-300 rounded w-2/3"></div>
      </div>

      {/* Money-Back Guarantee Block */}
      <div className="bg-green-100 border border-green-300 rounded-lg p-3 text-center space-y-2">
        <div className="w-8 h-8 bg-green-500 rounded-full mx-auto flex items-center justify-center">
          <div className="w-4 h-2 bg-white rounded"></div>
        </div>
        <div className="h-2 bg-green-600 rounded w-2/3 mx-auto"></div>
        <div className="h-1.5 bg-green-500 rounded w-1/2 mx-auto"></div>
      </div>

      {/* Final CTA */}
      <div className="bg-red-600 rounded-lg p-3 text-center">
        <span className="text-white text-sm font-bold">Buy Now Risk-Free</span>
      </div>
    </div>
  )

  const renderRetentionWireframe = () => (
    <div className="space-y-3">
      {/* Personalized Hero for Returning Customers */}
      <div className="bg-purple-100 rounded-lg p-3 space-y-2">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
          <div className="h-2 bg-purple-600 rounded w-1/2"></div>
        </div>
        <div className="h-3 bg-purple-600 rounded w-2/3"></div>
        <div className="h-2 bg-purple-400 rounded w-1/2"></div>
        <div className="bg-purple-600 rounded px-3 py-1 w-fit">
          <span className="text-white text-xs">Welcome Back, VIP!</span>
        </div>
      </div>

      {/* Reorder/Subscription CTA Block */}
      <div className="bg-gray-200 rounded-lg p-3 space-y-2">
        <div className="flex justify-between items-center">
          <div className="h-2 bg-gray-400 rounded w-1/2"></div>
          <div className="bg-purple-600 rounded px-2 py-1">
            <span className="text-white text-xs">Auto-Refill</span>
          </div>
        </div>
        <div className="h-2 bg-gray-300 rounded w-1/3"></div>
        <div className="flex space-x-2">
          <div className="bg-gray-300 rounded px-2 py-1 flex-1 text-center">
            <span className="text-xs">One-Time</span>
          </div>
          <div className="bg-purple-600 rounded px-2 py-1 flex-1 text-center">
            <span className="text-white text-xs">Subscribe & Save</span>
          </div>
        </div>
      </div>

      {/* Upsell Modules / Product Bundles */}
      <div className="grid grid-cols-2 gap-2">
        {[1, 2].map((i) => (
          <div key={i} className="bg-gray-200 rounded-lg p-2 space-y-1">
            <div className="h-8 bg-gray-300 rounded"></div>
            <div className="h-1.5 bg-gray-400 rounded w-full"></div>
            <div className="bg-yellow-400 rounded text-center py-1">
              <span className="text-xs font-bold">Buy 2 Get 1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-gray-600">$89</span>
              <span className="text-xs font-bold">$59</span>
            </div>
          </div>
        ))}
      </div>

      {/* Referral Program Visual */}
      <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 space-y-2">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 bg-yellow-500 rounded-full"></div>
          <div className="h-2 bg-yellow-600 rounded w-1/2"></div>
        </div>
        <div className="h-2 bg-yellow-400 rounded w-2/3"></div>
        <div className="bg-yellow-500 rounded px-2 py-1 text-center">
          <span className="text-white text-xs font-bold">Refer & Earn $10</span>
        </div>
      </div>

      {/* Reward Points Tracker */}
      <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 space-y-2">
        <div className="flex justify-between items-center">
          <div className="h-2 bg-yellow-600 rounded w-1/3"></div>
          <div className="text-xs text-yellow-700 font-bold">1,250 pts</div>
        </div>
        <div className="w-full bg-yellow-200 rounded-full h-2">
          <div className="bg-yellow-500 h-2 rounded-full w-3/4"></div>
        </div>
        <div className="text-xs text-center text-yellow-700">250 pts to next reward</div>
      </div>

      {/* Re-Engagement Email Opt-In */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 space-y-2">
        <div className="h-2 bg-purple-600 rounded w-2/3"></div>
        <div className="h-1.5 bg-purple-400 rounded w-1/2"></div>
        <div className="flex space-x-2">
          <div className="h-6 bg-gray-200 rounded flex-1"></div>
          <div className="bg-purple-600 rounded px-2 py-1">
            <span className="text-white text-xs">Get VIP Deal</span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderWireframe = () => {
    switch (stage.id) {
      case "awareness":
        return renderAwarenessWireframe()
      case "consideration":
        return renderConsiderationWireframe()
      case "decision":
        return renderDecisionWireframe()
      case "retention":
        return renderRetentionWireframe()
      default:
        return renderAwarenessWireframe()
    }
  }

  return (
    <div className={`${stage.wireframe.color} rounded-2xl p-6 space-y-4`}>
      <div className="flex items-center space-x-3 mb-4">
        <Target className="w-6 h-6 text-white" />
        <h3 className="text-white font-semibold text-lg">{stage.wireframe.title}</h3>
      </div>

      {/* Mobile Wireframe Container */}
      <div className="bg-gray-800 rounded-2xl p-4 max-w-sm mx-auto">
        {/* Phone Frame */}
        <div className="bg-white rounded-xl p-4 shadow-lg min-h-[500px]">
          {/* Status Bar */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
            <div className="text-xs text-black font-medium">9:41</div>
            <div className="flex space-x-1">
              <div className="w-4 h-2 bg-black rounded-sm"></div>
              <div className="w-2 h-2 bg-black rounded-full"></div>
            </div>
          </div>

          {/* Wireframe Content */}
          {renderWireframe()}
        </div>
      </div>
    </div>
  )
}

export default function LandingCustomerJourneyWireframes() {
  const [activeStage, setActiveStage] = useState("awareness")

  const currentStage = stages.find((stage) => stage.id === activeStage) || stages[0]

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-12 bg-gray-900 rounded-2xl p-2 max-w-4xl mx-auto">
          {stages.map((stage) => {
            const Icon = stage.icon
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStage(stage.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 flex-1 min-w-0 ${
                  activeStage === stage.id
                    ? `${stage.color} text-black font-semibold shadow-lg`
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="truncate text-sm md:text-base">{stage.title}</span>
              </button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{currentStage.content.headline}</h2>
              <p className="text-xl text-gray-300 leading-relaxed">{currentStage.content.subheading}</p>
            </div>

            <div className="space-y-6">
              {currentStage.content.bullets.map((bullet, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-3 h-3 rounded-full ${currentStage.color} flex-shrink-0 mt-2`}></div>
                  <p className="text-gray-300 text-lg leading-relaxed">{bullet}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Wireframe */}
          <div className="lg:sticky lg:top-8">
            <WireframeContent stage={currentStage} />
          </div>
        </div>
      </div>
    </section>
  )
}
