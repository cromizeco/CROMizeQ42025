import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import LazyVideo from "./lazy-video"

export function LandingPageHero() {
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
            <span className="block">HIGH-CONVERTING</span>
            <span className="block text-[#fcb218] drop-shadow-[0_0_20px_rgba(252,178,24,0.35)]">LANDING PAGES</span>
            <span className="block">FOR SHOPIFY</span>
          </h1>
          <p className="mt-4 text-center text-lg text-white/80 font-body max-w-2xl leading-relaxed tracking-wide">
            Custom landing page design and optimization for ecommerce stores. Turn your traffic into customers with
            pages that convert 30-50% better than industry standards.
          </p>
          <div className="mt-6">
            <Button asChild className="cromize-button font-button text-xl px-12 py-6 h-auto rounded-lg">
              <a href="https://wa.link/rc25na" target="_blank" rel="noopener noreferrer">
                Get Your Landing Page
              </a>
            </Button>
          </div>

          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {landingPageData.map((p, i) => {
              const visibility = i <= 1 ? "block" : i === 2 ? "hidden md:block" : i === 3 ? "hidden lg:block" : "hidden"

              return (
                <div key={i} className={visibility}>
                  <LandingPageCard
                    title={p.title}
                    sub={p.sub}
                    tone={p.tone}
                    gradient={p.gradient}
                    videoSrc={p.videoSrc}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function LandingPageCard({
  title = "47%",
  sub = "Conversion increase",
  tone = "results",
  gradient = "from-[#0f172a] via-[#14532d] to-[#052e16]",
  videoSrc,
}: {
  title?: string
  sub?: string
  tone?: string
  gradient?: string
  videoSrc?: string
}) {
  return (
    <div className="relative rounded-lg glass-border bg-neutral-900 p-2">
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-lg bg-black">
        <LazyVideo
          src={videoSrc ?? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hanker-3trYe2szjfGp4PY8P90S1L3QrGpn2j.mp4"}
          className="absolute inset-0 h-full w-full object-cover"
          autoplay={true}
          loop={true}
          muted={true}
          playsInline={true}
          aria-label={`${title} - ${sub}`}
        />

        <div className="relative z-10 p-3">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
          <div className="space-y-1 px-1">
            <div className="text-2xl font-heading leading-tight text-white drop-shadow-lg bg-black/30 rounded px-1 py-0.5 backdrop-blur-sm">
              {title}
            </div>
            <p className="text-[10px] text-white/90 font-body leading-tight bg-black/40 rounded px-1 py-0.5 backdrop-blur-sm">
              {sub}
            </p>
            <div className="mt-2 inline-flex items-center rounded-md bg-black/60 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#fcb218] font-body backdrop-blur-sm">
              {tone === "results" ? "landing page" : tone}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const landingPageData = [
  {
    title: "47%",
    sub: "CVR increase from optimized landing pages.",
    tone: "results",
    gradient: "from-[#0b0b0b] via-[#0f172a] to-[#020617]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hanker-3trYe2szjfGp4PY8P90S1L3QrGpn2j.mp4",
  },
  {
    title: "Mobile First",
    sub: "Responsive design that converts.",
    tone: "design",
    gradient: "from-[#0b1a0b] via-[#052e16] to-[#022c22]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Machine_print-TupEldFQ27X18OQSQAX2Zwf0N7reDu.mp4",
  },
  {
    title: "7 Days",
    sub: "Fast turnaround time.",
    tone: "speed",
    gradient: "from-[#001028] via-[#0b355e] to-[#052e5e]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Matero-nfE60bSI3v5CPPOYzQCAuY7QjAIWwN.mp4",
  },
  {
    title: "Custom",
    sub: "Tailored to your brand.",
    tone: "custom",
    gradient: "from-[#0b0b0b] via-[#1f2937] to-[#0b1220]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Atelider%20Devi-73ULwDFHGoHCKjgapJAlaD0RKzqUqi.mp4",
  },
]
