"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
    alert("Thank you for reaching out! We'll get back to you soon.")
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">Get in Touch</h1>
            <p className="text-xl text-foreground/70">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  placeholder="your@email.com"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background resize-none"
                  placeholder="Tell us about your needs..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </section>

        {/* Info Cards */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-12">Other Ways to Connect</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg border border-border p-8 text-center">
                <div className="text-4xl mb-4">📧</div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-foreground/70">contact@satvicsavor.com</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-8 text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                <p className="text-foreground/70">+1 (800) FLAVOR-1</p>
              </div>
              <div className="bg-white rounded-lg border border-border p-8 text-center">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="font-semibold text-foreground mb-2">Social Media</h3>
                <p className="text-foreground/70">@SatvikSavor</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
