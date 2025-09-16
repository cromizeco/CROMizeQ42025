"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Instagram, Twitter, Youtube, Linkedin } from "lucide-react"
import LazyVideo from "./lazy-video"
import Image from "next/image"
import { Button } from "@/components/ui/button" // Fixed import to use named export instead of default

interface FooterContent {
  tagline: string
  copyright: string
}

const defaultContent: FooterContent = {
  tagline:
    "Expert CRO strategies for Shopify stores and ecommerce brands. Turn more visitors into paying customers with data-driven optimization that delivers measurable results and sustainable growth.",
  copyright: "© 2025 — CROMIZE",
}

export function AppverseFooter() {
  const [content, setContent] = useState<FooterContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("cromize-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.footer) {
          setContent(parsed.footer)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section className="text-white">
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <Card className="relative overflow-hidden rounded-lg liquid-glass p-6 sm:p-10">
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            {/* Left copy */}
            <div>
              <h3 className="text-3xl font-heading leading-tight text-white sm:text-4xl lg:text-5xl tracking-[-0.02em] mb-4">
                Still Guessing What's Broken On Your Landing Page?
              </h3>
              <p className="text-lg text-white/90 font-body leading-relaxed mb-6 max-w-prose">
                Book a free mini-audit of your current top-performing page. We'll show you what's leaking revenue, and
                how to fix it.
              </p>
              <p className="text-base text-white/80 font-body leading-relaxed mb-6 max-w-prose">
                At Cromize, we blend performance psychology, data-backed A/B tests, and razor-sharp UX to consistently
                increase revenue for 6–8 figure Shopify brands.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#fcb218]" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white/90 font-body">Conversion audit of top landing page</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#fcb218]" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white/90 font-body">Key UX issues, copy gaps, and A/B test ideas</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#fcb218]" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white/90 font-body">Tailored ideas to improve CVR, AOV, or upsells</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-base text-white/80 font-body leading-[1.5] tracking-[-0.005em]">
                  👉 <strong className="text-white">Get instant insights into your conversion blockers</strong>
                </p>
                <p className="text-sm text-white/70 font-body leading-[1.5] tracking-[-0.005em]">
                  We'll tear down your current store, show hidden leaks, and outline quick wins — no fluff.
                </p>
                <Button asChild className="cromize-button font-button px-12 py-5 text-xl">
                  <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                    Book My Free Landing Page Audit
                  </a>
                </Button>
              </div>
            </div>

            {/* Right mockup */}
            <div className="mx-auto w-full max-w-[320px]">
              <div className="relative rounded-lg liquid-glass p-2 shadow-2xl">
                <div className="relative aspect-[9/19] w-full overflow-hidden rounded-lg bg-black">
                  {/* Lazy-loaded video fills the screen */}
                  <LazyVideo
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Timeline%202-YFaCK7cEiHWSMRv8XEHaLCoYj2SUAi.mp4"
                    className="absolute inset-0 h-full w-full object-cover"
                    autoplay={true}
                    loop={true}
                    muted={true}
                    playsInline={true}
                    aria-label="Cromize CRO results preview"
                  />
                  {/* On-screen content */}
                  <div className="relative p-3">
                    <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
                    <div className="space-y-1 px-1">
                      <div className="text-5xl font-heading text-[#fcb218]">+47% CVR</div>
                      <p className="text-xs text-white/80 font-body">Average conversion increase</p>
                      <div className="mt-3 inline-flex items-center rounded-lg bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#fcb218] font-body">
                        Proven Results
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 pb-8 md:pb-10">
        <div className="container mx-auto px-4 py-10">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
            {/* Brand - 50% width */}
            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                <Image
                  src="/cromize-logo.svg"
                  alt="Cromize CRO Agency"
                  width={140}
                  height={28}
                  className="h-7 w-auto"
                />
              </div>
              <p className="max-w-md text-sm text-neutral-400 font-body leading-relaxed tracking-wide">
                {content.tagline}
              </p>
            </div>

            {/* Important Pages - 25% width */}
            <div>
              <h5 className="mb-3 text-xs font-button uppercase tracking-widest text-neutral-400">Important Pages</h5>
              <ul className="space-y-2 text-sm text-neutral-300 font-body">
                {[
                  { name: "Home", href: "/" },
                  { name: "About", href: "/about" },
                  { name: "Contact", href: "/contact" },
                  { name: "Landing Page Design", href: "/landing-page-design" },
                  { name: "Shopify Ongoing CRO", href: "/ongoing-cro" },
                  {
                    name: "FAQ",
                    href:
                      typeof window !== "undefined" && window.location.pathname === "/landing-page-design"
                        ? "#faq"
                        : "/#faq",
                  },
                  {
                    name: "Reviews",
                    href:
                      typeof window !== "undefined" && window.location.pathname === "/landing-page-design"
                        ? "#reviews"
                        : "/#reviews",
                  },
                  {
                    name: "Case Studies",
                    href:
                      typeof window !== "undefined" && window.location.pathname === "/landing-page-design"
                        ? "#case-studies"
                        : "/#case-studies",
                  },
                ].map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="hover:text-[#fcb218] transition-colors tracking-wide">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect - 25% width */}
            <div>
              <h5 className="mb-3 text-xs font-button uppercase tracking-widest text-neutral-400">Connect</h5>
              <ul className="space-y-2 text-sm text-neutral-300 font-body">
                <li className="flex items-center gap-2">
                  <Twitter className="h-4 w-4 text-neutral-400" />
                  <a
                    href="https://x.com/cromizeco"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="hover:text-[#fcb218] transition-colors tracking-wide"
                    aria-label="Follow Cromize on X/Twitter"
                  >
                    X/Twitter
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-neutral-400" />
                  <a
                    href="https://www.instagram.com/cromize_"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="hover:text-[#fcb218] transition-colors tracking-wide"
                    aria-label="Follow Cromize on Instagram"
                  >
                    Instagram
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Youtube className="h-4 w-4 text-neutral-400" />
                  <a
                    href="http://youtube.com/@cromize"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="hover:text-[#fcb218] transition-colors tracking-wide"
                    aria-label="Subscribe to Cromize on YouTube"
                  >
                    YouTube
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-neutral-400" />
                  <a
                    href="https://www.linkedin.com/company/cromize/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="hover:text-[#fcb218] transition-colors tracking-wide"
                    aria-label="Connect with Cromize on LinkedIn"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row font-body">
            <p>
              © 2025 —{" "}
              <Link href="/" className="hover:text-[#fcb218] transition-colors tracking-wide">
                CROMIZE
              </Link>
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-[#fcb218] transition-colors tracking-wide">
                Privacy Policy
              </Link>
              <Link href="/refund-policy" className="hover:text-[#fcb218] transition-colors tracking-wide">
                Refund Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-[#fcb218] transition-colors tracking-wide">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}
