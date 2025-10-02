"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin, Shield, Award, Users, Star } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Our Faculty", href: "/faculty" },
    { name: "Success Stories", href: "/success-stories" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
  ]

  const features = [
    { name: "Question Papers", href: "/papers" },
    { name: "Mock Tests", href: "/mock-tests" },
    { name: "Video Lectures", href: "/videos" },
    { name: "Doubt Resolution", href: "/doubts" },
    { name: "Performance Analytics", href: "/analytics" },
    { name: "Study Planner", href: "/planner" },
  ]

  const support = [
    { name: "Help Center", href: "/help" },
    { name: "Technical Support", href: "/support" },
    { name: "Contact Us", href: "/contact" },
    { name: "WhatsApp Support", href: "https://wa.me/919876543210" },
    { name: "Email Support", href: "mailto:help@neetprep.com" },
    { name: "Live Chat", href: "/chat" },
  ]

  const legal = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Refund Policy", href: "/refund" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Disclaimer", href: "/disclaimer" },
    { name: "GDPR", href: "/gdpr" },
  ]

  const trustIndicators = [
    { icon: Shield, text: "SSL Secured", subtext: "Your data is safe" },
    { icon: Award, text: "ISO 27001 Certified", subtext: "Quality assured" },
    { icon: Users, text: "2,50,000+ Students", subtext: "Trust our platform" },
    { icon: Star, text: "4.9/5 Rating", subtext: "50,000+ reviews" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/neetprep", color: "hover:text-blue-600" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/neetprep", color: "hover:text-pink-600" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/neetprep", color: "hover:text-red-600" },
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/neetprep", color: "hover:text-blue-400" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <div>
                <div className="font-bold text-2xl">NEET Prep</div>
                <div className="text-sm text-gray-400">India's #1 NEET Platform</div>
              </div>
            </div>

            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering 2,50,000+ students across India to achieve their medical dreams through AI-powered personalized
              learning, comprehensive question banks, and expert guidance.
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {trustIndicators.map((indicator, index) => {
                const Icon = indicator.icon
                return (
                  <div key={index} className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-sm font-semibold">{indicator.text}</div>
                      <div className="text-xs text-gray-400">{indicator.subtext}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    className={`p-2 bg-gray-800 rounded-lg transition-colors ${social.color}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Features</h3>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index}>
                  <Link href={feature.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                    {feature.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Support</h3>
            <ul className="space-y-3 mb-8">
              {support.slice(0, 4).map((item, index) => (
                <li key={index}>
                  <Link href={item.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {legal.slice(0, 3).map((item, index) => (
                <li key={index}>
                  <Link href={item.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Contact Information */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <Phone className="h-5 w-5 text-blue-400" />
            <div>
              <div className="font-semibold">24/7 Helpline</div>
              <div className="text-sm text-gray-400">1800-XXX-NEET (Toll Free)</div>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <Mail className="h-5 w-5 text-green-400" />
            <div>
              <div className="font-semibold">Email Support</div>
              <div className="text-sm text-gray-400">help@neetprep.com</div>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <MapPin className="h-5 w-5 text-red-400" />
            <div>
              <div className="font-semibold">Head Office</div>
              <div className="text-sm text-gray-400">New Delhi, India</div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-400">
            © 2024 NEET Prep. All rights reserved. | Registered with Ministry of Education, Govt. of India
          </div>

          <div className="flex items-center gap-4">
            <Badge className="bg-green-600 text-white">
              <Award className="mr-1 h-3 w-3" />
              Featured in Times of India
            </Badge>
            <Badge className="bg-blue-600 text-white">
              <Shield className="mr-1 h-3 w-3" />
              SSL Secured
            </Badge>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          asChild
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl animate-bounce"
        >
          <Link href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
            <Phone className="h-6 w-6 mr-2" />
            WhatsApp Support
          </Link>
        </Button>
      </div>
    </footer>
  )
}
