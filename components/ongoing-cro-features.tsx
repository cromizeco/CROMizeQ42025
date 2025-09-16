import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, TrendingUp, BarChart3, Zap } from "lucide-react"

export function OngoingCROFeatures() {
  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-8 text-center text-4xl font-heading tracking-tight text-white sm:text-5xl">
        Continuous CRO That Scales
      </h2>
      <p className="text-center text-lg text-white/70 font-body max-w-3xl mx-auto mb-12 leading-relaxed">
        Our CRO service isn't just one-and-done. We run a fully managed testing program that identifies high-impact
        issues, builds better variations, and turns clicks into revenue.
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <TrendingUp className="h-8 w-8 text-[#fcb218] mb-2" />
            <CardTitle className="text-xl text-white font-heading">Monthly Optimization</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-300 font-body leading-relaxed">
              We find what's broken and test better experiences based on real-user behavior.
            </p>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <BarChart3 className="h-8 w-8 text-[#fcb218] mb-2" />
            <CardTitle className="text-xl text-white font-heading">A/B Testing Program</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-300 font-body leading-relaxed">
              All ideas are validated via experimentation. We test messaging, layouts, CTAs, pages, and more.
            </p>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <Zap className="h-8 w-8 text-[#fcb218] mb-2" />
            <CardTitle className="text-xl text-white font-heading">Performance Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-300 font-body leading-relaxed">
              Weekly reporting and constant iteration to ensure ongoing growth, not just fixes.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-neutral-400 font-body">MONTHLY DELIVERABLES</p>
            <CardTitle className="mt-1 text-xl text-white font-heading">What You Get Every Month</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">3 fully tested landing page variations</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Weekly CRO experimentation roadmap</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Ongoing copy + creative optimization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Heuristic + data-backed UX audits</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Heatmaps, session replays, analytics</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#FCB218]" />
                <span className="text-sm text-neutral-200 font-body">Monthly reporting + growth insights</span>
              </li>
            </ul>
            <div className="mt-6">
              <Button asChild className="cromize-button font-button w-full py-3">
                <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                  Start Ongoing CRO
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-neutral-400 font-body">OPTIMIZATION CYCLE</p>
            <CardTitle className="mt-1 text-xl text-white font-heading">Our Monthly CRO Process</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Audit</h4>
                  <p className="text-xs text-neutral-300 font-body">Deep-dive into your current pages + data</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Prioritize</h4>
                  <p className="text-xs text-neutral-300 font-body">Identify high-impact changes</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Build + Test</h4>
                  <p className="text-xs text-neutral-300 font-body">New designs + copy tested via A/B</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#fcb218] text-black text-xs font-bold flex items-center justify-center">
                  4
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-heading">Scale</h4>
                  <p className="text-xs text-neutral-300 font-body">Roll out winners and restart loop</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
