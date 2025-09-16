import { CheckCircle, PenTool, Palette, Code, Zap } from "lucide-react"

export function LandingProcess() {
  const features = [
    {
      icon: CheckCircle,
      title: "Strategy-first approach",
      description: "Based on customer psychology, funnel flow & A/B test insights",
    },
    {
      icon: PenTool,
      title: "Persuasive copywriting",
      description: "Hooks, CTAs, FAQs, objections, product claims",
    },
    {
      icon: Palette,
      title: "Conversion-optimized design",
      description: "Built in Figma and tailored to your brand",
    },
    {
      icon: Code,
      title: "Developed in your Shopify theme",
      description: "SEO-friendly, mobile-first, and blazing fast",
    },
    {
      icon: Zap,
      title: "6-day delivery",
      description: "Fast turnaround without sacrificing quality",
    },
  ]

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            A Fully Custom Landing Page Designed to Convert
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto text-balance">
            From click to cart, every pixel and word is built to move your visitors to action. No templates. No fluff.
            Just focused design made for your product, offer, and brand.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full transition-all duration-300 hover:border-yellow-400/50 hover:bg-gray-900/70">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center group-hover:bg-yellow-400/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
