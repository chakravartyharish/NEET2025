import type React from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Zap, CheckCircle2 } from "lucide-react"
import { FormulaBox } from "./formula-box"

interface TipCardProps {
  title: string
  content: React.ReactNode
  variant?: "primary" | "secondary"
}

const TipCard = ({ title, content, variant = "primary" }: TipCardProps) => (
  <Card
    className={`border ${
      variant === "primary"
        ? "border-orange-500/30 bg-orange-50 dark:border-orange-400/20 dark:bg-orange-950/10"
        : "border-blue-500/30 bg-blue-50 dark:border-blue-400/20 dark:bg-blue-950/10"
    }`}
  >
    <CardHeader className="pb-2">
      <div className="flex items-center gap-2">
        {variant === "primary" ? (
          <Zap className="h-5 w-5 text-orange-500 dark:text-orange-400" />
        ) : (
          <Lightbulb className="h-5 w-5 text-blue-500 dark:text-blue-400" />
        )}
        <CardTitle className="text-base font-medium text-foreground">{title}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="text-sm text-muted-foreground">{content}</CardContent>
  </Card>
)

export interface TabQuickMethodProps {
  keyInsight: string
  formula: string
  timeComplexity: string
  tips: {
    title: string
    content: React.ReactNode
    variant?: "primary" | "secondary"
  }[]
  correctAnswer: {
    option: string
    explanation: string
  }
}

export function TabQuickMethod({ keyInsight, formula, timeComplexity, tips, correctAnswer }: TabQuickMethodProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <Card>
        <CardHeader>
          <CardTitle>Quick Insight</CardTitle>
          <CardDescription>The fastest way to approach this problem</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-orange-500/30 bg-orange-50 p-4 dark:border-orange-500/20 dark:bg-orange-950/10">
            <p className="text-lg font-medium text-orange-700 dark:text-orange-300">Key Insight</p>
            <p className="mt-2 text-foreground/90">{keyInsight}</p>
          </div>

          <div className="rounded-lg border border-blue-500/30 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-950/10">
            <p className="text-lg font-medium text-blue-700 dark:text-blue-300">Quick Formula</p>
            <FormulaBox formula={formula} />
          </div>

          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="border-green-500/30 bg-green-50 text-green-700 dark:bg-green-950/10 dark:text-green-400"
            >
              <Zap className="mr-1 h-3.5 w-3.5" />
              {timeComplexity}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exam Tips</CardTitle>
          <CardDescription>How to quickly solve similar problems</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {tips.map((tip, i) => (
            <TipCard key={i} title={tip.title} content={tip.content} variant={tip.variant} />
          ))}
        </CardContent>
      </Card>

      <Card className="border-green-500/30 bg-green-50 dark:bg-green-950/10">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
            <CardTitle className="text-base font-medium text-green-700 dark:text-green-300">
              Correct Answer: {correctAnswer.option}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-foreground/90">{correctAnswer.explanation}</CardContent>
      </Card>
    </div>
  )
}
