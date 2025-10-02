"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, CheckCircle, XCircle } from "lucide-react"

interface QuestionPaperProps {
  questions: any[]
  isPremium: boolean
  onUpgrade: () => void
}

export function QuestionPaper({ questions, isPremium, onUpgrade }: QuestionPaperProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswerSelect = (questionId: number, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }))
  }

  const handleSubmit = () => {
    setShowResults(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const calculateScore = () => {
    return questions.reduce((score, q) => {
      if (selectedAnswers[q.id] === q.answer) {
        return score + 4
      }
      if (selectedAnswers[q.id] && selectedAnswers[q.id] !== q.answer) {
        return score - 1
      }
      return score
    }, 0)
  }

  const score = calculateScore()
  const totalMarks = questions.length * 4

  return (
    <div>
      {showResults && (
        <Card className="mb-8 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-blue-800 dark:text-blue-200">Test Results</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-4xl font-bold text-gray-900 dark:text-white">
              {score} / {totalMarks}
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">You have completed the test.</p>
            <Button onClick={() => setShowResults(false)} className="mt-4">
              Review Answers
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        {questions.map((q, index) => (
          <Card key={q.id} className="overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg">Question {index + 1}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-gray-800 dark:text-gray-200">{q.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {q.options.map((option: string) => {
                  const isSelected = selectedAnswers[q.id] === option
                  let buttonVariant: "outline" | "secondary" | "default" = "outline"
                  let icon = null

                  if (showResults) {
                    if (option === q.answer) {
                      buttonVariant = "secondary"
                      icon = <CheckCircle className="w-5 h-5 text-green-500" />
                    } else if (isSelected && option !== q.answer) {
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
                      className="justify-start h-auto py-3"
                      onClick={() => !showResults && handleAnswerSelect(q.id, option)}
                    >
                      <div className="flex items-center w-full">
                        <span className="flex-1 text-left whitespace-normal">{option}</span>
                        {icon}
                      </div>
                    </Button>
                  )
                })}
              </div>

              {showResults && (
                <div className="mt-4">
                  {isPremium ? (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <h4 className="font-bold text-green-800 dark:text-green-200">Solution:</h4>
                      <p className="text-gray-700 dark:text-gray-300 mt-2">{q.solution}</p>
                    </div>
                  ) : (
                    <div className="relative p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <div className="blur-sm select-none">
                        <h4 className="font-bold">Solution:</h4>
                        <p className="text-transparent">{q.solution}</p>
                      </div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100/80 dark:bg-gray-800/80 rounded-lg">
                        <Lock className="w-8 h-8 text-gray-500 dark:text-gray-400" />
                        <p className="mt-2 font-semibold text-gray-700 dark:text-gray-200">Unlock Full Solution</p>
                        <Button size="sm" className="mt-3" onClick={onUpgrade}>
                          Upgrade to Premium
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {!showResults && (
          <div className="flex justify-center py-8">
            <Button size="lg" onClick={handleSubmit}>
              Submit Test
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
