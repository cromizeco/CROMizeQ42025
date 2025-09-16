import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Zap, Target, Smartphone } from "lucide-react"

export function LandingPageFeatures() {
  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-8 text-center text-4xl font-heading tracking-tight text-white sm:text-5xl">
        Landing Pages That Convert
      </h2>
      <p className="text-center text-lg text-white/70 font-body max-w-3xl mx-auto mb-12 leading-relaxed">
        Our landing page design process combines conversion psychology, data-driven insights, and mobile-first design to
        create pages that turn visitors into customers.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <Zap className="h-8 w-8 text-[#fcb218] mb-2" />
            <CardTitle className="text-xl text-white font-heading">Conversion-Focused Design</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-300 font-body leading-relaxed">
              Every element is strategically placed to guide visitors toward your conversion goal. From headlines to
              CTAs, we optimize for maximum impact.
            </p>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <Target className="h-8 w-8 text-[#fcb218] mb-2" />
            <CardTitle className="text-xl text-white font-heading">A/B Testing Ready</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-300 font-body leading-relaxed">
              Built with testing in mind. We create multiple variations and help you identify the highest-converting
              version through systematic testing.
            </p>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <Smartphone className="h-8 w-8 text-[#fcb218] mb-2" />
            <CardTitle className="text-xl text-white font-heading">Mobile-First Approach</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-300 font-body leading-relaxed">
              Designed for mobile users first, then enhanced for desktop. Fast loading, thumb-friendly navigation, and
              optimized for mobile conversions.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-neutral-400 font-body">WHAT'S INCLUDED</p>
            <CardTitle className="mt-1 text-xl text-white font-heading">Complete Landing Page Package</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Custom design in Figma</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Conversion-optimized copywriting</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Shopify/Replo development</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Mobile optimization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Performance optimization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">2 rounds of revisions</span>
              </li>
            </ul>
            <div className="mt-6">
              <Button asChild className="cromize-button font-button w-full py-3">
                <a href="https://wa.link/rc25na" target="_blank" rel="noopener noreferrer">
                  Start Your Project
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-neutral-400 font-body">PROCESS</p>
            <CardTitle className="mt-1 text-xl text-white font-heading">How We Build Your Landing Page</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Strategy & Research</h4>
                  <p className="text-xs text-neutral-300 font-body">
                    Analyze your audience, competitors, and conversion goals
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Design & Copy</h4>
                  <p className="text-xs text-neutral-300 font-body">
                    Create wireframes, design, and conversion-focused copy
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Development</h4>
                  <p className="text-xs text-neutral-300 font-body">Build and optimize for speed and conversions</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  4
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Launch & Test</h4>
                  <p className="text-xs text-neutral-300 font-body">Deploy and set up tracking for optimization</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
