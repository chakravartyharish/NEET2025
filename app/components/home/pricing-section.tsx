"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { CheckCircle2, X, Zap, Crown, ArrowRight, Gift } from "lucide-react"
import Link from "next/link"

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true)

  const plans = [
    {
      name: "Free Trial",
      description: "Perfect for getting started",
      price: { monthly: 0, yearly: 0 },
      originalPrice: { monthly: 999, yearly: 9999 },
      badge: "7 Days FREE",
      badgeColor: "bg-green-500",
      features: [
        { name: "Access to 1000+ questions", included: true },
        { name: "Basic performance analytics", included: true },
        { name: "5 mock tests", included: true },
        { name: "Community forum access", included: true },
        { name: "Email support", included: true },
        { name: "AI-powered study plan", included: false },
        { name: "Complete 40-year question bank", included: false },
        { name: "24/7 expert doubt support", included: false },
        { name: "Video solutions", included: false },
        { name: "Advanced analytics", included: false },
      ],
      cta: "Start FREE Trial",
      ctaVariant: "outline" as const,
      popular: false,
    },
    {
      name: "NEET Complete",
      description: "Most popular choice for serious aspirants",
      price: { monthly: 999, yearly: 4999 },
      originalPrice: { monthly: 2499, yearly: 24999 },
      badge: "MOST POPULAR",
      badgeColor: "bg-blue-500",
      features: [
        { name: "Complete 40-year question bank", included: true },
        { name: "AI-powered personalized study plan", included: true },
        { name: "Unlimited mock tests & analysis", included: true },
        { name: "24/7 expert doubt resolution", included: true },
        { name: "15,000+ HD video solutions", included: true },
        { name: "Advanced performance analytics", included: true },
        { name: "Mobile + Desktop access", included: true },
        { name: "Hindi + English support", included: true },
        { name: "Progress tracking & reports", included: true },
        { name: "Community forum access", included: true },
      ],
      cta: "Get NEET Complete",
      ctaVariant: "default" as const,
      popular: true,
      savings: isYearly ? "Save ₹7,000" : "Save ₹1,500",
    },
    {
      name: "NEET Premium",
      description: "Ultimate preparation with personal mentorship",
      price: { monthly: 1999, yearly: 9999 },
      originalPrice: { monthly: 4999, yearly: 49999 },
      badge: "PREMIUM",
      badgeColor: "bg-purple-500",
      features: [
        { name: "Everything in NEET Complete", included: true },
        { name: "1-on-1 mentorship sessions (5 calls)", included: true },
        { name: "Physical books delivered home", included: true },
        { name: "Priority doubt resolution (<2 min)", included: true },
        { name: "Parent progress reports via WhatsApp", included: true },
        { name: "Exam day strategy session", included: true },
        { name: "College counseling support", included: true },
        { name: "Exclusive webinars with toppers", included: true },
        { name: "Custom study materials", included: true },
        { name: "Lifetime access to content", included: true },
      ],
      cta: "Get Premium Access",
      ctaVariant: "default" as const,
      popular: false,
      savings: isYearly ? "Save ₹15,000" : "Save ₹3,000",
    },
  ]

  const comparisonFeatures = [
    "Classroom Coaching: ₹1,50,000/year",
    "Other Online Platforms: ₹25,000/year",
    "Private Tutoring: ₹2,00,000/year",
  ]

  return (
    <section
      id="pricing"
      className="py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <Crown className="mr-2 h-4 w-4" />
            Affordable Pricing
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Quality Medical Education at{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Everyone's Budget
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Get world-class NEET preparation at a fraction of the cost of traditional coaching
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm ${!isYearly ? "font-semibold" : "text-muted-foreground"}`}>Monthly</span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={`text-sm ${isYearly ? "font-semibold" : "text-muted-foreground"}`}>Yearly</span>
            <Badge className="bg-green-500 text-white ml-2">Save up to 80%</Badge>
          </div>
        </div>

        {/* Cost Comparison */}
        <div className="max-w-2xl mx-auto mb-16">
          <Card className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-red-200 dark:border-red-800">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-center mb-4">Compare Traditional Costs:</h3>
              <div className="space-y-2 text-center text-muted-foreground mb-4">
                {comparisonFeatures.map((feature, index) => (
                  <div key={index} className="line-through">
                    {feature}
                  </div>
                ))}
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  Our Price: Just ₹{isYearly ? "4,999" : "999"}/{isYearly ? "year" : "month"}
                </div>
                <Badge className="bg-red-500 text-white text-lg px-4 py-2">{isYearly ? "83%" : "60%"} DISCOUNT</Badge>
                <div className="text-sm text-muted-foreground mt-2">
                  ≈ ₹{isYearly ? "14" : "33"} per day | Cost of {isYearly ? "1 Samosa" : "1 Tea"}!
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                plan.popular
                  ? "ring-2 ring-blue-500 scale-105 bg-white dark:bg-gray-800"
                  : "bg-white dark:bg-gray-800 hover:scale-105"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 text-sm font-semibold">
                  🔥 MOST POPULAR CHOICE 🔥
                </div>
              )}

              <CardHeader className={`text-center ${plan.popular ? "pt-12" : "pt-6"}`}>
                <Badge className={`${plan.badgeColor} text-white w-fit mx-auto mb-4`}>{plan.badge}</Badge>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>

                <div className="py-6">
                  {plan.price[isYearly ? "yearly" : "monthly"] === 0 ? (
                    <div className="text-4xl font-bold">FREE</div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-2xl text-muted-foreground line-through">
                          ₹{plan.originalPrice[isYearly ? "yearly" : "monthly"].toLocaleString()}
                        </span>
                        <Badge className="bg-red-500 text-white">
                          {Math.round(
                            ((plan.originalPrice[isYearly ? "yearly" : "monthly"] -
                              plan.price[isYearly ? "yearly" : "monthly"]) /
                              plan.originalPrice[isYearly ? "yearly" : "monthly"]) *
                              100,
                          )}
                          % OFF
                        </Badge>
                      </div>
                      <div className="text-4xl font-bold">
                        ₹{plan.price[isYearly ? "yearly" : "monthly"].toLocaleString()}
                      </div>
                      <div className="text-muted-foreground">/{isYearly ? "year" : "month"}</div>
                      {plan.savings && <Badge className="bg-green-500 text-white mt-2">{plan.savings}</Badge>}
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      {feature.included ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      )}
                      <span
                        className={`text-sm ${feature.included ? "text-gray-700 dark:text-gray-300" : "text-gray-400"}`}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <Button
                    asChild
                    variant={plan.ctaVariant}
                    size="lg"
                    className={`w-full ${
                      plan.ctaVariant === "default"
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                        : ""
                    }`}
                  >
                    <Link href={plan.name === "Free Trial" ? "/trial" : "/enroll"}>
                      {plan.name === "Free Trial" ? (
                        <Gift className="mr-2 h-5 w-5" />
                      ) : (
                        <Zap className="mr-2 h-5 w-5" />
                      )}
                      {plan.cta}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  {plan.name !== "Free Trial" && (
                    <div className="text-center mt-3">
                      <div className="text-sm text-muted-foreground">
                        EMI Available: ₹{Math.ceil(plan.price[isYearly ? "yearly" : "monthly"] / (isYearly ? 12 : 1))}
                        /month
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mb-12">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold mb-4">100% Money-Back Guarantee</h3>
              <p className="text-muted-foreground mb-6">
                Not satisfied? Call us within 30 days for 100% refund. No questions asked.
              </p>
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>30-Day Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>No Questions Asked</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Full Refund</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">Can I upgrade or downgrade my plan?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes, you can upgrade or downgrade your plan anytime. The price difference will be adjusted in your
                  next billing cycle.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">Is there any hidden cost?</h4>
                <p className="text-sm text-muted-foreground">
                  No hidden costs. The price you see is the price you pay. All features mentioned are included.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-2">What payment methods do you accept?</h4>
                <p className="text-sm text-muted-foreground">
                  We accept all major credit/debit cards, UPI, net banking, and EMI options through Razorpay.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
