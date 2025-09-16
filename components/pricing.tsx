"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardHeader } from "@/components/ui/card"
import { CheckCircle2, Star } from "lucide-react"

type Feature = { text: string; muted?: boolean }

const ACCENT = "#FCB218"

function FeatureItem({ text, muted = false }: Feature) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className="mt-0.5 h-4 w-4" style={{ color: ACCENT }} />
      <span className={`text-sm font-body leading-relaxed ${muted ? "text-neutral-500" : "text-neutral-200"}`}>
        {text}
      </span>
    </li>
  )
}

type Currency = "INR" | "USD"

const PRICES: Record<Currency, { ongoing: string; custom: string }> = {
  INR: {
    ongoing: "₹3,16,000", // Updated from ₹3,33,000 to reflect $3800 USD equivalent
    custom: "₹4,17,000",
  },
  USD: {
    ongoing: "$3800", // Updated from $4000 to $3800 as requested
    custom: "$5000",
  },
}

function guessLocalCurrency(): Currency {
  const lang = typeof navigator !== "undefined" ? navigator.language : ""
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : ""
  if (/-(IN|PK|BD)\b/i.test(lang) || /(Kolkata|Karachi|Dhaka)/i.test(tz || "")) return "INR"
  return "USD"
}

export function Pricing() {
  const [currency, setCurrency] = useState<Currency>("USD")

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch("/api/geo", { cache: "no-store" })
        if (!res.ok) throw new Error("geo failed")
        const data = await res.json()
        if (!cancelled) setCurrency(data?.currency === "INR" ? "INR" : "USD")
      } catch {
        if (!cancelled) setCurrency(guessLocalCurrency())
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="pricing" className="text-white py-24" itemScope itemType="https://schema.org/PriceSpecification">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <div className="mx-auto mb-6 inline-flex items-center px-4 py-2 text-sm font-body font-medium tracking-wide bg-transparent border-2 border-[#fcb218] text-[#fcb218] rounded-sm">
            For 6-8 Figure Shopify Brands
          </div>
          <h2 className="text-4xl font-heading tracking-tight sm:text-5xl mb-6" itemProp="name">
            The CRO Engine That Turns Clicks Into Profit
          </h2>
          <p
            className="mx-auto max-w-2xl text-lg text-neutral-400 font-body leading-relaxed subtitle"
            itemProp="description"
          >
            Choose the CRO solution built to scale your store's revenue—not slow it down. Both offers include our proven
            strategies used by top Shopify brands to unlock new growth without hacks or gimmicks.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Ongoing CRO Package */}
          <Card
            className="relative overflow-hidden rounded-2xl liquid-glass shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-col min-h-full"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <CardHeader className="space-y-4 pb-6 flex-1">
              <div className="text-sm text-neutral-400 font-body tracking-wide">💡 Best for Brands Scaling Ads</div>
              <div className="text-2xl font-heading font-bold text-white" itemProp="name">
                Ongoing Landing Page CRO
              </div>
              <div className="text-sm text-neutral-300 font-body mb-4">Every month, you get:</div>

              <ul className="space-y-3 text-sm text-neutral-200 font-body leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>
                    <strong>2 high-converting pages/month</strong>
                  </span>
                </li>
                <li className="ml-6 text-neutral-400">
                  – Built for offers, advertorials, quizzes, bundles, carts & more
                </li>
                <li className="ml-6 text-neutral-400">
                  – Designed in Figma, developed directly into your Shopify theme
                </li>
                <li className="ml-6 text-neutral-400">– Built fast, without bloated apps or slow page builders</li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>
                    <strong>Ongoing A/B Testing</strong> – We validate what works, kill what doesn't
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>
                    <strong>Conversion-focused Copywriting</strong> – Messaging designed to win paid traffic & repeat
                    buyers
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>
                    <strong>Weekly CRO Iterations</strong> – Backed by your live funnel & ad data
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>
                    <strong>Monthly Strategy Report</strong> – Clear takeaways, wins, and what we're testing next
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>
                    <strong>Direct Slack Collaboration</strong> – Fast feedback loop, no fluff
                  </span>
                </li>
              </ul>

              <div className="flex items-end gap-2 text-white pt-4">
                <span className="text-sm text-neutral-400 font-body">Starting at</span>
                <div className="text-3xl font-heading font-bold tracking-tight text-[#FCB218]" itemProp="price">
                  {PRICES[currency].ongoing}
                </div>
                <span className="pb-1 text-sm text-neutral-400 font-body">/mo</span>
                <meta itemProp="priceCurrency" content={currency} />
              </div>

              <div className="text-xs text-neutral-400 font-body">
                Includes 2 pages/month — need more?
                <br />
                Each additional page: ₹2,33,333 fully built (copy + design + dev)
              </div>

              <Button asChild className="cromize-button font-button w-full py-3 mt-4">
                <Link href="/ongoing-cro">Get Started</Link>
              </Button>

              <div className="mt-6">
                <div className="p-4 rounded-lg bg-black/20 border border-white/10">
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#fcb218] text-[#fcb218]" />
                    ))}
                  </div>
                  <blockquote className="text-xs text-white/90 font-body leading-relaxed mb-2">
                    "We scaled our ROAS by 340% in 6 weeks. Ongoing optimization changed the game."
                  </blockquote>
                  <div className="text-xs text-neutral-400 font-body">
                    <div className="font-semibold text-white text-xs">Sarah Chen</div>
                    <div className="text-xs">CMO, FitLife Supplements</div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Custom Page Builds Package */}
          <Card
            className="relative overflow-hidden rounded-2xl liquid-glass shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-col min-h-full"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <CardHeader className="space-y-4 pb-6 flex-1">
              <div className="text-sm text-neutral-400 font-body tracking-wide">📦 Best for One-Time Builds</div>
              <div className="text-2xl font-heading font-bold text-white mb-2" itemProp="name">
                Custom Landing Page Bundle
              </div>

              <div className="flex items-end gap-2 text-white mb-4">
                <div className="text-3xl font-heading font-bold tracking-tight text-[#FCB218]" itemProp="price">
                  {currency === "INR" ? "₹2,33,333" : "$1400"} {/* Updated to reflect currency */}
                </div>
                <span className="pb-1 text-sm text-neutral-400 font-body">
                  {currency === "INR" ? "/page (one-time)" : "/page (one-time)"}
                </span>
                <meta itemProp="priceCurrency" content={currency} />
              </div>

              <div className="text-sm text-neutral-300 font-body mb-4">Perfect for:</div>

              <ul className="space-y-2 text-sm text-neutral-200 font-body leading-relaxed mb-6">
                <li>• Product pages</li>
                <li>• Advertorials & listicles</li>
                <li>• Bundles, upsells, quizzes</li>
                <li>• Cart or Post-purchase pages</li>
                <li>• Custom landing experiences for specific offers</li>
              </ul>

              <ul className="space-y-3 text-sm text-neutral-200 font-body leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#FCB218]">🔹</span>
                  <span>Full copywriting</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FCB218]">🔹</span>
                  <span>On-brand design in Figma</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FCB218]">🔹</span>
                  <span>Developed directly into your Shopify theme</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FCB218]">🔹</span>
                  <span>Delivered ready to drive paid traffic — no additional apps needed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#FCB218]">🔹</span>
                  <span>Conversion-focused strategy built in</span>
                </li>
              </ul>

              <Button asChild className="cromize-button font-button w-full py-3 mt-6">
                <Link href="/landing-page-design">Order Pages</Link>
              </Button>

              <div className="mt-6">
                <div className="p-4 rounded-lg bg-black/20 border border-white/10">
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#fcb218] text-[#fcb218]" />
                    ))}
                  </div>
                  <blockquote className="text-xs text-white/90 font-body leading-relaxed mb-2">
                    "Cromize delivered 3 product pages that beat our originals 3:1. Absolute no-brainer."
                  </blockquote>
                  <div className="text-xs text-neutral-400 font-body">
                    <div className="font-semibold text-white text-xs">Alex Thompson</div>
                    <div className="text-xs">Growth Director, GrowthCo</div>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-black/10 border border-white/5">
                  <div className="space-y-1 text-xs text-neutral-300">
                    <div className="flex items-center gap-2">
                      <span className="text-green-400">✅</span>
                      <span>Pages built fast.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-400">✅</span>
                      <span>No bloated tech.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-400">✅</span>
                      <span>Built to convert.</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center mt-8">
          <Button asChild className="cromize-button font-button px-12 py-6 text-lg rounded-lg">
            <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
              Book a Call
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
