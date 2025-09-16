import { Button } from "@/components/ui/button"

export function LandingFinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-yellow-400/10 to-orange-500/10 border-t border-yellow-400/20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
          Ready to Turn Clicks Into Customers?
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
          Let's build a landing page that makes your ad spend actually pay off.
        </p>
        <Button asChild size="lg" className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold px-8 py-4">
          <a href="https://calendly.com/cromize/30min" target="_blank" rel="nofollow noopener noreferrer">
            Book Your Free Teardown Call →
          </a>
        </Button>
      </div>
    </section>
  )
}
