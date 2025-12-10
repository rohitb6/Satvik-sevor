import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Features() {
  const features = [
    {
      title: "Real-time Taste Monitoring",
      description: "Get instant feedback on all five taste dimensions as you prepare food. No waiting, no guessing.",
      icon: "📊",
      details: ["Instant sensor readings", "Visual indicators", "Status alerts"],
    },
    {
      title: "Smart Recipe Management",
      description: "Store and recall recipes with precise measurements. Build a library of your signature dishes.",
      icon: "📋",
      details: ["Recipe library", "Version control", "Notes & instructions"],
    },
    {
      title: "Automated Alerts",
      description: "Receive notifications when taste parameters deviate from your target recipe standards.",
      icon: "🔔",
      details: ["Custom thresholds", "Multi-channel alerts", "Trend analysis"],
    },
    {
      title: "Data-Driven Insights",
      description: "Analyze trends and patterns to optimize recipes based on historical data.",
      icon: "📈",
      details: ["Historical analysis", "Trend graphs", "Performance metrics"],
    },
    {
      title: "Cloud Dashboard Sync",
      description: "Access your data anytime, anywhere. Sync across multiple devices and locations.",
      icon: "☁️",
      details: ["Real-time sync", "Multi-device", "Location-based"],
    },
    {
      title: "Batch-wise Consistency Tracking",
      description: "Track consistency scores for each batch to ensure quality standards are met.",
      icon: "✅",
      details: ["Batch history", "Consistency scoring", "Compliance reports"],
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-accent/10 to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">Powerful Features</h1>
            <p className="text-xl text-foreground/70">Complete taste management system for modern kitchens</p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="group p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-foreground/70 mb-6">{feature.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {feature.details.map((detail, j) => (
                      <span key={j} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">Complete Ecosystem</h2>
            <div className="bg-white rounded-xl border border-border overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-primary">Sensor Device</h3>
                  <ul className="space-y-3">
                    {["5-dimension sensing", "Compact design", "Long battery life", "Wireless connectivity"].map(
                      (item, i) => (
                        <li key={i} className="flex items-center gap-2 text-foreground/70">
                          <span className="text-primary">✓</span> {item}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-accent">Mobile App</h3>
                  <ul className="space-y-3">
                    {["Real-time data", "Recipe management", "Alert notifications", "Offline mode"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-foreground/70">
                        <span className="text-accent">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-primary">Cloud Dashboard</h3>
                  <ul className="space-y-3">
                    {["Multi-location view", "Advanced analytics", "Team management", "Export reports"].map(
                      (item, i) => (
                        <li key={i} className="flex items-center gap-2 text-foreground/70">
                          <span className="text-primary">✓</span> {item}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
