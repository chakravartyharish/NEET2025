"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Brain,
  BookOpen,
  BarChart3,
  Clock,
  Users,
  Video,
  MessageCircle,
  Smartphone,
  Zap,
  Target,
  ArrowRight,
  Sparkles,
  Trophy,
  Globe,
  Shield,
} from "lucide-react"
import Link from "next/link"

export function FeaturesSection() {
  const mainFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Personalization",
      description: "Smart study plans tailored to your learning style and weak areas",
      details: "Advanced AI analyzes your performance patterns and creates personalized study roadmaps",
      color: "from-blue-500 to-cyan-500",
      stats: "98% accuracy in weak area detection",
    },
    {
      icon: BookOpen,
      title: "40-Year Question Archive",
      description: "Complete NEET question bank from 1985-2025 with detailed solutions",
      details: "Every single NEET question ever asked with step-by-step video and text solutions",
      color: "from-green-500 to-emerald-500",
      stats: "50,000+ questions with solutions",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Real-time performance tracking and improvement insights",
      details: "Comprehensive analytics showing your progress, weak areas, and improvement trends",
      color: "from-purple-500 to-pink-500",
      stats: "Track 200+ performance metrics",
    },
    {
      icon: MessageCircle,
      title: "24/7 Expert Support",
      description: "Instant doubt resolution by experienced NEET faculty",
      details: "Get answers to your questions within 5 minutes from expert teachers",
      color: "from-orange-500 to-red-500",
      stats: "Average response time: 3 minutes",
    },
  ]

  const additionalFeatures = [
    {
      icon: Video,
      title: "HD Video Lectures",
      description: "15,000+ concept videos by top faculty",
    },
    {
      icon: Target,
      title: "Mock Test Series",
      description: "200+ full-length tests with analysis",
    },
    {
      icon: Clock,
      title: "Time Management",
      description: "Proven strategies for exam success",
    },
    {
      icon: Users,
      title: "Peer Learning",
      description: "Study with 2.5L+ students nationwide",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Study anywhere, anytime on any device",
    },
    {
      icon: Globe,
      title: "Hindi + English",
      description: "Content available in both languages",
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "ISO certified with data protection",
    },
    {
      icon: Trophy,
      title: "Success Guarantee",
      description: "30-day money-back guarantee",
    },
  ]

  const comparisonData = [
    {
      feature: "Question Bank",
      others: "Limited questions",
      ours: "40 years complete archive",
      advantage: "10x more content",
    },
    {
      feature: "Personalization",
      others: "One-size-fits-all",
      ours: "AI-powered custom plans",
      advantage: "Personalized learning",
    },
    {
      feature: "Doubt Support",
      others: "Email support only",
      ours: "24/7 instant resolution",
      advantage: "5-minute response",
    },
    {
      feature: "Cost",
      others: "₹25,000+ per year",
      ours: "₹4,999 per year",
      advantage: "80% cost savings",
    },
  ]

  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <Sparkles className="mr-2 h-4 w-4" />
            Comprehensive Features
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              NEET Success
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The most comprehensive NEET preparation platform with AI-powered features designed for Indian students
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {mainFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-105 bg-white dark:bg-gray-800"
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${feature.color}`}
                />

                <CardHeader className="relative z-10 pb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-r ${feature.color}`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>

                <CardContent className="relative z-10">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{feature.details}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {feature.stats}
                    </Badge>
                    <Button variant="ghost" size="sm" className="group-hover:text-primary">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
              </Card>
            )
          })}
        </div>

        {/* Additional Features Grid */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">
            Plus{" "}
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Many More Features
            </span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="text-center hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 group"
                >
                  <CardContent className="p-6">
                    <Icon className="h-8 w-8 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" />
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            How We{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Compare</span>{" "}
            to Others
          </h3>

          <Card className="overflow-hidden max-w-4xl mx-auto">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Feature</th>
                      <th className="px-6 py-4 text-left font-semibold">Other Platforms</th>
                      <th className="px-6 py-4 text-left font-semibold">NEET Prep</th>
                      <th className="px-6 py-4 text-left font-semibold">Advantage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((item, index) => (
                      <tr
                        key={index}
                        className={`border-b border-gray-200 dark:border-gray-700 ${
                          index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800/50" : "bg-white dark:bg-gray-800"
                        }`}
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">{item.feature}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{item.others}</td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300 font-medium">{item.ours}</td>
                        <td className="px-6 py-4">
                          <Badge className="bg-green-500 text-white">{item.advantage}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Experience the Difference?</h3>
              <p className="text-muted-foreground mb-6">
                Join 2,50,000+ students who chose the smarter way to prepare for NEET
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
                >
                  <Link href="/level-test">
                    <Zap className="mr-2 h-5 w-5" />
                    Take FREE Level Test
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/trial">
                    Start 7-Day FREE Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
