"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BookOpen, Users, Trophy, Star, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-100 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-yellow-100 rounded-full opacity-30 animate-bounce delay-500"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <Badge variant="secondary" className="w-fit bg-green-100 text-green-800 px-4 py-2">
              <Trophy className="w-4 h-4 mr-2" />
              India's #1 NEET Prep Platform
            </Badge>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Master{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">NEET</span>{" "}
                with AI-Powered Practice
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Join 50,000+ students who cracked NEET with our comprehensive platform. 14,400+ authentic questions,
                detailed solutions, and personalized AI guidance.
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">14,400+ Questions</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">50,000+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-yellow-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">4.9/5 Rating</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/login">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3"
                >
                  Start Free Practice
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 py-3 bg-transparent">
                  Explore Features
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Free to start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">No credit card required</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image and Level Check Card */}
          <div className="relative">
            {/* Hero Image */}
            <div className="relative mb-8">
              <Image
                src="/hero-neet-students.png"
                alt="Indian students preparing for NEET medical entrance exam"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
                priority
              />

              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce delay-300">
                <Trophy className="w-8 h-8 text-green-600" />
              </div>
            </div>

            {/* FREE NEET Level Check Card */}
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200 shadow-xl">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <Badge className="bg-green-600 text-white px-3 py-1">FREE</Badge>
                  <h3 className="text-2xl font-bold text-gray-900">NEET Level Check</h3>
                  <p className="text-gray-600">Take our free diagnostic test to know your current preparation level</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>20 carefully selected questions</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Instant detailed analysis</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Personalized study plan</span>
                    </div>
                  </div>
                  <Link href="/login">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      Take Free Level Check
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
