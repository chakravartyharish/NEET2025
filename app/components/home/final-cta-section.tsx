"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Smartphone, Globe, ArrowRight, Zap, Users, Shield } from "lucide-react"
import Link from "next/link"

export function FinalCTASection() {
  const steps = [
    {
      number: "1",
      title: "Take FREE Level Test",
      description: "2 minutes",
      color: "bg-blue-500",
    },
    {
      number: "2",
      title: "Get Personalized Study Plan",
      description: "AI-powered analysis",
      color: "bg-green-500",
    },
    {
      number: "3",
      title: "Start 7-Day FREE Trial",
      description: "Full access",
      color: "bg-purple-500",
    },
    {
      number: "4",
      title: "See Your Improvement",
      description: "In 1 week",
      color: "bg-orange-500",
    },
  ]

  const guarantees = ["No Credit Card Required", "Instant Access", "30-Day Money Back Guarantee"]

  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            <Zap className="mr-2 h-4 w-4" />
            Ready to Start?
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Your NEET Success{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Journey Starts Here
            </span>
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Join 2,50,000+ students who transformed their NEET preparation with our AI-powered platform
          </p>
        </div>

        {/* Steps Process */}
        <Card className="max-w-4xl mx-auto mb-12 bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div
                    className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                  >
                    {step.number}
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
                  <p className="text-sm opacity-80">({step.description})</p>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 right-0 transform translate-x-1/2">
                      <ArrowRight className="h-6 w-6 opacity-50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main CTA */}
        <div className="text-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold border-0 px-12 py-8 text-2xl mb-6 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
          >
            <Link href="/level-test">
              <Zap className="mr-3 h-8 w-8" />
              START YOUR NEET SUCCESS JOURNEY
              <ArrowRight className="ml-3 h-8 w-8" />
            </Link>
          </Button>

          {/* Guarantees */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span className="text-sm">{guarantee}</span>
              </div>
            ))}
          </div>
        </div>

        {/* App Download & Web Access */}
        <Card className="max-w-2xl mx-auto mb-12 bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <h4 className="text-xl font-bold mb-2">Access Anywhere, Anytime</h4>
              <p className="opacity-80">Study on your preferred device</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <Smartphone className="h-12 w-12 mx-auto mb-4 opacity-80" />
                <h5 className="font-semibold mb-2">Download App</h5>
                <div className="flex gap-2 justify-center">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                  >
                    <Link href="/android">Android</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                  >
                    <Link href="/ios">iOS</Link>
                  </Button>
                </div>
              </div>

              <div className="text-center">
                <Globe className="h-12 w-12 mx-auto mb-4 opacity-80" />
                <h5 className="font-semibold mb-2">Web Access</h5>
                <div className="text-sm opacity-80">study.neetprep.com</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h4 className="text-2xl font-bold mb-2">Need Help? We're Here 24/7</h4>
              <p className="opacity-80">Get instant support from our expert team</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl mb-2">📞</div>
                <div className="font-semibold">Helpline</div>
                <div className="text-sm opacity-80">1800-XXX-NEET</div>
                <div className="text-xs opacity-60">(Toll Free)</div>
              </div>

              <div>
                <div className="text-2xl mb-2">💬</div>
                <div className="font-semibold">WhatsApp</div>
                <div className="text-sm opacity-80">+91-XXXX-NEET-25</div>
                <div className="text-xs opacity-60">(Instant Support)</div>
              </div>

              <div>
                <div className="text-2xl mb-2">✉️</div>
                <div className="font-semibold">Email</div>
                <div className="text-sm opacity-80">help@neetprep.com</div>
                <div className="text-xs opacity-60">(24-hour response)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Final Trust Indicators */}
        <div className="text-center mt-12">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="text-sm">SSL Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="text-sm">2,50,000+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm">ISO Certified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
