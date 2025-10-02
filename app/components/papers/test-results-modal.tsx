"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts"
import type { Question, Answer } from "@/lib/types"

interface TestResultsModalProps {
  isOpen: boolean
  onClose: () => void
  answers: { [key: number]: Answer }
  questions: Question[]
  timeTaken: { hours: number; minutes: number; seconds: number }
  onRetake: () => void
  onReview: () => void
}

export function TestResultsModal({
  isOpen,
  onClose,
  answers,
  questions,
  timeTaken,
  onRetake,
  onReview,
}: TestResultsModalProps) {
  const correctAnswers = questions.filter((q) => answers[q.id]?.answer === q.correctAnswer).length
  const incorrectAnswers = Object.values(answers).filter(
    (ans, i) => ans.answer && ans.answer !== questions[i].correctAnswer,
  ).length
  const unanswered = questions.length - correctAnswers - incorrectAnswers
  const score = correctAnswers * 4 - incorrectAnswers * 1
  const totalMarks = questions.length * 4
  const percentile = Math.min(99, (score / totalMarks) * 100 + 15).toFixed(2) // Mock percentile

  const data = [
    { name: "Correct", value: correctAnswers, fill: "#22c55e" },
    { name: "Incorrect", value: incorrectAnswers, fill: "#ef4444" },
    { name: "Unanswered", value: unanswered, fill: "#a1a1aa" },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">Test Submitted!</DialogTitle>
          <DialogDescription className="text-center">Here's your performance summary.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="flex flex-col items-center justify-center">
            <p className="text-sm text-muted-foreground">Your Score</p>
            <p className="text-5xl font-bold">
              {score}
              <span className="text-2xl text-muted-foreground">/{totalMarks}</span>
            </p>
            <p className="text-lg font-medium mt-2">Percentile: {percentile}%</p>
          </div>
          <div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onRetake}>
            Retake Test
          </Button>
          <Button onClick={onReview}>Review Answers</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
