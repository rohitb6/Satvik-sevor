import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function MobileApp() {
  const screens = [
    {
      title: "Recipe Input",
      description: "Create and store recipes with precise measurements and target taste values",
      icon: "📋",
    },
    {
      title: "Flavor Meter",
      description: "Real-time visual indicators showing all five taste dimensions",
      icon: "📊",
    },
    {
      title: "Smart Alerts",
      description: "Get notified immediately when taste parameters deviate from targets",
      icon: "🔔",
    },
    {
      title: "History & Graphs",
      description: "View historical data and trends to optimize your recipes",
      icon: "📈",
    },
    {
      title: "Consistency Score",
      description: "Real-time consistency scores for each batch you prepare",
      icon: "✅",
    },
    {
      title: "Team Collaboration",
      description: "Share recipes and insights with your kitchen team",
      icon: "👥",
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">Mobile App</h1>
            <p className="text-xl text-foreground/70">Manage your recipes and monitor taste consistency on the go</p>
          </div>
        </section>

        {/* App Features */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {screens.map((screen, i) => (
                <div key={i} className="p-8 rounded-xl border border-border hover:shadow-lg transition-all">
                  <div className="text-5xl mb-4">{screen.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{screen.title}</h3>
                  <p className="text-foreground/70">{screen.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* App Preview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">App Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="mx-auto w-full max-w-xs">
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-2 aspect-video flex items-center justify-center border-8 border-white shadow-lg">
                    <div className="text-center text-foreground/40 space-y-2">
                      <div className="text-6xl">📱</div>
                      <p className="text-sm">Screen {i}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* App Specs */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-12">App Specifications</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-primary mb-4">Platform Support</h3>
                <ul className="space-y-2 text-foreground/70">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> iOS 14+
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Android 10+
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Web Dashboard
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-accent mb-4">Connectivity</h3>
                <ul className="space-y-2 text-foreground/70">
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Bluetooth 5.0
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> WiFi Sync
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent">✓</span> Cloud Backup
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
