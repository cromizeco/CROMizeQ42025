"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface FeaturesContent {
  title: string
  subtitle: string
}

const defaultContent: FeaturesContent = {
  title: "We Fix the Real Reason Your Store Isn't Converting",
  subtitle: "Most Shopify stores don't have a traffic problem. They have a clarity problem.",
}

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("cromize-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.features) {
          setContent(parsed.features)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <div className="text-center mb-12 max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading tracking-tight text-white leading-[1.2] mb-6 tracking-[-0.02em]">
          {content.title}
        </h2>

        <p className="text-lg sm:text-xl text-white/80 font-body leading-relaxed mb-8 max-w-3xl mx-auto">
          {content.subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="flex items-start gap-3 text-left">
            <div className="w-2 h-2 bg-[#fcb218] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-white/90 font-body text-base">Turn more visitors into paying customers</p>
          </div>
          <div className="flex items-start gap-3 text-left">
            <div className="w-2 h-2 bg-[#fcb218] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-white/90 font-body text-base">Build landing pages that actually convert</p>
          </div>
          <div className="flex items-start gap-3 text-left">
            <div className="w-2 h-2 bg-[#fcb218] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-white/90 font-body text-base">Run data-backed tests to lift conversions</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 max-w-7xl mx-auto">
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader className="pb-4">
            <p className="text-xs tracking-widest text-white/70 font-body uppercase">LANDING PAGE DESIGN</p>
            <CardTitle className="mt-2 text-xl lg:text-2xl text-white font-heading leading-[1.3] tracking-[-0.01em]">
              Custom Landing Pages That Printed Revenue From Day One
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-white/90 font-body text-sm font-medium">
                  Luno Skincare (Shopify | DTC Beauty)
                </span>
              </div>
              <p className="text-white/80 text-sm font-body mb-4 leading-relaxed">
                Launched 3 custom advertorials + bundle page in 6 days. All pages were custom-coded in their theme — no
                Replo, no drag-drop builders.
              </p>

              <div className="relative h-32 mb-4">
                <svg className="w-full h-full" viewBox="0 0 300 120">
                  {/* Grid lines */}
                  <defs>
                    <linearGradient id="aovGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#fcb218" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#fcb218" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="roasGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Grid */}
                  <g stroke="rgba(255,255,255,0.1)" strokeWidth="0.5">
                    <line x1="0" y1="30" x2="300" y2="30" />
                    <line x1="0" y1="60" x2="300" y2="60" />
                    <line x1="0" y1="90" x2="300" y2="90" />
                  </g>

                  {/* AOV Line */}
                  <path
                    d="M20,90 Q80,70 150,45 T280,25"
                    fill="none"
                    stroke="#fcb218"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path d="M20,90 Q80,70 150,45 T280,25 L280,120 L20,120 Z" fill="url(#aovGradient)" />

                  {/* ROAS Line */}
                  <path
                    d="M20,85 Q100,65 180,35 T280,15"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path d="M20,85 Q100,65 180,35 T280,15 L280,120 L20,120 Z" fill="url(#roasGradient)" opacity="0.7" />

                  {/* Data points */}
                  <circle cx="280" cy="25" r="3" fill="#fcb218" />
                  <circle cx="280" cy="15" r="3" fill="#22c55e" />
                </svg>

                {/* Legend */}
                <div className="absolute bottom-0 left-0 flex gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-[#fcb218]"></div>
                    <span className="text-white/70">AOV +42%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-green-400"></div>
                    <span className="text-white/70">ROAS 3.2x</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-blue-400"></div>
                    <span className="text-white/70">Drop-off -37%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-white/80 font-body">
                <span className="text-[#fcb218] text-base">🛠️</span>
                <span>
                  Built from scratch with full copy, design, and dev — SEO-optimized, mobile-first, fast loading, no
                  templates ever.
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/80 font-body">
                <span className="text-[#fcb218] text-base">📁</span>
                <span>We ship personalized video teardowns + 30-page action docs pre-build.</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-white/70 font-body mb-4 leading-relaxed">
                Get a personalized 15-min teardown video, 30-page PDF with actionable insights, and quick-win checklist
                you can implement in under 24 hours.
              </p>
              <Button asChild className="cromize-button font-button px-6 py-3 rounded-lg w-full sm:w-auto">
                <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                  Book a Call
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader className="pb-4">
            <p className="text-xs tracking-widest text-white/70 font-body uppercase">ONGOING CRO</p>
            <CardTitle className="mt-2 text-xl lg:text-2xl text-white font-heading leading-[1.3] tracking-[-0.01em]">
              Incremental Wins That Compound Into Serious Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-white/90 font-body text-sm font-medium">ALPHAWEAR (Shopify | Activewear)</span>
              </div>
              <p className="text-white/80 text-sm font-body mb-4 leading-relaxed">
                Working with us monthly, they saw predictable growth from small A/B wins.
              </p>

              <div className="relative h-32 mb-4">
                <svg className="w-full h-full" viewBox="0 0 300 120">
                  <defs>
                    <linearGradient id="conversionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#fcb218" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#fcb218" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="checkoutGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="mrrGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Grid */}
                  <g stroke="rgba(255,255,255,0.1)" strokeWidth="0.5">
                    <line x1="0" y1="30" x2="300" y2="30" />
                    <line x1="0" y1="60" x2="300" y2="60" />
                    <line x1="0" y1="90" x2="300" y2="90" />
                  </g>

                  {/* Conversion Line */}
                  <path
                    d="M20,95 Q70,80 120,60 Q170,45 220,35 T280,30"
                    fill="none"
                    stroke="#fcb218"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20,95 Q70,80 120,60 Q170,45 220,35 T280,30 L280,120 L20,120 Z"
                    fill="url(#conversionGradient)"
                  />

                  {/* Checkout Line */}
                  <path
                    d="M20,90 Q90,70 160,50 Q210,35 260,25 T280,20"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* MRR Line */}
                  <path
                    d="M20,85 Q110,60 200,40 Q240,25 280,10"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20,85 Q110,60 200,40 Q240,25 280,10 L280,120 L20,120 Z"
                    fill="url(#mrrGradient)"
                    opacity="0.6"
                  />

                  {/* Data points */}
                  <circle cx="280" cy="30" r="3" fill="#fcb218" />
                  <circle cx="280" cy="20" r="3" fill="#22c55e" />
                  <circle cx="280" cy="10" r="3" fill="#a855f7" />
                </svg>

                {/* Legend */}
                <div className="absolute bottom-0 left-0 flex gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-[#fcb218]"></div>
                    <span className="text-white/70">Conversion +17%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-green-400"></div>
                    <span className="text-white/70">Checkouts +26%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-purple-400"></div>
                    <span className="text-white/70">MRR +$117K</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-white/80 font-body">
                <span className="text-[#fcb218] text-base">📆</span>
                <span>Bi-weekly optimization sprints with detailed reports and live funnel strategy.</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/80 font-body">
                <span className="text-[#fcb218] text-base">🎯</span>
                <span>Everything is built on your ad & funnel data — no fluff or vanity tweaks.</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-white/70 font-body mb-4 leading-relaxed">
                Monthly optimization sprints with detailed reports, A/B test results, and strategic recommendations for
                continuous growth.
              </p>
              <Button asChild className="cromize-button font-button px-6 py-3 rounded-lg w-full sm:w-auto">
                <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                  Book a Call
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
