import Image from "next/image"

export function LandingPageShowcase() {
  const brands = ["Plantmade", "Zappy Cards", "Teangle", "Ancestral", "Aires Tech", "Instatints"]

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-heading text-white mb-6">
            Pages Trusted by 6-8 Figure Brands to Scale Smarter
          </h2>
          <p className="text-lg text-white/80 font-body max-w-3xl mx-auto">
            High-converting landing pages designed for maximum impact and optimized for your specific audience.
          </p>
        </div>

        <div className="glass-border bg-neutral-900/30 rounded-2xl p-8">
          <div className="mb-8">
            <h3 className="text-xl font-heading text-white mb-4 text-center">Page Examples:</h3>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {brands.map((brand, index) => (
                <div key={index} className="relative">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-body transition-all duration-200 ${
                      brand === "Aires Tech"
                        ? "bg-[#FCB218] text-black font-semibold"
                        : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                  >
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="aspect-video rounded-lg overflow-hidden bg-neutral-800">
            <Image
              src="/aires-tech-landing-page-design-high-converting-eco.jpg"
              alt="Aires Tech Landing Page Example"
              width={1200}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-6 text-center">
            <p className="text-white/70 font-body">
              <strong className="text-white">Aires Tech Vs. The Rest</strong> - No harmful methods, no fake science, no
              false claims — a real scientific revolution for 100% protection from dangerous EMFs. Aires Tech holds
              multiple global patents, and is trusted by biohackers & health practitioners worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
