"use client"
import { useEffect, useRef } from "react"

export function LandingPageProcess() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".process-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-in")
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: "01",
      title: "Strategy & Research",
      description:
        "Deep dive into your audience, competitors, and conversion barriers to create a data-driven strategy",
      features: ["Customer psychology analysis", "Competitor research", "Conversion audit", "Strategic brief"],
      icon: "🎯",
    },
    {
      number: "02",
      title: "Copy & Design",
      description: "Persuasive copy and conversion-optimized design that speaks directly to your ideal customers",
      features: ["Compelling headlines", "Benefit-focused copy", "Custom Figma design", "Mobile-first approach"],
      icon: "✍️",
    },
    {
      number: "03",
      title: "Development & Launch",
      description: "Fast, SEO-friendly development directly into your Shopify theme with full optimization",
      features: ["Shopify integration", "Speed optimization", "Mobile responsive", "Analytics setup"],
      icon: "🚀",
    },
  ]

  return (
    <section ref={sectionRef} className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
            How We Build Landing Pages That Convert
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto text-balance">
            Our proven 3-step process combines strategy, psychology, and technical excellence to create landing pages
            that turn visitors into customers.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="process-card opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <div className="bg-black/40 border border-white/20 backdrop-blur-xl rounded-2xl p-8 h-full hover:bg-black/50 transition-all duration-300 group">
                {/* Step Number */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center">
                    <span className="text-black font-bold text-xl">{step.number}</span>
                  </div>
                  <div className="text-3xl">{step.icon}</div>
                </div>

                {/* Content */}
                <h3 className="text-xl lg:text-2xl font-semibold text-white mb-4 group-hover:text-yellow-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{step.description}</p>

                {/* Features */}
                <ul className="space-y-3">
                  {step.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-400 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg mb-4">
            Start Your Landing Page Project
          </button>
          <p className="text-gray-400 text-lg">Get strategy, copy, design, and development in just 6 days</p>
        </div>
      </div>

      <style jsx>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  )
}
