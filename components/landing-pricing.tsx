import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function LandingPricing() {
  const features = [
    "1x fully designed + developed landing page",
    "Conversion copywriting",
    "Custom design in Figma",
    "Development inside your Shopify theme",
    "Fully responsive build",
    "5-day delivery",
    "Additional pages at $1,400 each",
  ]
  // </CHANGE>

  return (
    <section id="pricing" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            Simple Pricing. Proven Value.
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">One-Page Landing Funnel</h3>
              <p className="text-gray-400 mb-4">Strategy + Copy + Design + Development</p>
              <div className="text-5xl font-bold text-yellow-400 mb-2">$2,833</div>
              <p className="text-gray-400">(One-time)</p>
            </div>

            <div className="space-y-4 mb-8">
              <h4 className="font-semibold text-lg">What's Included:</h4>
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="w-full bg-yellow-400 text-black hover:bg-yellow-300 font-semibold py-4"
            >
              <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
                Book a Call →
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
