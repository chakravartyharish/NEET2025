"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

export function FeaturesShowcase() {
  const [activeCategory, setActiveCategory] = useState("smart-study")

  const featureCategories = [
    {
      id: "smart-study",
      name: "Smart Study System",
      icon: Brain,
      color: "text-blue-600",
      features: [
        {
          icon: Brain,
          title: "AI-Powered Personalization",
          description: "Custom study plan based on your performance",
          details: "Advanced AI analyzes your strengths and weaknesses to create a personalized study roadmap",
        },
        {
          icon: BookOpen,
          title: "40-Year Question Bank",
          description: "Every NEET question from 1985-2025 with solutions",
          details: "Complete archive of all NEET questions with detailed step-by-step solutions",
        },
        {
          icon: Target,
          title: "NCERT Line-by-Line",
          description: "Exact page references for every concept",
          details: "Direct NCERT textbook references with page numbers for complete clarity",
        },
        {
          icon: Video,
          title: "Video Solutions",
          description: "15,000+ concept videos by expert faculty",
          details: "High-quality video explanations for complex concepts and problem-solving techniques",
        },
      ],
    },
    {
      id: "performance",
      name: "Performance Analytics",
      icon: BarChart3,
      color: "text-green-600",
      features: [
        {
          icon: BarChart3,
          title: "Real-time Weak Area Detection",
          description: "Know exactly what to study",
          details: "AI identifies your weak topics in real-time and suggests targeted practice",
        },
        {
          icon: Users,
          title: "Peer Comparison",
          description: "See how you rank among 2.5 lakh students",
          details: "Compare your performance with thousands of other NEET aspirants nationwide",
        },
        {
          icon: Clock,
          title: "Speed Enhancement",
          description: "Solve questions 3x faster with shortcuts",
          details: "Learn time-saving techniques and shortcuts to maximize your exam performance",
        },
        {
          icon: CheckCircle2,
          title: "Progress Tracking",
          description: "Visual graphs of your improvement journey",
          details: "Detailed analytics showing your progress over time with actionable insights",
        },
      ],
    },
    {
      id: "exam-prep",
      name: "Exam Preparation",
      icon: Target,
      color: "text-purple-600",
      features: [
        {
          icon: Target,
          title: "Mock Test Series",
          description: "200 Full-length + 500 Chapter tests",
          details: "Comprehensive test series covering all topics with detailed analysis",
        },
        {
          icon: Clock,
          title: "Time Management",
          description: "Proven strategies for 3-hour exam",
          details: "Expert techniques to manage time effectively during the actual NEET exam",
        },
        {
          icon: Brain,
          title: "Memory Techniques",
          description: "Never forget Biology facts again",
          details: "Powerful mnemonics and memory techniques for complex biological concepts",
        },
        {
          icon: BookOpen,
          title: "Last-Minute Revision",
          description: "Quick notes for all 97 chapters",
          details: "Concise revision notes and formula sheets for quick last-minute preparation",
        },
      ],
    },
    {
      id: "doubt-support",
      name: "Doubt Support",
      icon: MessageCircle,
      color: "text-orange-600",
      features: [
        {
          icon: MessageCircle,
          title: "24/7 Expert Faculty",
          description: "Get answers in 5 minutes",
          details: "Round-the-clock doubt resolution by experienced NEET faculty",
        },
        {
          icon: Smartphone,
          title: "Photo Doubt",
          description: "Click and ask any question",
          details: "Simply take a photo of your doubt and get instant expert solutions",
        },
        {
          icon: Users,
          title: "Hindi/English Support",
          description: "Comfortable language learning",
          details: "Get explanations in your preferred language for better understanding",
        },
        {
          icon: MessageCircle,
          title: "Community Forum",
          description: "Discuss with fellow NEET aspirants",
          details: "Active community of students and experts for peer learning and support",
        },
      ],
    },
  ]

  const currentCategory = featureCategories.find((cat) => cat.id === activeCategory)

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <Sparkles className="mr-2 h-4 w-4" />
            Complete Feature Showcase
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              NEET Success
            </span>{" "}
            in One App
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive platform with AI-powered features designed specifically for Indian NEET aspirants
          </p>
        </div>

        {/* Feature Categories */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg">
            {featureCategories.map((category) => {
              const Icon = category.icon
              return (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-2 p-4 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
                >
                  <Icon className="h-5 w-5" />
                  <span className="hidden sm:inline">{category.name}</span>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {featureCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-8">
              {/* Category Header */}
              <div className="text-center mb-12">
                <div className={`inline-flex items-center gap-3 mb-4`}>
                  <category.icon className={`h-8 w-8 ${category.color}`} />
                  <h3 className="text-3xl font-bold">{category.name}</h3>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {category.features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <Card
                      key={index}
                      className="group relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-white/20"
                    >
                      {/* Background Gradient */}
                      <div
                        className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${category.color.replace("text-", "from-")} to-transparent`}
                      />

                      <CardHeader className="relative z-10">
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-gradient-to-r ${category.color.replace("text-", "from-")} ${category.color.replace("text-", "to-")}/80`}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {feature.title}
                        </CardTitle>
                        <CardDescription className="text-base">{feature.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="relative z-10">
                        <p className="text-sm text-muted-foreground leading-relaxed">{feature.details}</p>
                      </CardContent>

                      {/* Hover Effect Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Key Benefits Summary */}
        <div className="mt-20">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">Why Choose Our Platform?</h3>
                <p className="text-muted-foreground">The most comprehensive NEET preparation ecosystem in India</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">40 Years</div>
                  <div className="text-sm text-muted-foreground">Complete Question Archive</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Expert Doubt Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">AI-Powered</div>
                  <div className="text-sm text-muted-foreground">Personalized Learning</div>
                </div>
              </div>

              <div className="text-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-8 py-6 text-lg"
                >
                  <Link href="/papers">
                    <Zap className="mr-2 h-5 w-5" />
                    Explore All Features - Start FREE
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
