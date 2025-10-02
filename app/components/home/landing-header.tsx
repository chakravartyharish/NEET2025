"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X, Star, Users, Trophy, Phone, Mail } from "lucide-react"

export function LandingHeader() {
  const [isOpen, setIsOpen] = useState(false)

  const navigation = [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ]

  const trustIndicators = [
    { icon: Star, text: "4.9/5 Rating", count: "50K+ Reviews" },
    { icon: Users, text: "2.5L+ Students", count: "Active Users" },
    { icon: Trophy, text: "15K+ Qualified", count: "NEET 2025" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 dark:bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-4 text-sm">
            <Badge className="bg-white/20 text-white border-white/30 animate-pulse">🔥 LIVE</Badge>
            <span className="hidden sm:inline">2,847 students took FREE test in last 24 hours</span>
            <span className="sm:hidden">2,847 tests today!</span>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30 text-xs"
            >
              <Link href="/level-test">Take FREE Test</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <div>
              <div className="font-bold text-xl">NEET Prep</div>
              <div className="text-xs text-muted-foreground">India's #1 Platform</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Trust Indicators - Desktop */}
          <div className="hidden lg:flex items-center space-x-6">
            {trustIndicators.map((indicator, index) => {
              const Icon = indicator.icon
              return (
                <div key={index} className="flex items-center space-x-2">
                  <Icon className="h-4 w-4 text-primary" />
                  <div className="text-xs">
                    <div className="font-semibold">{indicator.text}</div>
                    <div className="text-muted-foreground">{indicator.count}</div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button asChild variant="outline">
              <Link href="/login">Sign In</Link>
            </Button>
            <Button
              asChild
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Link href="/papers">Start Learning</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between pb-6 border-b">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">N</span>
                    </div>
                    <span className="font-bold">NEET Prep</span>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-6 w-6" />
                  </Button>
                </div>

                {/* Trust Indicators - Mobile */}
                <div className="py-6 border-b">
                  <div className="grid grid-cols-1 gap-4">
                    {trustIndicators.map((indicator, index) => {
                      const Icon = indicator.icon
                      return (
                        <div key={index} className="flex items-center space-x-3">
                          <Icon className="h-5 w-5 text-primary" />
                          <div>
                            <div className="font-semibold text-sm">{indicator.text}</div>
                            <div className="text-xs text-muted-foreground">{indicator.count}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-6">
                  <div className="space-y-4">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block py-2 text-lg font-medium transition-colors hover:text-primary"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </nav>

                {/* Mobile CTA */}
                <div className="space-y-4 pt-6 border-t">
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                      Sign In
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <Link href="/papers" onClick={() => setIsOpen(false)}>
                      Start Learning
                    </Link>
                  </Button>
                </div>

                {/* Contact Info */}
                <div className="pt-6 border-t">
                  <div className="text-center space-y-2">
                    <div className="flex items-center justify-center gap-2 text-sm">
                      <Phone className="h-4 w-4" />
                      <span>1800-XXX-NEET</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm">
                      <Mail className="h-4 w-4" />
                      <span>help@neetprep.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
