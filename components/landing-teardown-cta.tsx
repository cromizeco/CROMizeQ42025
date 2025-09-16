import { Button } from "@/components/ui/button"

export function LandingTeardownCTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-yellow-400/10 to-orange-500/10 border-y border-yellow-400/20">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-2xl sm:text-3xl font-bold mb-4">Want to See What's Broken on Your Current Page?</h3>
        <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
          Get a free teardown video & 30-page PDF with clear, actionable CRO insights.
        </p>
        <Button size="lg" className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold px-8 py-4">
          Book Your Free Teardown Call
        </Button>
      </div>
    </section>
  )
}
