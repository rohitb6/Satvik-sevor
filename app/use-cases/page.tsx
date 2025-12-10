import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function UseCases() {
  const useCases = [
    {
      category: "Temples",
      icon: "🏛️",
      description: "Maintain consistency in temple meals and prasad",
      benefits: [
        "Preserve sacred recipes with precision",
        "Ensure consistent quality for devotees across multiple temples",
        "Reduce food waste with optimized proportions",
        "Build trust through reliable taste standards",
        "Document traditional recipes digitally",
      ],
    },
    {
      category: "NGOs",
      icon: "🤝",
      description: "Deliver consistent nutrition and quality meals",
      benefits: [
        "Maintain nutritional consistency in meals",
        "Monitor food quality for beneficiaries",
        "Scale operations efficiently across locations",
        "Track compliance with food safety standards",
        "Optimize meal costs without compromising quality",
        "Generate reports for donors and stakeholders",
      ],
    },
    {
      category: "Hotels",
      icon: "🏨",
      description: "Ensure signature dish consistency and customer satisfaction",
      benefits: [
        "Maintain signature dish consistency across locations",
        "Improve customer satisfaction and reduce complaints",
        "Train staff with data-backed taste standards",
        "Reduce food remakes and waste",
        "Build brand reputation through reliable quality",
        "Capture customer feedback and improve recipes",
      ],
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-accent/10 to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">Use Cases</h1>
            <p className="text-xl text-foreground/70">How different organizations benefit from Satvik Savor</p>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {useCases.map((useCase, i) => (
                <div
                  key={i}
                  className="rounded-xl border-2 border-border overflow-hidden hover:border-primary transition-colors"
                >
                  {/* Header */}
                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 text-center">
                    <div className="text-6xl mb-4">{useCase.icon}</div>
                    <h2 className="text-3xl font-bold text-foreground mb-2">{useCase.category}</h2>
                    <p className="text-foreground/70">{useCase.description}</p>
                  </div>

                  {/* Benefits */}
                  <div className="p-8">
                    <h3 className="font-semibold text-foreground mb-4">Key Benefits:</h3>
                    <ul className="space-y-3">
                      {useCase.benefits.map((benefit, j) => (
                        <li key={j} className="flex items-start gap-3 text-foreground/70">
                          <span className="text-primary flex-shrink-0 mt-1">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Metrics */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">Typical Results</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { metric: "85%", label: "Reduction in Food Waste" },
                { metric: "92%", label: "Customer Satisfaction" },
                { metric: "60%", label: "Time Saved on QC" },
                { metric: "78%", label: "Cost Optimization" },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-lg border border-border p-8 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{item.metric}</div>
                  <p className="text-foreground/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-12">Feature Relevance</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold">Feature</th>
                    <th className="px-6 py-3 text-center font-semibold">Temples</th>
                    <th className="px-6 py-3 text-center font-semibold">NGOs</th>
                    <th className="px-6 py-3 text-center font-semibold">Hotels</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    "Real-time Monitoring",
                    "Recipe Management",
                    "Batch Tracking",
                    "Multi-location Sync",
                    "Historical Analytics",
                    "Team Collaboration",
                  ].map((feature, i) => (
                    <tr key={i} className="hover:bg-muted/50">
                      <td className="px-6 py-3 font-medium text-foreground">{feature}</td>
                      <td className="px-6 py-3 text-center">✓</td>
                      <td className="px-6 py-3 text-center">✓</td>
                      <td className="px-6 py-3 text-center">✓</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
