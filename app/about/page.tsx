import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutDevice() {
  const sensors = [
    { name: "Salt Level", range: "0-10g/L", icon: "🧂" },
    { name: "Sweetness", range: "0-100%", icon: "🍯" },
    { name: "Sourness", range: "pH 0-14", icon: "🍋" },
    { name: "Spiciness", range: "0-1000 SHU", icon: "🌶️" },
    { name: "Temperature", range: "0-100°C", icon: "🌡️" },
  ]

  const benefits = [
    {
      category: "Temples",
      points: [
        "Maintain prasad consistency for devotees",
        "Preserve traditional recipes with precision",
        "Reduce food waste with optimal proportions",
        "Ensure quality across multiple temples",
      ],
    },
    {
      category: "NGOs",
      points: [
        "Provide consistent nutrition in meals",
        "Monitor food quality for beneficiaries",
        "Scale operations efficiently",
        "Track compliance with food standards",
      ],
    },
    {
      category: "Hotels",
      points: [
        "Maintain signature dish consistency",
        "Improve customer satisfaction scores",
        "Train staff with data-backed standards",
        "Reduce complaints and remakes",
      ],
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">The Satvik Savor Device</h1>
            <p className="text-xl text-foreground/70">Advanced sensor technology for precision taste management</p>
          </div>
        </section>

        {/* Device Overview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-foreground">How It Works</h2>
                <p className="text-lg text-foreground/70">
                  Satvik Savor is a sophisticated sensor device that measures five key taste dimensions in real-time.
                  Simply place a food sample, and receive instant feedback on your recipe's taste profile.
                </p>
                <ul className="space-y-3">
                  {[
                    "Compact and portable design",
                    "Non-destructive testing",
                    "Results in seconds",
                    "Wireless connectivity",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/70">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-12 flex items-center justify-center min-h-96">
                <div className="text-center space-y-4">
                  <div className="text-6xl">📱</div>
                  <p className="text-foreground/60">Device Mockup</p>
                </div>
              </div>
            </div>

            {/* What It Measures */}
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-foreground text-center">What It Measures</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {sensors.map((sensor, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-xl border border-border bg-gradient-to-br from-background to-muted text-center"
                  >
                    <div className="text-4xl mb-3">{sensor.icon}</div>
                    <h3 className="font-semibold text-foreground mb-2">{sensor.name}</h3>
                    <p className="text-sm text-foreground/60">{sensor.range}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Consistency Matters */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-foreground">Why Taste Consistency Matters</h2>
              <p className="text-xl text-foreground/70">
                In temples, NGOs, and hotels, consistency builds trust and loyalty
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Customer Trust",
                  desc: "Devotees and guests know what to expect every time they visit",
                },
                {
                  title: "Brand Reputation",
                  desc: "A signature taste becomes your identity and competitive advantage",
                },
                {
                  title: "Operational Efficiency",
                  desc: "Reduced remakes and complaints save time and resources",
                },
                {
                  title: "Data-Driven Decisions",
                  desc: "Historical taste data enables continuous recipe optimization",
                },
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits by Type */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">Benefits by Organization</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((org, i) => (
                <div key={i} className="p-8 rounded-xl border-2 border-border hover:border-primary transition-colors">
                  <h3 className="text-2xl font-bold text-primary mb-6">{org.category}</h3>
                  <ul className="space-y-4">
                    {org.points.map((point, j) => (
                      <li key={j} className="flex gap-3 text-foreground/70">
                        <span className="text-primary font-bold flex-shrink-0">✓</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-accent px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white space-y-6">
            <h2 className="text-3xl font-bold">Ready to Learn More?</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/features">
                <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-background">
                  Explore Features
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" className="bg-background text-primary hover:bg-background/90">
                  Request Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
