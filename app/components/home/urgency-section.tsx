"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Gift, Zap, ArrowRight, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export function UrgencySection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 23,
    minutes: 45,
    seconds: 30,
  })

  const [seatsLeft, setSeatsLeft] = useState(247)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev

        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else if (days > 0) {
          days--
          hours = 23
          minutes = 59
          seconds = 59
        }

        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Simulate seats decreasing
    const seatsTimer = setInterval(() => {
      setSeatsLeft((prev) => Math.max(200, prev - Math.floor(Math.random() * 2)))
    }, 30000)

    return () => clearInterval(seatsTimer)
  }, [])

  const bonusFeatures = [
    {
      icon: "📚",
      title: "Physical Books",
      description: "Delivered to home (Worth ₹3,000)",
    },
    {
      icon: "👨‍🏫",
      title: "1-on-1 Mentorship",
      description: "5 personal guidance sessions (Worth ₹5,000)",
    },
    {
      icon: "📱",
      title: "Parent Progress Reports",
      description: "Weekly updates via WhatsApp (Worth ₹2,000)",
    },
    {
      icon: "🎯",
      title: "Exam Day Strategy",
      description: "Special preparation session (Worth ₹5,000)",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-red-900/20 dark:via-orange-900/20 dark:to-yellow-900/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-red-600 to-orange-600 text-white border-0 animate-pulse">
            <Clock className="mr-2 h-4 w-4" />
            Limited Time Offer
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              NEET 2026 BATCH
            </span>{" "}
            Enrollment Closing Soon!
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't Miss Out - Secure Your Seat in India's Most Successful NEET Preparation Program
          </p>
        </div>

        {/* Urgency Card */}
        <Card className="max-w-4xl mx-auto mb-12 bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="text-3xl font-bold mb-4">⚠️ URGENT NOTICE ⚠️</div>
              <div className="text-xl mb-2">Only {seatsLeft} seats left in this batch</div>
              <div className="text-lg opacity-90">Offer Ends in:</div>
            </div>

            {/* Countdown Timer */}
            <div className="grid grid-cols-4 gap-4 mb-8 max-w-md mx-auto">
              <div className="text-center bg-white/20 rounded-lg p-4">
                <div className="text-3xl font-bold">{timeLeft.days}</div>
                <div className="text-sm opacity-80">Days</div>
              </div>
              <div className="text-center bg-white/20 rounded-lg p-4">
                <div className="text-3xl font-bold">{timeLeft.hours}</div>
                <div className="text-sm opacity-80">Hours</div>
              </div>
              <div className="text-center bg-white/20 rounded-lg p-4">
                <div className="text-3xl font-bold">{timeLeft.minutes}</div>
                <div className="text-sm opacity-80">Minutes</div>
              </div>
              <div className="text-center bg-white/20 rounded-lg p-4">
                <div className="text-3xl font-bold">{timeLeft.seconds}</div>
                <div className="text-sm opacity-80">Seconds</div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold mb-2">🔥 FREE Bonus Worth ₹15,000 🔥</div>
              <div className="text-lg opacity-90">Available only for the next {seatsLeft} students</div>
            </div>
          </CardContent>
        </Card>

        {/* Bonus Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {bonusFeatures.map((bonus, index) => (
            <Card key={index} className="text-center bg-white dark:bg-gray-800 hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="text-4xl mb-4">{bonus.icon}</div>
                <h4 className="font-semibold text-lg mb-2">{bonus.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{bonus.description}</p>
                <Badge className="bg-green-500 text-white">
                  <CheckCircle2 className="mr-1 h-3 w-3" />
                  FREE
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pricing Comparison */}
        <Card className="max-w-3xl mx-auto mb-12 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">NEET 2026 COMPLETE COURSE</h3>
              <div className="space-y-2 text-muted-foreground">
                <div className="line-through">Classroom Coaching: ₹1,50,000/year</div>
                <div className="line-through">Online Platforms: ₹25,000/year</div>
              </div>
            </div>

            <div className="text-center mb-8">
              <div className="text-4xl font-bold text-green-600 mb-2">OUR PRICE: Just ₹4,999/year</div>
              <Badge className="bg-red-500 text-white text-lg px-4 py-2">83% DISCOUNT</Badge>
              <div className="text-lg text-muted-foreground mt-2">≈ ₹14 per day | Cost of 1 Samosa!</div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>Complete 40-Year Question Bank</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>Unlimited Mock Tests & Analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>24/7 Doubt Resolution</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>Live Classes by Expert Faculty</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>Mobile + Desktop Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>All Bonus Features Worth ₹15,000</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-muted-foreground mb-4">EMI Options Available: ₹500/month</div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white border-0 px-8 py-6 text-lg"
                >
                  <Link href="/trial">
                    <Gift className="mr-2 h-5 w-5" />
                    Get 7 Days FREE Trial
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white border-0 px-8 py-6 text-lg animate-pulse"
                >
                  <Link href="/enroll">
                    <Zap className="mr-2 h-5 w-5" />
                    ENROLL NOW - SAVE ₹15,000
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <div className="text-sm text-muted-foreground mt-4">
                Pay After You're Satisfied | No Registration Required
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Money Back Guarantee */}
        <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardContent className="p-6 text-center">
            <div className="text-2xl mb-4">🛡️</div>
            <h4 className="text-xl font-bold mb-2">100% Money-Back Guarantee</h4>
            <p className="text-muted-foreground">
              Not satisfied? Call us within 30 days for 100% refund. No questions asked.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
