"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 border-t border-border/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary"></div>
              <span className="font-bold text-lg">Satvik Savor</span>
            </div>
            <p className="text-sm text-background/80">Ensuring flavor consistency with advanced sensor technology.</p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="/about" className="hover:text-background transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-background transition">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-background transition">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="/use-cases" className="hover:text-background transition">
                  Use Cases
                </Link>
              </li>
              <li>
                <Link href="/app" className="hover:text-background transition">
                  Mobile App
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-background transition">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link href="/contact" className="hover:text-background transition">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-background/70">
          <p>&copy; 2025 Satvik Savor. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-background transition">
              Privacy
            </a>
            <a href="#" className="hover:text-background transition">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
