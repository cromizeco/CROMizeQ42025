export function ClientResults() {
  const results = [
    { brand: "Absolutely Ridiculous", metric: "$334,159+", type: "Monthly Revenue Increase" },
    { brand: "GOODLIFE+", metric: "125%", type: "Conversion Rate Increase" },
    { brand: "hyper", metric: "495%", type: "Conversion Rate Increase" },
    { brand: "LET'S EXPLORE", metric: "317%", type: "Conversion Rate Increase" },
    { brand: "Killen", metric: "$337,203+", type: "Monthly Revenue Increase" },
    { brand: "OVERTONE", metric: "$135,482+", type: "Monthly Revenue Increase" },
    { brand: "PETSMONT", metric: "$15+", type: "Average Order Value" },
    { brand: "Puresport", metric: "$89,983+", type: "Monthly Revenue Increase" },
    { brand: "BIAXOL SUPPLEMENTS", metric: "$383,917+", type: "Monthly Revenue Increase" },
    { brand: "Jerusalem Sandals", metric: "21%", type: "YoY Revenue Increase" },
  ]

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-heading text-white mb-6">
            Brands That <span className="text-[#FCB218]">Crushed Their Goals</span> With Our CRO
          </h2>
          <p className="text-lg text-white/80 font-body max-w-3xl mx-auto">
            Real results from real brands. Here's what happens when you stop guessing and start optimizing with data.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {results.map((result, index) => (
            <div
              key={index}
              className="glass-border bg-neutral-900/50 rounded-lg p-6 text-center hover:bg-neutral-900/70 transition-all duration-300"
            >
              <div className="mb-4">
                <h3 className="font-heading text-white text-lg mb-2">{result.brand}</h3>
                <div className="text-2xl font-bold text-[#FCB218] mb-1">
                  {result.metric.includes("%") ? "↗ " : "↗ "}
                  {result.metric}
                </div>
                <p className="text-sm text-white/70 font-body">{result.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
