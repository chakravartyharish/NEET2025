"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, CheckCircle2, Brain, Target, Clock, Users, BookOpen, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

export function ProblemSolutionSection() {
  const problems = [
    {
      icon: BookOpen,
      text: "NCERT पढ़ने के बाद भी Questions solve नहीं होते",
      color: "text-red-500",
    },
    {
      icon: Target,
      text: "Physics और Chemistry में बार-बार silly mistakes",
      color: "text-orange-500",
    },
    {
      icon: Brain,
      text: "Biology में facts याद नहीं रहते",
      color: "text-yellow-500",
    },
    {
      icon: Clock,
      text: "Mock Tests में time management fail",
      color: "text-blue-500",
    },
    {
      icon: Users,
      text: "Weak areas पता नहीं चलते, blindly study करते रहते हैं",
      color: "text-purple-500",
    },
    {
      icon: Zap,
      text: "Doubt ask करने में hesitation, coaching में crowd",
      color: "text-pink-500",
    },
  ]

  const solutions = [
    {
      icon: BookOpen,
      text: "40 साल के Actual NEET Questions से Pattern समझें",
      color: "text-green-500",
    },
    {
      icon: Brain,
      text: "Smart AI आपके Weak Topics identify करके Targeted Practice देता है",
      color: "text-blue-500",
    },
    {
      icon: Target,
      text: "Step-by-Step NCERT Line Solutions - No Confusion",
      color: "text-purple-500",
    },
    {
      icon: Clock,
      text: "24/7 Expert Doubt Resolution - 5 Min में Answer",
      color: "text-orange-500",
    },
    {
      icon: Users,
      text: "Time Management Tricks + Speed Enhancement",
      color: "text-cyan-500",
    },
    {
      icon: Zap,
      text: "Memory Techniques + Mnemonics for Biology Facts",
      color: "text-pink-500",
    },
  ]

  const comparison = [
    {
      category: "Study Material",
      others: "Generic study material",
      ours: "AI-Personalized Study Plan based on your performance",
    },
    {
      category: "Question Bank",
      others: "Limited question bank",
      ours: "40 Years Complete Question Bank (1985-2025)",
    },
    {
      category: "Solutions",
      others: "Text-only solutions",
      ours: "Video + Text + Diagrams for every solution",
    },
    {
      category: "Doubt Support",
      others: "No doubt support",
      ours: "24/7 Expert Doubt Resolution in Hindi/English",
    },
    {
      category: "Course Structure",
      others: "Fixed course structure",
      ours: "Flexible for Class 11, 12, Droppers",
    },
    {
      category: "Cost",
      others: "Expensive fees",
      ours: "70% Less Cost than offline coaching",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-red-600 to-orange-600 text-white border-0">
            <Target className="mr-2 h-4 w-4" />
            Problem-Solution Analysis
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            हर NEET Student की{" "}
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              यही Problem
            </span>{" "}
            है...
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every NEET Student's Common Problems & Our Transformation Solutions
          </p>
        </div>

        {/* Problems vs Solutions */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Problems */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-red-600 dark:text-red-400 flex items-center gap-3">
              <X className="h-6 w-6" />
              Common Problems
            </h3>
            <div className="space-y-4">
              {problems.map((problem, index) => {
                const Icon = problem.icon
                return (
                  <Card
                    key={index}
                    className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                        <Icon className={`h-5 w-5 ${problem.color} mt-1 flex-shrink-0`} />
                        <span className="text-gray-700 dark:text-gray-300">{problem.text}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-green-600 dark:text-green-400 flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6" />
              Our Solutions
            </h3>
            <div className="space-y-4">
              {solutions.map((solution, index) => {
                const Icon = solution.icon
                return (
                  <Card
                    key={index}
                    className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                        <Icon className={`h-5 w-5 ${solution.color} mt-1 flex-shrink-0`} />
                        <span className="text-gray-700 dark:text-gray-300">{solution.text}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            Why We're{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Different
            </span>{" "}
            from Other NEET Platforms
          </h3>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Feature</th>
                      <th className="px-6 py-4 text-left font-semibold">Others</th>
                      <th className="px-6 py-4 text-left font-semibold">आपका Platform</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((item, index) => (
                      <tr
                        key={index}
                        className={`border-b border-gray-200 dark:border-gray-700 ${index % 2 === 0 ? "bg-gray-50 dark:bg-gray-800/50" : "bg-white dark:bg-gray-800"}`}
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">{item.category}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                          <div className="flex items-center gap-2">
                            <X className="h-4 w-4 text-red-500" />
                            {item.others}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span className="font-medium">{item.ours}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 px-8 py-6 text-lg"
          >
            <Link href="/papers">
              <Zap className="mr-2 h-5 w-5" />
              Experience the Difference - Start FREE
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
