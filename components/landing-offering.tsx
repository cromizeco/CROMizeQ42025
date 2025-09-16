import { LandingWireframePreview } from "./landing-wireframe-preview"

export function LandingOffering() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-balance mb-6">
            A Fully Custom Landing Page Designed to Convert
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            At Cromize, we don't use templates or shortcuts. We build pages that are rooted in behavioral psychology and
            conversion science. Your product deserves a page that persuades.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-5xl">
            <LandingWireframePreview />
          </div>
        </div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
