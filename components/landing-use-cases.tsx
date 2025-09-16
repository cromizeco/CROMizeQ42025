import { ShoppingBag, FileText, Gift, Users, ShoppingCart, Newspaper } from "lucide-react"

export function LandingUseCases() {
  const useCases = [
    { icon: ShoppingBag, title: "Product Landing Page" },
    { icon: FileText, title: "Quiz Funnels" },
    { icon: Gift, title: "Offer Bundles" },
    { icon: Users, title: "Influencer/Creator Collabs" },
    { icon: ShoppingCart, title: "Cart/Upsell Pages" },
    { icon: Newspaper, title: "Editorial/Advertorials" },
  ]
  // </CHANGE>

  return (
    <section className="py-24 bg-gray-900/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            Perfect for Any Funnel Stage
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We design and build all types of Shopify landing pages to perfectly map your funnel.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-black/50 border border-gray-800 rounded-xl p-6 text-center hover:border-yellow-400/50 transition-colors"
            >
              <div className="w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <useCase.icon className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="font-semibold text-white">{useCase.title}</h3>
            </div>
          ))}
        </div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
