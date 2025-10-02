"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Crown, Check, X, BookOpen, Video, BarChart3, Clock, Users, Award, Star, Zap } from "lucide-react"
import { PaymentModal } from "./shared/payment-modal"

interface UpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  onUpgrade: () => void
}

export function UpgradeModal({ isOpen, onClose, onUpgrade }: UpgradeModalProps) {
  const [showPayment, setShowPayment] = useState(false)

  const features = [
    {
      icon: BookOpen,
      title: "All Question Papers",
      free: "2024 only (3 papers)",
      premium: "2020-2024 (80+ papers)",
    },
    {
      icon: Video,
      title: "Video Solutions",
      free: "None",
      premium: "14,400+ video explanations",
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      free: "Basic stats",
      premium: "Advanced insights & trends",
    },
    {
      icon: Clock,
      title: "Practice Tests",
      free: "5 questions per subject",
      premium: "Unlimited full-length tests",
    },
    {
      icon: Users,
      title: "Expert Support",
      free: "Community only",
      premium: "1-on-1 doubt clearing",
    },
    {
      icon: Award,
      title: "Certificates",
      free: "None",
      premium: "Performance certificates",
    },
  ]

  const testimonials = [
    {
      name: "Arjun Patel",
      score: "680/720",
      image: "/indian-male-student.png",
      text: "NeetPrep's video solutions helped me understand complex concepts easily. Got AIR 1247!",
    },
    {
      name: "Priya Sharma",
      score: "665/720",
      image: "/indian-female-student.png",
      text: "The practice tests were exactly like the real NEET exam. Highly recommend!",
    },
    {
      name: "Rohit Kumar",
      score: "672/720",
      image: "/indian-male-student-2.png",
      text: "Premium features gave me the edge I needed. Worth every rupee!",
    },
  ]

  const handleUpgradeClick = () => {
    setShowPayment(true)
  }

  const handlePaymentSuccess = () => {
    setShowPayment(false)
    onUpgrade()
    onClose()
  }

  if (showPayment) {
    return (
      <PaymentModal
        isOpen={true}
        onClose={() => setShowPayment(false)}
        onSuccess={handlePaymentSuccess}
        amount={5000}
        planName="Premium Annual"
      />
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Crown className="h-6 w-6 text-yellow-500" />
            Unlock Premium Content
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Pricing Card */}
          <Card className="border-2 border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-gray-900">Premium Plan</CardTitle>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="text-4xl font-bold text-green-600">₹5,000</span>
                <div className="text-left">
                  <div className="text-sm text-gray-500 line-through">₹10,000</div>
                  <Badge className="bg-red-500">50% OFF</Badge>
                </div>
              </div>
              <p className="text-gray-600 mt-2">One-time payment • Lifetime access</p>
            </CardHeader>
            <CardContent className="text-center">
              <Button
                onClick={handleUpgradeClick}
                size="lg"
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-3 text-lg"
              >
                <Zap className="h-5 w-5 mr-2" />
                Upgrade Now - Save ₹5,000!
              </Button>
              <p className="text-xs text-gray-500 mt-2">🔒 Secure payment • 💳 All payment methods accepted</p>
            </CardContent>
          </Card>

          {/* Features Comparison */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-center">What You Get with Premium</h3>
            <div className="grid gap-4">
              {features.map((feature, index) => (
                <Card key={index} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <feature.icon className="h-8 w-8 text-blue-500 flex-shrink-0" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                        <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
                          <div className="flex items-center gap-2">
                            <X className="h-4 w-4 text-red-500" />
                            <span className="text-gray-600">Free: {feature.free}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            <span className="text-gray-900 font-medium">Premium: {feature.premium}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Success Stories */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-center">Success Stories</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                    />
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex items-center justify-center gap-1 my-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Badge className="bg-green-100 text-green-800 mb-2">NEET Score: {testimonial.score}</Badge>
                    <p className="text-sm text-gray-600 italic">"{testimonial.text}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-6 text-center">
              <h3 className="text-2xl font-bold mb-2">Ready to Ace NEET 2025?</h3>
              <p className="mb-4 opacity-90">Join 2.5M+ students who chose NeetPrep for their NEET preparation</p>
              <Button
                onClick={handleUpgradeClick}
                size="lg"
                variant="secondary"
                className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
              >
                <Crown className="h-5 w-5 mr-2" />
                Start Premium Journey - ₹5,000
              </Button>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
