"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Trophy, Quote, ChevronLeft, ChevronRight, Play, Users } from "lucide-react"
import Link from "next/link"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      location: "Delhi",
      rank: "AIR 1247",
      college: "AIIMS Delhi",
      score: "715/720",
      improvement: "+180 marks",
      studyTime: "8 months",
      photo: "/indian-male-student.png",
      quote:
        "मैं Class 12 में था और Physics बहुत weak था। इस app के AI ने मेरे लिए perfect plan बनाया। 6 महीने में Physics 45/45 करने लगा। AIIMS Delhi मिल गया! The personalized study plan was a game-changer.",
      videoUrl: "/testimonials/rahul-sharma.mp4",
      subjects: ["Physics", "Chemistry", "Biology"],
      rating: 5,
    },
    {
      id: 2,
      name: "Priyanka Verma",
      location: "Mumbai",
      rank: "AIR 856",
      college: "JIPMER",
      score: "650/720",
      improvement: "+200 marks",
      studyTime: "10 months",
      photo: "/indian-female-student.png",
      quote:
        "Dropper था, confidence बिल्कुल नहीं था। यहाँ के structured plan और daily motivation से comeback किया। The mock tests were exactly like the real NEET exam. Now studying in JIPMER!",
      videoUrl: "/testimonials/priyanka-verma.mp4",
      subjects: ["Chemistry", "Biology", "Physics"],
      rating: 5,
    },
    {
      id: 3,
      name: "Arjun Patel",
      location: "Gujarat",
      rank: "AIR 23",
      college: "AIIMS Delhi",
      score: "718/720",
      improvement: "+250 marks",
      studyTime: "12 months",
      photo: "/indian-male-student-2.png",
      quote:
        "40 years के questions से exact pattern समझ आया। AI-powered weak area detection ने मेरी सारी problems solve कर दीं। The doubt resolution was instant and helpful. Top rank मिला!",
      videoUrl: "/testimonials/arjun-patel.mp4",
      subjects: ["Biology", "Physics", "Chemistry"],
      rating: 5,
    },
    {
      id: 4,
      name: "Sneha Reddy",
      location: "Hyderabad",
      rank: "AIR 445",
      college: "AIIMS Hyderabad",
      score: "695/720",
      improvement: "+190 marks",
      studyTime: "9 months",
      photo: "/indian-female-student-2.png",
      quote:
        "Rural background से था, resources limited थे। इस platform ने सब कुछ provide किया। Step-by-step solutions से concepts clear हुए। The Hindi explanations helped me understand better.",
      videoUrl: "/testimonials/sneha-reddy.mp4",
      subjects: ["Biology", "Chemistry", "Physics"],
      rating: 5,
    },
    {
      id: 5,
      name: "Vikash Kumar",
      location: "Patna",
      rank: "AIR 678",
      college: "KGMU Lucknow",
      score: "680/720",
      improvement: "+170 marks",
      studyTime: "11 months",
      photo: "/indian-male-student-3.png",
      quote:
        "Small town से था, coaching afford नहीं कर सकते थे। This platform gave me everything I needed. The quality of education was better than expensive coaching institutes.",
      videoUrl: "/testimonials/vikash-kumar.mp4",
      subjects: ["Physics", "Biology", "Chemistry"],
      rating: 5,
    },
  ]

  const stats = [
    { value: "15,247", label: "Students Qualified", subtext: "NEET 2025" },
    { value: "134", label: "Avg. Improvement", subtext: "marks in 6 months" },
    { value: "AIR 23", label: "Top Rank", subtext: "Arjun Patel" },
    { value: "847", label: "AIIMS Qualified", subtext: "in 2025" },
  ]

  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const currentStudent = testimonials[currentTestimonial]

  return (
    <section
      id="reviews"
      className="py-24 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-green-600 to-blue-600 text-white border-0">
            <Trophy className="mr-2 h-4 w-4" />
            Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Real Students,{" "}
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Real Results
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from thousands of successful NEET candidates who achieved their dreams with our platform
          </p>
        </div>

        {/* Success Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.subtext}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-6xl mx-auto mb-16">
          <Card className="overflow-hidden bg-white dark:bg-gray-800 shadow-2xl">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2">
                {/* Student Info & Quote */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {currentStudent.name[0]}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{currentStudent.name}</h3>
                      <p className="text-muted-foreground">{currentStudent.location}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className="bg-green-500 text-white">
                          <Trophy className="mr-1 h-3 w-3" />
                          {currentStudent.rank}
                        </Badge>
                        <Badge variant="secondary">{currentStudent.score}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="relative mb-6">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                    <blockquote className="text-lg leading-relaxed pl-6 italic">"{currentStudent.quote}"</blockquote>
                  </div>

                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(currentStudent.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                    <span className="ml-2 text-sm text-muted-foreground">5.0 rating</span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                      <div className="font-bold text-green-600">{currentStudent.improvement}</div>
                      <div className="text-xs text-muted-foreground">Improvement</div>
                    </div>
                    <div className="text-center bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                      <div className="font-bold text-blue-600">{currentStudent.studyTime}</div>
                      <div className="text-xs text-muted-foreground">Study Time</div>
                    </div>
                    <div className="text-center bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                      <div className="font-bold text-purple-600">{currentStudent.college}</div>
                      <div className="text-xs text-muted-foreground">College</div>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button variant="outline" className="bg-transparent">
                      <Play className="mr-2 h-4 w-4" />
                      Watch Video Testimonial
                    </Button>
                  </div>
                </div>

                {/* Student Photo & Navigation */}
                <div className="relative bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="relative mb-8">
                    <div className="w-64 h-64 mx-auto rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={currentStudent.photo || "/placeholder.svg"}
                        alt={currentStudent.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
                      <Trophy className="h-6 w-6 text-yellow-500" />
                    </div>
                  </div>

                  {/* Navigation Controls */}
                  <div className="flex items-center justify-center gap-4">
                    <Button variant="outline" size="icon" onClick={prevTestimonial}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex gap-2">
                      {testimonials.map((_, index) => (
                        <button
                          key={index}
                          className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentTestimonial ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
                          }`}
                          onClick={() => {
                            setCurrentTestimonial(index)
                            setIsAutoPlaying(false)
                          }}
                        />
                      ))}
                    </div>

                    <Button variant="outline" size="icon" onClick={nextTestimonial}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="text-center mt-4">
                    <p className="text-sm text-muted-foreground">
                      {currentTestimonial + 1} of {testimonials.length} success stories
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Testimonials Grid */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">More Success Stories</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((student, index) => (
              <Card
                key={student.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  index === currentTestimonial ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => {
                  setCurrentTestimonial(index)
                  setIsAutoPlaying(false)
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                      {student.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold">{student.name}</div>
                      <div className="text-sm text-muted-foreground">{student.location}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-green-500 text-white text-xs">
                      <Trophy className="mr-1 h-3 w-3" />
                      {student.rank}
                    </Badge>
                    <div className="text-sm font-medium">{student.score}</div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-3">{student.quote}</p>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex">
                      {[...Array(student.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground">{student.college}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
              <p className="text-muted-foreground mb-6">
                Start your NEET success journey today and become our next success story
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white border-0"
                >
                  <Link href="/level-test">
                    <Users className="mr-2 h-5 w-5" />
                    Join 15,000+ Qualified Students
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/success-stories">View All Success Stories</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
