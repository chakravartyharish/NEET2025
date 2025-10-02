"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  CreditCard,
  Smartphone,
  Building2,
  Shield,
  Lock,
  CheckCircle,
  Crown,
  Diamond,
  ArrowLeft,
  Loader2,
} from "lucide-react"
import Image from "next/image"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  plan: "basic" | "full"
  amount: number
}

export function PaymentModal({ isOpen, onClose, onSuccess, plan, amount }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState<"method" | "details" | "processing" | "success">("method")

  const handlePayment = async () => {
    setStep("processing")
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      setStep("success")
      setTimeout(() => {
        onSuccess()
      }, 2000)
    }, 3000)
  }

  const resetModal = () => {
    setStep("method")
    setIsProcessing(false)
    setPaymentMethod("card")
  }

  const handleClose = () => {
    resetModal()
    onClose()
  }

  const planDetails = {
    basic: {
      name: "Basic Premium",
      icon: Crown,
      color: "from-amber-500 to-orange-500",
      features: ["All NEET papers (2020-2024)", "14,400+ questions", "Detailed solutions", "Progress tracking"],
    },
    full: {
      name: "Full Premium",
      icon: Diamond,
      color: "from-purple-500 to-pink-500",
      features: ["Everything in Basic", "AI-powered learning", "Video explanations", "Live doubt sessions"],
    },
  }

  const currentPlan = planDetails[plan]
  const PlanIcon = currentPlan.icon

  if (step === "processing") {
    return (
      <Dialog open={isOpen} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Processing Payment</h3>
            <p className="text-muted-foreground">Please wait while we process your payment securely...</p>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>256-bit SSL encryption</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (step === "success") {
    return (
      <Dialog open={isOpen} onOpenChange={() => {}}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Payment Successful!</h3>
            <p className="text-muted-foreground mb-4">
              Welcome to {currentPlan.name}! Your account has been upgraded successfully.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-green-800">
                You now have access to all premium features. Start practicing with unlimited questions!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={step === "details" ? () => setStep("method") : handleClose}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <DialogTitle>Complete Your Purchase</DialogTitle>
              <DialogDescription>Secure payment powered by Razorpay</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 bg-gradient-to-r ${currentPlan.color} rounded-full flex items-center justify-center`}
                >
                  <PlanIcon className="h-4 w-4 text-white" />
                </div>
                {currentPlan.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {currentPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Plan Price</span>
                  <span>₹{amount}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{plan === "basic" ? 2000 : 4000}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%)</span>
                  <span>₹{Math.round(amount * 0.18)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{amount + Math.round(amount * 0.18)}</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center gap-2 text-sm text-blue-800">
                  <Shield className="h-4 w-4" />
                  <span>30-day money-back guarantee</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Choose your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {step === "method" && (
                <>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                        <CreditCard className="h-4 w-4" />
                        <span>Credit/Debit Card</span>
                      </Label>
                      <div className="flex gap-1">
                        <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                          VISA
                        </div>
                        <div className="w-8 h-5 bg-red-600 rounded text-white text-xs flex items-center justify-center font-bold">
                          MC
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Smartphone className="h-4 w-4" />
                        <span>UPI</span>
                      </Label>
                      <Badge variant="secondary">Instant</Badge>
                    </div>

                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                      <RadioGroupItem value="netbanking" id="netbanking" />
                      <Label htmlFor="netbanking" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Building2 className="h-4 w-4" />
                        <span>Net Banking</span>
                      </Label>
                    </div>
                  </RadioGroup>

                  <Button onClick={() => setStep("details")} className="w-full" size="lg">
                    Continue to Payment
                  </Button>
                </>
              )}

              {step === "details" && (
                <>
                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input id="expiry" placeholder="MM/YY" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvv">CVV</Label>
                          <Input id="cvv" placeholder="123" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cardName">Cardholder Name</Label>
                        <Input id="cardName" placeholder="John Doe" />
                      </div>
                    </div>
                  )}

                  {paymentMethod === "upi" && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="upiId">UPI ID</Label>
                        <Input id="upiId" placeholder="yourname@paytm" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Or scan QR code with any UPI app</p>
                        <div className="w-32 h-32 bg-muted rounded-lg mx-auto mt-2 flex items-center justify-center">
                          <span className="text-xs text-muted-foreground">QR Code</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "netbanking" && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Select Your Bank</Label>
                        <select className="w-full p-2 border rounded-md">
                          <option>State Bank of India</option>
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>Axis Bank</option>
                          <option>Punjab National Bank</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock className="h-3 w-3" />
                    <span>Your payment information is encrypted and secure</span>
                  </div>

                  <Button onClick={handlePayment} className="w-full" size="lg" disabled={isProcessing}>
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <>Pay ₹{amount + Math.round(amount * 0.18)}</>
                    )}
                  </Button>
                </>
              )}

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Image src="/razorpay-logo.png" alt="Razorpay" width={60} height={20} className="opacity-60" />
                  <span>Powered by Razorpay</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
