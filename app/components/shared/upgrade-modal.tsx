"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Crown, Check, Target, Award, Sparkles, Rocket, Diamond, X } from "lucide-react"
import { PaymentModal } from "./payment-modal"

interface UpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  onUpgrade: () => Promise<void>
  upgradeType: "basic" | "full"
}

export function UpgradeModal({ isOpen, onClose, onUpgrade, upgradeType }: UpgradeModalProps) {
  const [showPayment, setShowPayment] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "full">(upgradeType)
  const [isLoading, setIsLoading] = useState(false)

  const handleUpgrade = async (plan: "basic" | "full") => {
    setIsLoading(true)
    try {
      if (plan === "basic") {
        // For demo purposes, directly upgrade
        await onUpgrade()
        onClose()
      } else {
        // Show payment modal for full premium
        setSelectedPlan(plan)
        setShowPayment(true)
      }
    } catch (error) {
      console.error("Upgrade failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePaymentSuccess = async () => {
    setShowPayment(false)
    await onUpgrade()
    onClose()
  }

  const basicFeatures = [
    "Access to all 5 years of NEET papers (2020-2024)",
    "14,400+ authentic NEET questions",
    "Detailed solutions for every question",
    "Subject-wise practice (Physics, Chemistry, Biology)",
    "Progress tracking and analytics",
    "Bookmark important questions",
    "Mobile-responsive design",
    "Basic performance insights",
  ]

  const fullFeatures = [
    "Everything in Basic Premium",
    "AI-powered personalized learning",
    "Video explanations for complex topics",
    "Advanced mistake analysis",
    "Spaced repetition system",
    "Live doubt clearing sessions",
    "Expert tips and shortcuts",
    "Priority customer support",
    "Offline question download",
    "Custom study plans",
    "Performance comparison with toppers",
    "Mock test series with detailed analysis",
  ]

  return (
    <>
      <Dialog open={isOpen && !showPayment} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Unlock Your NEET Success
            </DialogTitle>
            <DialogDescription className="text-center text-lg">
              Choose the perfect plan to accelerate your NEET preparation
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="basic" className="flex items-center gap-2">
                <Crown className="h-4 w-4" />
                Basic Premium
              </TabsTrigger>
              <TabsTrigger value="full" className="flex items-center gap-2">
                <Diamond className="h-4 w-4" />
                Full Premium
              </TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6">
              <Card className="border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
                    <Crown className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Basic Premium</CardTitle>
                  <CardDescription className="text-lg">Perfect for serious NEET aspirants</CardDescription>
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <span className="text-3xl font-bold">₹999</span>
                    <span className="text-lg text-muted-foreground line-through">₹2999</span>
                    <Badge className="bg-green-500 text-white">67% OFF</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">One-time payment • Lifetime access</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    {basicFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={() => handleUpgrade("basic")}
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white"
                    size="lg"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Upgrading...
                      </div>
                    ) : (
                      <>
                        <Crown className="mr-2 h-5 w-5" />
                        Upgrade to Basic Premium
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="full" className="space-y-6">
              <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    <Sparkles className="h-3 w-3 mr-1" />
                    MOST POPULAR
                  </Badge>
                </div>
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                    <Diamond className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Full Premium</CardTitle>
                  <CardDescription className="text-lg">Complete NEET mastery with AI guidance</CardDescription>
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <span className="text-3xl font-bold">₹1999</span>
                    <span className="text-lg text-muted-foreground line-through">₹5999</span>
                    <Badge className="bg-green-500 text-white">67% OFF</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">One-time payment • Lifetime access</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    {fullFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={() => handleUpgrade("full")}
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    size="lg"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <>
                        <Diamond className="mr-2 h-5 w-5" />
                        Upgrade to Full Premium
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Success Stories */}
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-center">What Our Students Say</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Award className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Priya Sharma</p>
                      <p className="text-xs text-muted-foreground">AIR 247</p>
                    </div>
                  </div>
                  <p className="text-sm">
                    "The detailed solutions helped me understand concepts I struggled with for months!"
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Target className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Rahul Kumar</p>
                      <p className="text-xs text-muted-foreground">AIR 156</p>
                    </div>
                  </div>
                  <p className="text-sm">
                    "AI-powered practice made my preparation so much more efficient and focused."
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <Rocket className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Ananya Patel</p>
                      <p className="text-xs text-muted-foreground">AIR 89</p>
                    </div>
                  </div>
                  <p className="text-sm">"The mock tests and analysis helped me identify and fix my weak areas."</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="h-4 w-4 text-white" />
              </div>
              <h4 className="font-semibold text-green-800">30-Day Money Back Guarantee</h4>
            </div>
            <p className="text-sm text-green-700 text-center">
              Not satisfied? Get a full refund within 30 days, no questions asked.
            </p>
          </div>

          <Button variant="ghost" onClick={onClose} className="w-full">
            <X className="mr-2 h-4 w-4" />
            Maybe Later
          </Button>
        </DialogContent>
      </Dialog>

      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        onSuccess={handlePaymentSuccess}
        plan={selectedPlan}
        amount={selectedPlan === "basic" ? 999 : 1999}
      />
    </>
  )
}
