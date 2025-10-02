"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CheckCircle2,
  Clock,
  Target,
  Eye,
  Heart,
  Atom,
  FlaskConical,
  Leaf,
  BookOpen,
  Zap,
  Brain,
  Lightbulb,
  Crown,
  TrendingUp,
  Sparkles,
} from "lucide-react"
import type { Question } from "@/lib/types"
import { cn } from "@/lib/utils"

interface SolutionDisplayProps {
  question: Question
  year: string
  subject: string
  questionId: number
  totalQuestions: number
}

const subjectConfig: Record<
  string,
  {
    icon: React.ReactNode
    gradient: string
    accent: string
    light: string
    dark: string
  }
> = {
  physics: {
    icon: <Atom className="h-5 w-5" />,
    gradient: "from-blue-500 to-cyan-500",
    accent: "text-blue-600 dark:text-blue-400",
    light: "bg-blue-50 dark:bg-blue-950/30",
    dark: "bg-blue-100 dark:bg-blue-900/30",
  },
  chemistry: {
    icon: <FlaskConical className="h-5 w-5" />,
    gradient: "from-red-500 to-pink-500",
    accent: "text-red-600 dark:text-red-400",
    light: "bg-red-50 dark:bg-red-950/30",
    dark: "bg-red-100 dark:bg-red-900/30",
  },
  biology: {
    icon: <Leaf className="h-5 w-5" />,
    gradient: "from-green-500 to-emerald-500",
    accent: "text-green-600 dark:text-green-400",
    light: "bg-green-50 dark:bg-green-950/30",
    dark: "bg-green-100 dark:bg-green-900/30",
  },
}

