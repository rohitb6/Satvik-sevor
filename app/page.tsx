import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, TrendingUp, BarChart3, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-muted px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto w-full py-20">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
                  <span className="text-primary">Satvik Savor</span> — Ensuring Flavor{" "}
                  <span className="text-accent">Consistency</span> with Technology
                </h1>
                <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                  Real-time taste monitoring for temples, NGOs, and hotels. Maintain perfect flavor balance
                  effortlessly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/about">
                  <Button size="lg" className="gap-2">
                    Explore Device <ArrowRight size={20} />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline">
                    View Dashboard
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Device Mockup */}
            <div className="mt-20 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl border border-border p-8 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center py-8">
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">98%</div>
                    <p className="text-foreground/60">Accuracy Rate</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-accent">Real-time</div>
                    <p className="text-foreground/60">Sensor Feedback</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">5</div>
                    <p className="text-foreground/60">Taste Dimensions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Satvik Savor Solves */}
        <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Satvik Savor Solves</h2>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Eliminate guesswork in food preparation and maintain consistent taste across all meals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary text-background flex items-center justify-center mb-4">
                  <AlertCircle size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Inconsistent Taste</h3>
                <p className="text-foreground/70">
                  Different taste profiles across batches and locations lead to customer dissatisfaction
                </p>
              </div>

              <div className="p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border">
                <div className="w-12 h-12 rounded-lg bg-accent text-background flex items-center justify-center mb-4">
                  <TrendingUp size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Quality Control</h3>
                <p className="text-foreground/70">
                  Manual testing is subjective, time-consuming, and prone to human error
                </p>
              </div>

              <div className="p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary text-background flex items-center justify-center mb-4">
                  <BarChart3 size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Data Insights</h3>
                <p className="text-foreground/70">
                  No historical data to identify patterns or optimize recipes over time
                </p>
              </div>

              <div className="p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border">
                <div className="w-12 h-12 rounded-lg bg-accent text-background flex items-center justify-center mb-4">
                  <Zap size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Operational Efficiency</h3>
                <p className="text-foreground/70">
                  Lack of centralized monitoring makes managing multiple kitchens difficult
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Overview */}
        <section className="py-20 bg-muted/40 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Powerful Features</h2>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Everything you need for complete taste consistency management
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🎯", title: "Real-time Monitoring", desc: "Instant taste parameter detection" },
                { icon: "📊", title: "Smart Analytics", desc: "Data-driven recipe insights" },
                { icon: "🔔", title: "Alerts", desc: "Automatic deviation notifications" },
                { icon: "📱", title: "Mobile App", desc: "Manage recipes on the go" },
                { icon: "☁️", title: "Cloud Sync", desc: "Multi-location management" },
                { icon: "📈", title: "Batch Tracking", desc: "Consistency scoring" },
              ].map((feature, i) => (
                <div key={i} className="p-6 bg-white rounded-xl border border-border hover:shadow-lg transition-shadow">
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-foreground/60">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-accent px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Transform Your Kitchen?</h2>
            <p className="text-lg opacity-90">Join temples, NGOs, and hotels already using Satvik Savor</p>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-background">
                Get in Touch <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
