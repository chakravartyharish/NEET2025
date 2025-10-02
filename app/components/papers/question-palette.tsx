"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Timer } from "lucide-react"

interface QuestionPaletteProps {
  totalQuestions: number
  answers: any
  currentQuestion: number
  onQuestionSelect: (index: number) => void
}

export function QuestionPalette({ totalQuestions, answers, currentQuestion, onQuestionSelect }: QuestionPaletteProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Question Palette</span>
          <span className="flex items-center text-base font-mono text-muted-foreground">
            <Timer className="mr-2 h-5 w-5" /> 45:32
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow p-0">
        <ScrollArea className="h-[calc(100%-4rem)] p-6">
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: totalQuestions }).map((_, i) => {
              const status = answers[i + 1]?.status
              return (
                <Button
                  key={i}
                  variant={currentQuestion === i ? "default" : status === "answered" ? "secondary" : "outline"}
                  size="icon"
                  onClick={() => onQuestionSelect(i)}
                >
                  {i + 1}
                </Button>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
      <div className="p-6 border-t">
        <Button className="w-full" size="lg">
          Submit Test
        </Button>
      </div>
    </Card>
  )
}