export function SolutionDisplay({ question, year, subject, questionId, totalQuestions }: SolutionDisplayProps) {
  const [activeTab, setActiveTab] = useState("visual-analysis")
  const config = subjectConfig[subject.toLowerCase()] || subjectConfig.physics

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl space-y-6">
      {/* Question Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-2 shadow-lg overflow-hidden">
          <CardHeader className={`${config.light} border-b-2`}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge className={`bg-gradient-to-r ${config.gradient} text-white border-0 px-4 py-2 text-sm`}>
                {config.icon}
                <span className="ml-2 capitalize font-bold">
                  {subject} • Question {questionId}
                </span>
              </Badge>
              <Badge variant="secondary" className="px-3 py-1.5">
                {question.difficulty}
              </Badge>
              {question.isPremium && (
                <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 px-3 py-1.5">
                  <Crown className="h-3.5 w-3.5 mr-1" />
                  Premium
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur">
                <Eye className="h-3.5 w-3.5 text-blue-600" />
                <span className="font-semibold">4.2k views</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur">
                <Heart className="h-3.5 w-3.5 text-red-600" />
                <span className="font-semibold">96% liked</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur">
                <Clock className="h-3.5 w-3.5 text-green-600" />
                <span className="font-semibold">2 min</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur">
                <Target className="h-3.5 w-3.5 text-yellow-600" />
                <span className="font-semibold">4 marks</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6 space-y-4">
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <p className="text-base leading-relaxed font-medium">{question.questionText}</p>
            </div>

            <div className="space-y-2.5">
              {question.options.map((option, index) => {
                const isCorrect = index === question.correctAnswer
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.01 }}
                    className={cn(
                      "relative flex items-start gap-3 p-4 rounded-xl border-2 transition-all",
                      isCorrect
                        ? "border-green-500 bg-green-50 dark:bg-green-950/30 shadow-sm"
                        : "border-border bg-muted/30 hover:bg-muted/50",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg font-bold text-sm",
                        isCorrect
                          ? "bg-green-500 text-white"
                          : "bg-muted-foreground/10 text-muted-foreground dark:bg-muted-foreground/20",
                      )}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <p className="flex-1 text-sm leading-relaxed pt-1">{option}</p>
                    {isCorrect && (
                      <div className="flex-shrink-0">
                        <div className="rounded-full bg-green-500 p-1">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Solution Tabs */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="border-2 shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className={`${config.light} border-b-2 p-4`}>
              <TabsList className="w-full grid grid-cols-5 gap-2 bg-transparent h-auto p-0">
                {[
                  { value: "visual-analysis", label: "Visual", icon: Target },
                  { value: "step-by-step", label: "Steps", icon: BookOpen },
                  { value: "quick-method", label: "Quick", icon: Zap },
                  { value: "concepts", label: "Concepts", icon: Brain },
                  { value: "premium", label: "Premium", icon: Crown },
                ].map((tab) => {
                  const Icon = tab.icon
                  return (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className={cn(
                        "flex flex-col items-center gap-1.5 py-3 px-2 rounded-lg transition-all data-[state=active]:shadow-sm",
                        activeTab === tab.value
                          ? tab.value === "premium"
                            ? "bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-2 border-amber-500/50"
                            : `${config.dark} border-2 border-current ${config.accent}`
                          : "bg-background/50 hover:bg-background",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-xs font-semibold">{tab.label}</span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </div>

            <CardContent className="p-6">
              <TabsContent value="visual-analysis" className="mt-0 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl ${config.dark}`}>
                    <Target className={`h-5 w-5 ${config.accent}`} />
                  </div>
                  <h2 className="text-xl font-bold">Visual Analysis</h2>
                </div>

                <div className={`p-5 rounded-xl ${config.light} border-2`}>
                  <p className="text-sm leading-relaxed">
                    This question tests your understanding of circular motion and centripetal acceleration. When a
                    particle moves in a circular path with constant speed, the velocity is constantly changing
                    direction. The key insight here is understanding the difference between speed (scalar) and velocity
                    (vector).
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border-2 border-amber-200 dark:border-amber-900">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      <h3 className="font-semibold text-sm">Key Insight</h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Constant speed ≠ Constant velocity. Velocity is a vector with both magnitude and direction.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/20 border-2 border-blue-200 dark:border-blue-900">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <h3 className="font-semibold text-sm">Direction</h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The acceleration always points toward the center of the circular path.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="step-by-step" className="mt-0 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl ${config.dark}`}>
                    <BookOpen className={`h-5 w-5 ${config.accent}`} />
                  </div>
                  <h2 className="text-xl font-bold">Step-by-Step Solution</h2>
                </div>

                <div className="space-y-3">
                  {question.solution.stepByStep.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-3 p-4 rounded-xl bg-muted/50 border hover:bg-muted transition-all"
                    >
                      <div
                        className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-xs font-bold bg-gradient-to-br ${config.gradient} text-white`}
                      >
                        {index + 1}
                      </div>
                      <p className="flex-1 text-sm leading-relaxed">{step}</p>
                    </motion.div>
                  ))}
                </div>

                <div className={`p-5 rounded-xl ${config.light} border-2 mt-4`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className={`h-4 w-4 ${config.accent}`} />
                    <h3 className="font-bold text-sm">Detailed Explanation</h3>
                  </div>
                  <p className="text-sm leading-relaxed">{question.solution.explanation}</p>
                </div>
              </TabsContent>

              <TabsContent value="quick-method" className="mt-0 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl ${config.dark}`}>
                    <Zap className={`h-5 w-5 ${config.accent}`} />
                  </div>
                  <h2 className="text-xl font-bold">Quick Method</h2>
                </div>

                <div className={`p-5 rounded-xl bg-gradient-to-br ${config.gradient} text-white`}>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="h-5 w-5" />
                    <h3 className="font-bold">Speed Trick</h3>
                  </div>
                  <p className="text-sm leading-relaxed mb-3">
                    For circular motion at constant speed: The acceleration is always centripetal (toward center) and
                    has zero tangential component.
                  </p>
                  <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                    <p className="text-sm font-semibold">Quick Check: Constant speed → Centripetal acceleration only</p>
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/20 border-2 border-green-200 dark:border-green-900">
                    <h4 className="font-semibold text-xs text-green-700 dark:text-green-400 mb-1">✓ Remember</h4>
                    <p className="text-xs text-muted-foreground">Constant speed = Zero tangential acceleration</p>
                  </div>
                  <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border-2 border-red-200 dark:border-red-900">
                    <h4 className="font-semibold text-xs text-red-700 dark:text-red-400 mb-1">✗ Common Mistake</h4>
                    <p className="text-xs text-muted-foreground">
                      Don't confuse constant speed with zero acceleration!
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="concepts" className="mt-0 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl ${config.dark}`}>
                    <Brain className={`h-5 w-5 ${config.accent}`} />
                  </div>
                  <h2 className="text-xl font-bold">Key Concepts</h2>
                </div>

                <div className="space-y-2.5">
                  {question.solution.keyPoints.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-950/20 border-2 border-green-200 dark:border-green-900"
                    >
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{point}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-3 mt-4">
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Related Concepts
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {question.solution.relatedConcepts.map((concept, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1 text-xs">
                        {concept}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="premium" className="mt-0">
                <div className="text-center py-12">
                  <div className="inline-block p-5 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 mb-4">
                    <Crown className="h-12 w-12 text-amber-500" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">Unlock Premium Analysis</h2>
                  <p className="text-muted-foreground text-sm mb-6 max-w-xl mx-auto">
                    Get access to video explanations, advanced techniques, and personalized recommendations.
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-6">
                    <div className="p-4 rounded-xl bg-muted border">
                      <div className="text-3xl mb-2">🎥</div>
                      <h3 className="font-bold text-sm mb-1">Video Solutions</h3>
                      <p className="text-xs text-muted-foreground">HD video explanations</p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted border">
                      <div className="text-3xl mb-2">🧠</div>
                      <h3 className="font-bold text-sm mb-1">Expert Tips</h3>
                      <p className="text-xs text-muted-foreground">From top educators</p>
                    </div>
                    <div className="p-4 rounded-xl bg-muted border">
                      <div className="text-3xl mb-2">📊</div>
                      <h3 className="font-bold text-sm mb-1">AI Analysis</h3>
                      <p className="text-xs text-muted-foreground">Personalized insights</p>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold"
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to Premium
                  </Button>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </motion.div>
    </div>
  )
}
