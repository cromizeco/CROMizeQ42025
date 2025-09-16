"use client"
import { useState } from "react"

export function LandingBrandShowcase() {
  const [activeTab, setActiveTab] = useState("plantmade")

  const brands = [
    {
      id: "plantmade",
      name: "Plantmade",
      industry: "Hair Care",
      color: "from-green-600 to-green-800",
    },
    {
      id: "luxetech",
      name: "LuxeTech",
      industry: "Electronics",
      color: "from-blue-600 to-blue-800",
    },
    {
      id: "zenfit",
      name: "ZenFit",
      industry: "Fitness",
      color: "from-purple-600 to-purple-800",
    },
    {
      id: "artisan",
      name: "Artisan Co",
      industry: "Home Decor",
      color: "from-orange-600 to-orange-800",
    },
    {
      id: "mindful",
      name: "Mindful",
      industry: "Wellness",
      color: "from-teal-600 to-teal-800",
    },
    {
      id: "velocity",
      name: "Velocity",
      industry: "Sports",
      color: "from-red-600 to-red-800",
    },
  ]

  const renderBrandContent = (brandId: string) => {
    const brandData = {
      plantmade: {
        headline: "8 Reasons Why Thousands of Men Are Switching to The Core",
        subheadline: "Plant-powered ingredients for healthier, stronger hair in 90 days or you don't pay",
        cta: "Shop The Core Now",
        rating: "4.8/5 Stars",
        customers: "90,000+ hair-growing users",
        features: ["Natural Ingredients", "90-Day Guarantee", "Clinically Tested"],
        media: ["Vogue", "BuzzFeed", "The Everygirl", "Glamour"],
      },
      luxetech: {
        headline: "Revolutionary Tech That Changes Everything",
        subheadline: "Premium electronics designed for the modern lifestyle with cutting-edge innovation",
        cta: "Discover Innovation",
        rating: "4.9/5 Stars",
        customers: "50,000+ tech enthusiasts",
        features: ["Premium Design", "Latest Technology", "Lifetime Support"],
        media: ["TechCrunch", "Wired", "The Verge", "Engadget"],
      },
      zenfit: {
        headline: "Transform Your Body in 30 Days",
        subheadline: "Science-backed fitness programs that deliver real results without the gym",
        cta: "Start Your Journey",
        rating: "4.7/5 Stars",
        customers: "75,000+ fitness transformations",
        features: ["Home Workouts", "Nutrition Plans", "Personal Coaching"],
        media: ["Men's Health", "Shape", "Fitness", "Women's Health"],
      },
      artisan: {
        headline: "Handcrafted Home Decor That Tells Your Story",
        subheadline: "Unique pieces made by skilled artisans to transform your living space",
        cta: "Shop Collection",
        rating: "4.8/5 Stars",
        customers: "25,000+ happy homes",
        features: ["Handmade Quality", "Sustainable Materials", "Custom Options"],
        media: ["Architectural Digest", "Elle Decor", "House Beautiful", "Better Homes"],
      },
      mindful: {
        headline: "Find Your Inner Peace in Just 10 Minutes Daily",
        subheadline: "Meditation and wellness tools backed by neuroscience for lasting mental clarity",
        cta: "Begin Your Practice",
        rating: "4.9/5 Stars",
        customers: "100,000+ mindful practitioners",
        features: ["Guided Meditation", "Sleep Stories", "Stress Relief"],
        media: ["Psychology Today", "Mindful", "Headspace", "Calm"],
      },
      velocity: {
        headline: "Gear That Gives You The Competitive Edge",
        subheadline: "Professional-grade sports equipment trusted by athletes worldwide",
        cta: "Gear Up Now",
        rating: "4.8/5 Stars",
        customers: "200,000+ athletes",
        features: ["Pro Performance", "Durability Tested", "Athlete Approved"],
        media: ["ESPN", "Sports Illustrated", "Runner's World", "Outside"],
      },
    }

    const brand = brandData[brandId as keyof typeof brandData]
    const brandInfo = brands.find((b) => b.id === brandId)

    return (
      <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
        {/* Header with brand gradient */}
        <div className={`h-4 bg-gradient-to-r ${brandInfo?.color}`}></div>

        <div className="p-8">
          {/* Brand Logo Area */}
          <div className="text-center mb-8">
            <div
              className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${brandInfo?.color} mb-4`}
            >
              <span className="text-white font-bold text-xl drop-shadow-sm">{brandInfo?.name.charAt(0)}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{brand.headline}</h3>
            <p className="text-gray-600 text-lg leading-relaxed">{brand.subheadline}</p>
          </div>

          {/* CTA Button */}
          <div className="text-center mb-8">
            <button
              className={`bg-gradient-to-r ${brandInfo?.color} text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 shadow-md`}
            >
              <span className="drop-shadow-sm">{brand.cta}</span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
            <span className="text-gray-700 font-medium">{brand.rating}</span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600">{brand.customers}</span>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {brand.features.map((feature, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-green-600 text-sm">✓</span>
                </div>
                <span className="text-sm font-medium text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* Media Mentions */}
          <div className="border-t pt-6">
            <p className="text-center text-gray-500 text-sm mb-4">As featured in</p>
            <div className="flex justify-center items-center gap-6 flex-wrap">
              {brand.media.map((outlet, index) => (
                <div key={index} className="text-gray-400 font-medium text-sm px-3 py-1 bg-gray-50 rounded-lg">
                  {outlet}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            Landing Pages Trusted by 6-8 Figure Brands to Scale Smarter
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            See how industry leaders use conversion-focused design to turn visitors into customers. Each page is
            strategically crafted for maximum impact and measurable results.
          </p>
        </div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4 bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-2 max-w-5xl mx-auto">
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => setActiveTab(brand.id)}
                className={`px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-xl font-medium transition-all duration-300 text-xs sm:text-sm lg:text-base min-w-0 flex-shrink-0 ${
                  activeTab === brand.id
                    ? "bg-yellow-400 text-black shadow-lg"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <span className="block">{brand.name}</span>
                <span className="hidden sm:block text-xs opacity-70 mt-0.5">{brand.industry}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Brand Content */}
        <div className="max-w-5xl mx-auto">{renderBrandContent(activeTab)}</div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get Your Conversion Audit
          </button>
          <p className="text-gray-400 mt-4 text-lg">
            Free strategy session to identify what's limiting your conversions
          </p>
        </div>
      </div>
    </section>
  )
}
