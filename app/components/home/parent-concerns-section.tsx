"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp, Users, Eye, Headphones, Trophy, Shield, Clock } from "lucide-react"

export function ParentConcernsSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      question: "क्या ये सच में offline coaching replace कर सकता है?",
      answer:
        "हाँ! हमारे 15,000 qualified students इसका proof हैं। AI-powered personal attention मिलता है जो classroom में नहीं मिल सकता। हर student का individual analysis होता है और personalized study plan बनता है।",
      icon: Trophy,
      color: "text-green-600",
    },
    {
      question: "Screen time ज्यादा तो नहीं होगी?",
      answer:
        "Structured 6-hour study plan + offline materials भी available हैं। Smart breaks और eye-care reminders included हैं। Physical books भी provide करते हैं home delivery के साथ।",
      icon: Eye,
      color: "text-blue-600",
    },
    {
      question: "Technical support मिलेगा?",
      answer:
        "24/7 technical support + free installation help + parent dashboard to track progress। Dedicated helpline और WhatsApp support भी available है।",
      icon: Headphones,
      color: "text-purple-600",
    },
    {
      question: "Competition level कैसा है?",
      answer:
        "2.5 लाख+ serious students के साथ compete करके real exam feeling मिलती है। State-wise और All India rankings भी मिलती हैं।",
      icon: Users,
      color: "text-orange-600",
    },
    {
      question: "Money-back guarantee है क्या?",
      answer: "30-day 100% money-back guarantee। No questions asked। अगर satisfied नहीं हैं तो full refund मिलेगा।",
      icon: Shield,
      color: "text-red-600",
    },
    {
      question: "Study schedule flexible है?",
      answer:
        "Completely flexible! Class 11, 12, और droppers के लिए अलग-अलग plans हैं। आप अपने according time set कर सकते हैं।",
      icon: Clock,
      color: "text-cyan-600",
    },
  ]

  const parentFeatures = [
    {
      title: "Parent Dashboard",
      description: "Real-time progress tracking via WhatsApp",
      icon: "📱",
    },
    {
      title: "Weekly Reports",
      description: "Detailed performance analysis sent to parents",
      icon: "📊",
    },
    {
      title: "Study Time Monitoring",
      description: "Track daily study hours and consistency",
      icon: "⏰",
    },
    {
      title: "Expert Counseling",
      description: "Free parent-teacher consultation calls",
      icon: "👨‍🏫",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-orange-600 to-red-600 text-white border-0">
            <Users className="mr-2 h-4 w-4" />
            Parent Concerns Addressed
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Parents की हर{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              चिंता का जवाब
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every Parent's Common Concerns About Online NEET Preparation - Answered
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* FAQ Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const Icon = faq.icon
                return (
                  <Collapsible
                    key={index}
                    open={openFAQ === index}
                    onOpenChange={() => setOpenFAQ(openFAQ === index ? null : index)}
                  >
                    <CollapsibleTrigger asChild>
                      <Card className="cursor-pointer transition-all duration-300 hover:shadow-lg bg-white dark:bg-gray-800">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <Icon className={`h-6 w-6 ${faq.color}`} />
                              <span className="font-semibold text-lg">{faq.question}</span>
                            </div>
                            {openFAQ === index ? (
                              <ChevronUp className="h-5 w-5 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-muted-foreground" />
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <Card className="mt-2 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700">
                        <CardContent className="p-6">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </CardContent>
                      </Card>
                    </CollapsibleContent>
                  </Collapsible>
                )
              })}
            </div>
          </div>

          {/* Parent Features */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Special Features for Parents</h3>
            <div className="space-y-6">
              {parentFeatures.map((feature, index) => (
                <Card key={index} className="bg-white dark:bg-gray-800 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{feature.icon}</div>
                      <div>
                        <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Trust Indicators */}
            <Card className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border-green-200 dark:border-green-800">
              <CardContent className="p-6">
                <h4 className="font-semibold text-lg mb-4 text-center">Why Parents Trust Us</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span className="text-sm">ISO 27001 Certified Platform - Your Data is Safe</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Trophy className="h-5 w-5 text-blue-500" />
                    <span className="text-sm">Featured in Times of India, Hindustan Times</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-purple-500" />
                    <span className="text-sm">Registered with Ministry of Education</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-orange-500" />
                    <span className="text-sm">24/7 Customer Support & Technical Help</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-16 text-center">
          <Card className="bg-white dark:bg-gray-800 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h4 className="text-2xl font-bold mb-6">Still Have Questions?</h4>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="text-lg font-semibold text-blue-600 mb-2">📞 Helpline</div>
                  <div className="text-muted-foreground">1800-XXX-NEET (Toll Free)</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-green-600 mb-2">💬 WhatsApp</div>
                  <div className="text-muted-foreground">+91-XXXX-NEET-25</div>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white">
                Schedule FREE Parent Consultation Call
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
