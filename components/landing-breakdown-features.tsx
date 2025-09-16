import { Target, Smartphone, Zap, PenTool, Code, Clock } from "lucide-react"

export function LandingBreakdownFeatures() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading text-white mb-6 text-balance">
            A Fully Custom Landing Page Designed to Convert
          </h2>
          {/* </CHANGE> */}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: Target,
              title: "Direct-response approach",
              description: "Built to sell, not just to look good",
            },
            {
              icon: Smartphone,
              title: "Frictionless usability",
              description: "Fast, UX-rich experience across all devices",
            },
            {
              icon: Zap,
              title: "Conversion-optimized design",
              description: "Backed by tested frameworks",
            },
            {
              icon: PenTool,
              title: "Tailored copywriting",
              description: "Hooks, headlines, and structured storytelling",
            },
            {
              icon: Code,
              title: "Developed in your Shopify theme",
              description: "No handoff delays or integration hiccups",
            },
            {
              icon: Clock,
              title: "5-day delivery",
              description: "Built fast, with zero quality sacrifice",
            },
          ].map((feature, index) => (
            <div key={index} className="glass-border bg-neutral-900 p-6 rounded-lg">
              <feature.icon className="w-8 h-8 text-[#fcb218] mb-4" />
              <h3 className="text-xl font-heading text-white mb-3">{feature.title}</h3>
              <p className="text-white/70 font-body leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
