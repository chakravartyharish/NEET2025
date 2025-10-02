"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Bookmark, CheckCircle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Question, Answer } from "@/lib/types"
import { useApp } from "@/context/app-context"
import { toast } from "sonner"

interface QuestionViewProps {
  question: Question
  onAnswer: (questionId: number, option: string) => void
  onBookmark: (questionId: number, isBookmarked: boolean) => void
  userAnswer?: Answer
  isReviewMode: boolean
  isPremium: boolean
  onNext: () => void
  onPrev: () => void
  isFirst: boolean
  isLast: boolean
}

export function QuestionView({
  question,
  onAnswer,
  onBookmark,
  userAnswer,
  isReviewMode,
  isPremium,
  onNext,
  onPrev,
  isFirst,
  isLast,
}: QuestionViewProps) {
  const { setUpgradeModalOpen } = useApp()
  const [showSolution, setShowSolution] = useState(false)

  const handleToggleSolution = () => {
    if (!isPremium) {
      setUpgradeModalOpen(true)
      return
    }
    setShowSolution(!showSolution)
  }

  const handleBookmarkClick = () => {
    const newBookmarkState = !userAnswer?.bookmarked
    onBookmark(question.id, newBookmarkState)
    toast.success(newBookmarkState ? "Question bookmarked!" : "Bookmark removed.")
  }

  return (
    <Card className="flex-1 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>
          Question {question.id}
          {isReviewMode && <span className="ml-2 text-sm font-normal text-muted-foreground">(Review Mode)</span>}
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={handleBookmarkClick}>
          <Bookmark
            className={cn(
              "h-5 w-5 transition-colors",
              userAnswer?.bookmarked ? "fill-primary text-primary" : "text-muted-foreground",
            )}
          />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-lg mb-6">{question.text}</p>
        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = userAnswer?.answer === option
            let buttonVariant: "outline" | "secondary" | "default" = "outline"
            let icon = null

            if (isReviewMode) {
              const isCorrectAnswer = option === question.correctAnswer
              if (isCorrectAnswer) {
                buttonVariant = "secondary"
                icon = <CheckCircle className="w-5 h-5 text-green-500" />
              } else if (isSelected && !isCorrectAnswer) {
                buttonVariant = "secondary"
                icon = <XCircle className="w-5 h-5 text-red-500" />
              }
            } else if (isSelected) {
              buttonVariant = "default"
            }

            return (
              <Button
                key={option}
                variant={buttonVariant}
                className="w-full justify-start h-auto py-3 text-left whitespace-normal"
                onClick={() => onAnswer(question.id, option)}
                disabled={isReviewMode}
              >
                <span className="flex-1">{option}</span>
                {icon}
              </Button>
            )
          })}
        </div>
        {isReviewMode && (
          <div className="mt-6">
            <Button variant="outline" onClick={handleToggleSolution}>
              {showSolution ? "Hide Solution" : "Show Solution"}
            </Button>
            {showSolution && (
              <div className="mt-4 p-4 bg-muted rounded-lg border">
                <h4 className="font-bold mb-2">Solution:</h4>
                <p>{question.solution}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter className="justify-between">
        <Button variant="outline" onClick={onPrev} disabled={isFirst}>
          <ChevronLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        <Button onClick={onNext} disabled={isLast}>
          Next <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
