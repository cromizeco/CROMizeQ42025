export function LandingWireframePreview() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <div>
            <h3 className="text-4xl font-bold text-white mb-6">An effective mobile Landing Page</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="text-white font-semibold text-lg">High-Converting Product Presentation</div>
                  <div className="text-gray-400 text-base leading-relaxed">
                    Strategic product imagery, compelling headlines, and video demonstrations that capture attention and
                    build desire for your product
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="text-white font-semibold text-lg">Psychological Pricing & Urgency</div>
                  <div className="text-gray-400 text-base leading-relaxed">
                    Strategic pricing displays with savings badges, limited-time offers, and scarcity elements that
                    drive immediate purchase decisions
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="text-white font-semibold text-lg">Social Proof & Trust Signals</div>
                  <div className="text-gray-400 text-base leading-relaxed">
                    Customer reviews, star ratings, testimonials, and trust badges that eliminate purchase anxiety and
                    build credibility
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="text-white font-semibold text-lg">Optimized Checkout Experience</div>
                  <div className="text-gray-400 text-base leading-relaxed">
                    Streamlined add-to-cart process, multiple payment options, and friction-reducing elements that
                    maximize conversion rates
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="text-white font-semibold text-lg">Mobile-First Design Architecture</div>
                  <div className="text-gray-400 text-base leading-relaxed">
                    Responsive layouts, fast loading speeds, and touch-optimized interfaces designed specifically for
                    mobile commerce success
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Mobile Mockup */}
        <div className="relative">
          <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl max-w-xs mx-auto relative">
            {/* Mobile Header */}
            <div className="bg-black rounded-t-2xl px-4 py-2 flex items-center justify-center">
              <div className="w-12 h-1 bg-gray-600 rounded-full"></div>
            </div>

            {/* Mobile Content */}
            <div className="bg-white rounded-b-2xl overflow-hidden">
              <div className="bg-red-600 h-6 w-full flex items-center justify-center">
                <span className="text-white text-xs font-medium">Announcement/Offer goes here</span>
              </div>

              {/* Product Image Area */}
              <div className="p-3">
                <div className="bg-gray-200 h-36 rounded-lg relative flex items-center justify-center mb-3">
                  <img
                    src="/placeholder.svg?height=120&width=120"
                    alt="Product"
                    className="w-20 h-20 object-cover rounded"
                  />
                </div>

                <div className="flex gap-1.5 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                      <img
                        src={`/placeholder.svg?height=24&width=24&query=thumbnail ${i}`}
                        alt={`Thumbnail ${i}`}
                        className="w-5 h-5 object-cover rounded"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-1 mb-2 text-xs">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="text-blue-600 underline">17,345 Happy Customers</span>
                </div>

                {/* Product Title */}
                <h4 className="text-lg font-bold text-black mb-2">Product Title</h4>

                {/* Description */}
                <p className="text-gray-600 text-xs mb-3">
                  Brief description of product, brief description of your product.
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl font-bold text-black">$89.99</span>
                  <span className="text-sm text-gray-400 line-through">$99.99</span>
                  <div className="bg-red-600 text-white px-1.5 py-0.5 rounded text-xs font-bold">SAVE $10 🔥</div>
                </div>

                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-black text-xs">
                      Amazing <strong>benefit</strong> number one
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-black text-xs">
                      Amazing <strong>benefit</strong> number two
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-black text-xs">
                      Amazing <strong>benefit</strong> number three
                    </span>
                  </div>
                </div>

                <hr className="border-gray-200 mb-4" />

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="text-xs font-semibold text-black mb-1 block">Select Variant</label>
                    <div className="relative">
                      <select className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs bg-white appearance-none pr-6">
                        <option>S</option>
                        <option>M</option>
                        <option>L</option>
                        <option>XL</option>
                      </select>
                      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-black mb-1 block">Quantity</label>
                    <div className="flex items-center border border-gray-300 rounded">
                      <button className="w-7 h-7 flex items-center justify-center text-gray-600 text-sm">-</button>
                      <span className="flex-1 text-center py-1.5 border-x border-gray-300 text-xs">1</span>
                      <button className="w-7 h-7 flex items-center justify-center text-gray-600 text-sm">+</button>
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-black text-white py-3 rounded-lg font-semibold mb-2 flex items-center justify-center gap-2 text-sm">
                  <span className="text-white">✓</span>
                  Add To Cart • $89.99
                </button>

                {/* PayPal Button */}
                <button className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold mb-3 text-sm">
                  Buy with PayPal
                </button>

                <div className="flex justify-between items-center text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 border border-gray-400 rounded flex items-center justify-center">
                      <span className="text-xs">📦</span>
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold">Super Fast</div>
                      <div>Shipping</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 border border-gray-400 rounded-full flex items-center justify-center">
                      <span className="text-xs">↻</span>
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold">Free 30-Day</div>
                      <div>Returns</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 border border-gray-400 rounded flex items-center justify-center">
                      <span className="text-xs">🔒</span>
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold">Secure</div>
                      <div>Payment</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
