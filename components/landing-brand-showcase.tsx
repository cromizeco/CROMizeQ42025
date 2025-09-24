"use client"
import { useState } from "react"

export function LandingBrandShowcase() {
  const [activeTab, setActiveTab] = useState("malie")

  const brands = [
    {
      id: "malie",
      name: "Malie",
      industry: "Fashion",
      color: "from-green-600 to-green-800",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Malie%20Official.png-RVkLLIpo82n1VNr5M3sAydXmag1gSO.jpeg",
    },
    {
      id: "quirkies",
      name: "Quirkies",
      industry: "Street Wear",
      color: "from-gray-700 to-gray-900",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Querkies%20Homepage%20Design.png-2cJslNeHudYwlov4Ron604skcTh8UJ.jpeg",
    },
    {
      id: "alphasole",
      name: "Alpha Sole",
      industry: "Footwear",
      color: "from-orange-600 to-orange-800",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/AlphaSole%20Design-qv4RBKlbb66txDidYABMqPnqvoehIo.png",
    },
    {
      id: "supple",
      name: "Supple",
      industry: "Skin Care",
      color: "from-green-500 to-green-700",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Supple%20Design-OifHJgbSNgnCtmCOE6dbjTV8ZuNb5P.png",
    },
    {
      id: "h2colo",
      name: "H2Colo",
      industry: "Beverages",
      color: "from-blue-500 to-green-500",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/H2coco%20Revamp%20Homepage-pHHYFHxxADQJ8vQvTD878piDNaHhxO.png",
    },
    {
      id: "voight",
      name: "Voight",
      industry: "Inner Wear",
      color: "from-pink-500 to-pink-700",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Voight%20Design.png-D0YqBfkJeCTJoC3nvEUW6r0pYD1wG6.jpeg",
    },
  ]

  const renderBrandContent = (brandId: string) => {
    const brandInfo = brands.find((b) => b.id === brandId)

    return (
      <div className="w-full max-w-6xl mx-auto">
        {/* Brand Image with Scroll - Full Width */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
          <div className={`h-4 bg-gradient-to-r ${brandInfo?.color}`}></div>
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="text-center mb-6">
              <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{brandInfo?.name}</h4>
              <p className="text-lg sm:text-xl text-gray-600">{brandInfo?.industry}</p>
            </div>
            {/* Scrollable Image Container - Spacious and Full Width */}
            <div className="relative">
              <div
                className="h-[500px] sm:h-[600px] lg:h-[700px] xl:h-[800px] overflow-y-auto rounded-xl border border-gray-200 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400 transition-colors"
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "#d1d5db #f3f4f6",
                }}
              >
                <img
                  src={brandInfo?.image || "/placeholder.svg"}
                  alt={`${brandInfo?.name} landing page design - ${brandInfo?.industry} conversion optimized website showcasing premium user experience and high-converting layout`}
                  className="w-full h-auto object-top cursor-grab active:cursor-grabbing"
                  loading="lazy"
                  draggable={false}
                />
              </div>
              {/* Enhanced Scroll Indicator */}
              <div className="absolute bottom-4 right-4 bg-black/80 text-white text-sm px-3 py-2 rounded-full flex items-center gap-2 backdrop-blur-sm">
                <span>Scroll to explore</span>
                <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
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
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4 bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-2 max-w-6xl mx-auto">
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
                <span className="block font-semibold">{brand.name}</span>
                <span className="block text-xs opacity-70 mt-0.5">{brand.industry}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Brand Content - Full Width */}
        <div className="w-full">{renderBrandContent(activeTab)}</div>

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
