import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

export function OngoingCROHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm text-white/80 font-body tracking-wide">Trusted by 130+ Brands</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FCB218] text-[#FCB218]" />
              ))}
            </div>
          </div>

          <h1 className="mt-3 text-center text-4xl font-heading tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">Turn Traffic Into Revenue</span>
            <span className="block">With Ongoing CRO</span>
            <span className="block text-[#fcb218] drop-shadow-[0_0_20px_rgba(252,178,24,0.35)]">
              That Actually Scales
            </span>
          </h1>
          <p className="mt-4 text-center text-lg text-white/80 font-body max-w-2xl leading-relaxed tracking-wide">
            No guesswork, no fluff. Just relentless CRO experimentation built to increase conversion, AOV, and lifetime
            value — month after month.
          </p>
          <div className="mt-6">
            <Button asChild className="cromize-button font-button text-xl px-12 py-6 h-auto rounded-lg">
              <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                Start Ongoing CRO
              </a>
            </Button>
          </div>

          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative rounded-lg glass-border bg-neutral-900 p-6 text-center">
              <div className="text-3xl font-heading text-[#fcb218] mb-2">3 Pages ✓</div>
              <p className="text-sm text-white/70 font-body">Up to 3 new pages tested monthly</p>
            </div>
            <div className="relative rounded-lg glass-border bg-neutral-900 p-6 text-center">
              <div className="text-3xl font-heading text-[#fcb218] mb-2">A/B Testing ✓</div>
              <p className="text-sm text-white/70 font-body">CRO decisions driven by real data</p>
            </div>
            <div className="relative rounded-lg glass-border bg-neutral-900 p-6 text-center">
              <div className="text-3xl font-heading text-[#fcb218] mb-2">Monthly ✓</div>
              <p className="text-sm text-white/70 font-body">Results delivered every 30 days</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
