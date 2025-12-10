import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Place Food Sample",
      description: "Put a small sample of your prepared food into the device sensor chamber",
      icon: "🍲",
    },
    {
      number: "2",
      title: "Device Analyzes",
      description: "Advanced sensors measure salt, sweetness, sourness, spiciness, and temperature",
      icon: "🔬",
    },
    {
      number: "3",
      title: "Data Sent to App",
      description: "Real-time data is transmitted wirelessly to your mobile device or dashboard",
      icon: "📡",
    },
    {
      number: "4",
      title: "Get Feedback",
      description: "View detailed metrics, compare with recipe standards, and get adjustment suggestions",
      icon: "📊",
    },
    {
      number: "5",
      title: "Make Adjustments",
      description: "Fine-tune your recipe based on insights and save updated preferences",
      icon: "✏️",
    },
    {
      number: "6",
      title: "Track Consistency",
      description: "Monitor batch consistency over time and build reliable historical data",
      icon: "📈",
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">How It Works</h1>
            <p className="text-xl text-foreground/70">From food sample to perfect taste consistency in minutes</p>
          </div>
        </section>

        {/* Steps */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Desktop View */}
            <div className="hidden md:block space-y-12">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center gap-8">
                  {i % 2 === 0 ? (
                    <>
                      <div className="flex-1 space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">{step.title}</h3>
                        <p className="text-lg text-foreground/70">{step.description}</p>
                      </div>
                      <div className="flex-1 flex justify-end">
                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl">
                          {step.icon}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex-1 flex justify-start">
                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl">
                          {step.icon}
                        </div>
                      </div>
                      <div className="flex-1 space-y-4">
                        <h3 className="text-3xl font-bold text-foreground">{step.title}</h3>
                        <p className="text-lg text-foreground/70">{step.description}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-5xl">
                    {step.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                    <p className="text-foreground/70">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Info */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-12">Quick Facts</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Testing Time", value: "30 sec" },
                { label: "Accuracy", value: "98%" },
                { label: "Dimensions", value: "5" },
                { label: "Battery Life", value: "40 hrs" },
              ].map((fact, i) => (
                <div key={i} className="p-6 bg-white rounded-lg border border-border text-center">
                  <p className="text-3xl font-bold text-primary mb-2">{fact.value}</p>
                  <p className="text-sm text-foreground/60">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
