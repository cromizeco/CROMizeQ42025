"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null)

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

  return (
    <section id="process" className="container mx-auto px-4 py-16 sm:py-20" ref={sectionRef}>
      <div className="text-center mb-16 max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-white leading-[1.1] mb-6 tracking-[-0.02em] text-balance">
          Here's How We Help You Convert More Customers
        </h2>
        <p className="text-lg sm:text-xl text-white/80 font-body leading-[1.4] max-w-2xl mx-auto tracking-[-0.01em]">
          Simple, strategic, and proven to work for 6-8 figure brands
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#fcb218]/20 via-[#fcb218]/60 to-[#fcb218]/20 -translate-y-1/2 z-0"></div>

        <div className="grid gap-8 lg:grid-cols-3 relative z-10">
          <div className="process-card opacity-0 translate-y-8 transition-all duration-700 ease-out liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl rounded-xl p-8 relative group hover:bg-white/10 hover:border-[#fcb218]/30 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0">
              <div className="w-12 h-12 bg-[#fcb218] rounded-full flex items-center justify-center text-black font-bold text-lg shadow-lg">
                01
              </div>
            </div>

            <div className="pt-8 lg:pt-4 text-center lg:text-left">
              <h3 className="text-xl lg:text-2xl text-white font-heading leading-[1.2] tracking-[-0.01em] mb-4">
                Clarity Audit & Teardown
              </h3>
              <p className="text-white/80 text-base font-body leading-[1.5] mb-4 tracking-[-0.005em]">
                We start with a free teardown of your store — identifying conversion blockers, layout issues, and
                messaging gaps.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-[#fcb218] text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Free conversion analysis</span>
              </div>
            </div>
          </div>

          <div className="process-card opacity-0 translate-y-8 transition-all duration-700 ease-out liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl rounded-xl p-8 relative group hover:bg-white/10 hover:border-[#fcb218]/30 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0">
              <div className="w-12 h-12 bg-[#fcb218] rounded-full flex items-center justify-center text-black font-bold text-lg shadow-lg">
                02
              </div>
            </div>

            <div className="pt-8 lg:pt-4 text-center lg:text-left">
              <h3 className="text-xl lg:text-2xl text-white font-heading leading-[1.2] tracking-[-0.01em] mb-4">
                Conversion Strategy & Page Build
              </h3>
              <p className="text-white/80 text-base font-body leading-[1.5] mb-4 tracking-[-0.005em]">
                We craft a custom landing page or CRO roadmap, fully coded in your Shopify theme. No templates. Just
                data-backed decisions.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-[#fcb218] text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Custom coded, no templates</span>
              </div>
            </div>
          </div>

          <div className="process-card opacity-0 translate-y-8 transition-all duration-700 ease-out liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl rounded-xl p-8 relative group hover:bg-white/10 hover:border-[#fcb218]/30 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0">
              <div className="w-12 h-12 bg-[#fcb218] rounded-full flex items-center justify-center text-black font-bold text-lg shadow-lg">
                03
              </div>
            </div>

            <div className="pt-8 lg:pt-4 text-center lg:text-left">
              <h3 className="text-xl lg:text-2xl text-white font-heading leading-[1.2] tracking-[-0.01em] mb-4">
                Continuous Optimization (Optional)
              </h3>
              <p className="text-white/80 text-base font-body leading-[1.5] mb-4 tracking-[-0.005em]">
                Run monthly A/B tests, analyze user data, and uncover new growth levers — without lifting a finger.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-[#fcb218] text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Monthly A/B testing included</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <Button asChild className="cromize-button font-button px-8 py-4 text-lg">
          <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
            Get My Free Store Teardown
          </a>
        </Button>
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
