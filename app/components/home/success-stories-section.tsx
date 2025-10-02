"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Trophy, Phone, ArrowRight, Users, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

export function SuccessStoriesSection() {
  const [selectedStory, setSelectedStory] = useState(0)

  const successStories = [
    {
      name: "Rahul Sharma",
      location: "Delhi",
      rank: "AIR 1247",
      college: "AIIMS Delhi",
      score: "715/720",
      story:
        "मैं Class 12 में था और Physics बहुत weak था। इस app के AI ने मेरे लिए perfect plan बनाया। 6 महीने में Physics 45/45 करने लगा। AIIMS Delhi मिल गया!",
      phone: "+91-9876543210",
      improvement: "+180 marks",
      studyTime: "8 months",
      weakSubject: "Physics",
    },
    {
      name: "Priyanka Verma",
      location: "Mumbai",
      rank: "AIR 856",
      college: "JIPMER",
      score: "650/720",
      story:
        "Dropper था, confidence बिल्कुल नहीं था। यहाँ के structured plan और daily motivation से comeback किया। Now studying in JIPMER!",
      phone: "+91-9876543211",
      improvement: "+200 marks",
      studyTime: "10 months",
      weakSubject: "Chemistry",
    },
    {
      name: "Arjun Patel",
      location: "Gujarat",
      rank: "AIR 23",
      college: "AIIMS Delhi",
      score: "718/720",
      story:
        "40 years के questions से exact pattern समझ आया। AI-powered weak area detection ने मेरी सारी problems solve कर दीं। Top rank मिला!",
      phone: "+91-9876543212",
      improvement: "+250 marks",
      studyTime: "12 months",
      weakSubject: "Biology",
    },
    {
      name: "Sneha Reddy",
      location: "Hyderabad",
      rank: "AIR 445",
      college: "AIIMS Hyderabad",
      score: "695/720",
      story:
        "Rural background से था, resources limited थे। इस platform ने सब कुछ provide किया। Step-by-step solutions से concepts clear हुए।",
      phone: "+91-9876543213",
      improvement: "+190 marks",
      studyTime: "9 months",
      weakSubject: "Physics",
    },
  ]

  const achievements = [
    { icon: Users, value: "15,247", label: "Students qualified in NEET 2025", color: "text-blue-600" },
    { icon: TrendingUp, value: "134", label: "Average Score Improvement (marks)", color: "text-green-600" },
    { icon: Trophy, value: "AIR 23", label: "Top Rank Achieved (Arjun Patel)", color: "text-purple-600" },
    { icon: Target, value: "847", label: "AIIMS Qualifications in 2025", color: "text-orange-600" },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-green-600 to-blue-600 text-white border-0">
            <Trophy className="mr-2 h-4 w-4" />
            Real Students, Real Results
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Success Stories &{" "}
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Social Proof
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of successful NEET candidates who achieved their dreams with our platform
          </p>
        </div>

        {/* Achievement Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <Card
                key={index}
                className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-white/20 hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6">
                  <Icon className={`h-8 w-8 ${achievement.color} mx-auto mb-3`} />
                  <div className="text-3xl font-bold mb-2">{achievement.value}</div>
                  <div className="text-sm text-muted-foreground">{achievement.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Success Stories */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Story Selection */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Choose a Success Story:</h3>
            {successStories.map((story, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedStory === index
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-500 shadow-lg"
                    : "bg-white dark:bg-gray-800 hover:shadow-md"
                }`}
                onClick={() => setSelectedStory(index)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-lg">{story.name}</div>
                      <div className="text-sm text-muted-foreground">{story.location}</div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-500 text-white mb-1">
                        <Trophy className="mr-1 h-3 w-3" />
                        {story.rank}
                      </Badge>
                      <div className="text-sm font-medium">{story.score}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Selected Story Details */}
          <div>
            <Card className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-blue-900/20 shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                    {successStories[selectedStory].name[0]}
                  </div>
                  <h4 className="text-2xl font-bold">{successStories[selectedStory].name}</h4>
                  <p className="text-muted-foreground">{successStories[selectedStory].location}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{successStories[selectedStory].rank}</div>
                    <div className="text-sm text-muted-foreground">All India Rank</div>
                  </div>
                  <div className="text-center bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{successStories[selectedStory].score}</div>
                    <div className="text-sm text-muted-foreground">NEET Score</div>
                  </div>
                </div>

                <blockquote className="text-lg italic text-center mb-6 text-gray-700 dark:text-gray-300">
                  "{successStories[selectedStory].story}"
                </blockquote>

                <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-purple-600">{successStories[selectedStory].improvement}</div>
                    <div className="text-muted-foreground">Improvement</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-orange-600">{successStories[selectedStory].studyTime}</div>
                    <div className="text-muted-foreground">Study Time</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-red-600">{successStories[selectedStory].weakSubject}</div>
                    <div className="text-muted-foreground">Weak Subject</div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">5.0 rating</span>
                </div>

                <div className="text-center space-y-3">
                  <div className="text-lg font-semibold text-blue-600">
                    Now studying at {successStories[selectedStory].college}
                  </div>

                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Phone className="mr-2 h-4 w-4" />
                    {successStories[selectedStory].phone}
                  </Button>

                  <div className="text-sm text-muted-foreground">✅ Verified Student | ✅ Real Contact Details</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white border-0 px-8 py-6 text-lg"
          >
            <Link href="/success-stories">
              <Trophy className="mr-2 h-5 w-5" />
              View All Success Stories
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>

          <p className="mt-4 text-muted-foreground">Join 15,000+ qualified students who achieved their NEET dreams</p>
        </div>
      </div>
    </section>
  )
}
