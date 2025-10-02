"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Target, Crown, Atom, FlaskConical, Leaf } from "lucide-react"
import type { DetailedQuestion } from "@/lib/types"

interface QuestionHeaderProps {
  question: DetailedQuestion
}

const subjectConfig = {
  physics: {
    icon: <Atom className="h-5 w-5" />,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    textColor: "text-blue-700 dark:text-blue-300",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  chemistry: {
    icon: <FlaskConical className="h-5 w-5" />,
    color: "from-red-500 to-pink-500",
    bgColor: "bg-red-50 dark:bg-red-950/20",
    textColor: "text-red-700 dark:text-red-300",
    borderColor: "border-red-200 dark:border-red-800",
  },
  biology: {
    icon: <Leaf className="h-5 w-5" />,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50 dark:bg-green-950/20",
    textColor: "text-green-700 dark:text-green-300",
    borderColor: "border-green-200 dark:border-green-800",
  },
}

export function QuestionHeader({ question }: QuestionHeaderProps) {
  const subjectKey = question.subject.toLowerCase() as keyof typeof subjectConfig
  const config = subjectConfig[subjectKey] || subjectConfig.physics

  return (
    <Card className={`${config.bgColor} ${config.borderColor} border-2`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-r ${config.color} text-white`}>{config.icon}</div>
            <div>
              <h1 className={`text-2xl font-bold ${config.textColor}`}>
                {question.subject} Question {question.questionNumber}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">{question.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {question.duration}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              {question.topic}
            </Badge>
            {question.isPremium && (
              <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-black">
                <Crown className="h-3 w-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Badge
            variant={
              question.difficulty === "Easy"
                ? "default"
                : question.difficulty === "Medium"
                  ? "secondary"
                  : "destructive"
            }
          >
            {question.difficulty}
          </Badge>
          <Badge variant="outline">{question.subject}</Badge>
          <Badge variant="outline">{question.topic}</Badge>
        </div>
      </CardContent>
    </Card>
  )
}
