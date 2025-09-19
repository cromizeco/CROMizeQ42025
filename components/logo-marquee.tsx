"use client"
import { useState } from "react"
import Image from "next/image"

interface LogoMarqueeProps {
  showTitle?: boolean
}

export function LogoMarquee({ showTitle = true }: LogoMarqueeProps) {
  const [pausedRow, setPausedRow] = useState<string | null>(null)

  const logos = [
    { name: "Earthraga", content: "ER", color: "text-black", bg: "bg-green-600", result: "+203% Conversion Rate" },
    { name: "Vriksha Veda", content: "VV", color: "text-black", bg: "bg-emerald-600", result: "+127% Conversion Rate" },
    { name: "Just Herbs", content: "JH", color: "text-black", bg: "bg-amber-600", result: "+78% Add-to-Cart Rate" },
    { name: "Daily Greens", content: "DG", color: "text-black", bg: "bg-green-500", result: "2.3× Add-to-Cart Rate" },
    { name: "Adil Qadri", content: "AQ", color: "text-black", bg: "bg-purple-600", result: "+47% Mobile CVR" },
    {
      name: "Skitbit",
      content: "SK",
      color: "text-white",
      bg: "bg-slate-800",
      result: "+156% Revenue",
    },
  ]

  const secondRowLogos = [
    { name: "Pure Nutrition", content: "PN", color: "text-black", bg: "bg-blue-600", result: "+89% Conversion Rate" },
    { name: "Wellness Co", content: "WC", color: "text-black", bg: "bg-teal-600", result: "+134% Revenue" },
    { name: "Organic Store", content: "OS", color: "text-black", bg: "bg-orange-600", result: "+67% Add-to-Cart" },
    { name: "Health Plus", content: "HP", color: "text-black", bg: "bg-red-600", result: "+98% Mobile CVR" },
    {
      name: "ESJ",
      content: "ESJ",
      color: "text-white",
      bg: "bg-purple-900",
      result: "+178% Revenue",
    },
    { name: "Nature's Best", content: "NB", color: "text-white", bg: "bg-indigo-800", result: "+145% Conversion" },
  ]

  const LogoCard = ({ logo, rowId }: { logo: any; rowId: string }) => {
    return (
      <div
        className="flex-shrink-0 mx-3"
        onMouseEnter={() => setPausedRow(rowId)}
        onMouseLeave={() => setPausedRow(null)}
      >
        <div className="w-36 h-16 sm:w-40 sm:h-18 lg:w-44 lg:h-20 rounded-2xl bg-black/40 border border-white/20 backdrop-blur-xl flex items-center justify-center relative">
          {logo.image ? (
            <div className="relative w-20 h-8 sm:w-24 sm:h-10 lg:w-28 lg:h-12">
              <Image
                src={logo.image || "/placeholder.svg"}
                alt={`${logo.name} logo - CRO client with ${logo.result}`}
                fill
                className="object-contain opacity-90"
                sizes="(min-width: 1024px) 160px, (min-width: 640px) 144px, 128px"
              />
            </div>
          ) : (
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${logo.bg} flex items-center justify-center`}>
              <span className={`text-sm sm:text-lg font-bold ${logo.color}`}>{logo.content}</span>
            </div>
          )}

          <div
            className="absolute -top-1 -right-1 text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap"
            style={{
              backgroundColor: "#FCB218 !important",
              color: "#000000 !important",
              border: "none !important",
            }}
          >
            {logo.result}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="text-white py-12 sm:py-16 overflow-hidden">
      <div className="container mx-auto px-4">
        {showTitle && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight text-balance">
              Trusted by 180+ Fast-Growth Brands
            </h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-pretty">
              Join hundreds of successful ecommerce brands who've boosted their conversions with our proven CRO
              strategies.
            </p>
          </div>
        )}

        {/* Logo Marquee */}
        <div className="relative">
          {/* First Row - Scrolling Right */}
          <div className="flex overflow-hidden mb-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className={`flex animate-scroll-right whitespace-nowrap ${pausedRow === "first" ? "animation-play-state-paused" : ""}`}
              style={{
                animationPlayState: pausedRow === "first" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {[...logos, ...logos, ...logos].map((logo, index) => (
                <LogoCard key={`first-${index}`} logo={logo} rowId="first" />
              ))}
            </div>
          </div>

          {/* Second Row - Scrolling Left */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className={`flex animate-scroll-left whitespace-nowrap ${pausedRow === "second" ? "animation-play-state-paused" : ""}`}
              style={{
                animationPlayState: pausedRow === "second" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {[...secondRowLogos, ...secondRowLogos, ...secondRowLogos].map((logo, index) => (
                <LogoCard key={`second-${index}`} logo={logo} rowId="second" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
