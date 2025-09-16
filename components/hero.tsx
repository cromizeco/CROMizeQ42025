import { Button } from "@/components/ui/button"
import LazyVideo from "./lazy-video"
import { Star } from "lucide-react"

export function Hero() {
  const buttonNew = (
    <Button asChild className="cromize-button font-button text-xl px-12 py-6 h-auto rounded-lg">
      <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
        Book a Free Call
      </a>
    </Button>
  )

  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm text-white/80 font-body tracking-wide">Trusted by 180+ Brands</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FCB218] text-[#FCB218]" />
              ))}
            </div>
          </div>

          <h1 className="mt-3 text-center text-4xl font-heading tracking-[-0.02em] sm:text-5xl md:text-6xl lg:text-7xl max-w-5xl leading-[1.05] text-balance">
            <span className="block text-white">Your Store Needs </span>
            <span className="block text-white">
              <span className="text-[#fcb218] drop-shadow-[0_0_20px_rgba(252,178,24,0.35)]">Conversions</span>, Not Just
              Traffic.
            </span>
          </h1>
          <p className="mt-6 text-center text-lg sm:text-xl text-white/80 font-body max-w-3xl leading-[1.4] tracking-[-0.01em] text-pretty">
            We turn unclear offers, messy pages, and missed conversions into scalable growth. Backed by data. Built for
            Shopify.
          </p>
          <div className="mt-6">{buttonNew}</div>

          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {phoneData.map((p, i) => {
              const visibility = i <= 2 ? "block" : i === 3 ? "hidden md:block" : i === 4 ? "hidden xl:block" : "hidden"

              return (
                <div key={i} className={visibility}>
                  <PhoneCard title={p.title} sub={p.sub} tone={p.tone} gradient={p.gradient} videoSrc={p.videoSrc} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneCard({
  title = "8°",
  sub = "Clear night. Great for render farm runs.",
  tone = "calm",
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
          src={
            videoSrc ??
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/b0f3222371106db366a14ca1c29cef55-1b1EWVSa4w3FL2zslcaCGYTy9vcxjF.mp4"
          }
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
              {tone === "calm" ? "cromize cro" : tone}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const phoneData = [
  {
    title: "47%",
    sub: "CVR increase from mobile-first landing page.",
    tone: "results",
    gradient: "from-[#0b0b0b] via-[#0f172a] to-[#020617]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Malie-icON4fLOPKHRrYqa0usEV4FiEyfdl4.mp4",
  },
  {
    title: "2.3x",
    sub: "Add-to-cart rate after offer testing.",
    tone: "conversion",
    gradient: "from-[#0b1a0b] via-[#052e16] to-[#022c22]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Atelider%20Devi-73ULwDFHGoHCKjgapJAlaD0RKzqUqi.mp4",
  },
  {
    title: "6 Days",
    sub: "Copy, design & dev turnaround time.",
    tone: "speed",
    gradient: "from-[#001028] via-[#0b355e] to-[#052e5e]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Kimaya-SeLAdJHUTyNQ1wm73CQYY2YiIYOfe4.mp4",
  },
  {
    title: "+30%",
    sub: "AOV with optimized bundles page.",
    tone: "revenue",
    gradient: "from-[#0b0b0b] via-[#1f2937] to-[#0b1220]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/comet-G8elZOFmDhgdcQmh8S2RVbarR4b1cI.mp4",
  },
  {
    title: "No Fluff",
    sub: "Practical CRO, not theoretical.",
    tone: "direct",
    gradient: "from-[#0b0b0b] via-[#111827] to-[#052e16]",
    videoSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hanker-3trYe2szjfGp4PY8P90S1L3QrGpn2j.mp4",
  },
]
