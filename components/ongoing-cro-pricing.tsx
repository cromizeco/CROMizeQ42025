import { Button } from "@/components/ui/button"
import { Card, CardHeader } from "@/components/ui/card"
import { CheckCircle2, Star } from "lucide-react"

export function OngoingCROPricing() {
  return (
    <section id="pricing" className="text-white py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <div className="mx-auto mb-6 inline-flex items-center px-4 py-2 text-sm font-body font-medium tracking-wide bg-transparent border-2 border-[#fcb218] text-[#fcb218] rounded-sm">
            For Scaling Ecommerce Brands
          </div>
          <h2 className="text-4xl font-heading tracking-tight sm:text-5xl mb-6">Ongoing CRO Optimization</h2>
          <p className="mx-auto max-w-2xl text-lg text-neutral-400 font-body leading-relaxed">
            Our continuous optimization service is built for growth. We help you scale smarter with data, design, and
            experimentation.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="relative overflow-hidden rounded-2xl liquid-glass shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
            <CardHeader className="space-y-4 pb-6">
              <div className="text-sm text-neutral-400 font-body tracking-wide">Best for brands scaling ads</div>
              <div className="text-2xl font-heading font-bold text-white">Ongoing Landing Page CRO</div>
              <div className="text-sm text-neutral-300 font-body mb-4">Every month, you'll get:</div>

              <ul className="space-y-3 text-sm text-neutral-200 font-body leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Dedicated CRO team (design, copy, strategy)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Up to 3 landing pages per month</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Heuristic + data-backed CRO audit</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>End-to-end A/B testing + implementation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Weekly experimentation roadmap</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Conversion-focused design + messaging</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Built and tested directly in Shopify theme</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                  <span>Monthly reporting and insights</span>
                </li>
              </ul>

              <div className="flex items-end gap-2 text-white pt-8">
                <span className="text-sm text-neutral-400 font-body">From</span>
                <div className="text-3xl font-heading font-bold tracking-tight text-[#FCB218]">$4000</div>
                <span className="pb-1 text-sm text-neutral-400 font-body">/mo</span>
              </div>

              <Button asChild className="cromize-button font-button w-full py-3 mt-4">
                <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                  Start Ongoing CRO
                </a>
              </Button>

              <div className="mt-6">
                <div className="p-4 rounded-lg bg-black/20 border border-white/10">
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#fcb218] text-[#fcb218]" />
                    ))}
                  </div>
                  <blockquote className="text-xs text-white/90 font-body leading-relaxed mb-2">
                    "Increased our ROAS by 340% in 6 weeks. The ongoing optimization is game-changing for our growth."
                  </blockquote>
                  <div className="text-xs text-neutral-400 font-body">
                    <div className="font-semibold text-white text-xs">Sarah Chen</div>
                    <div className="text-xs">CMO, FitLife Supplements</div>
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
