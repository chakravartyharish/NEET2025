"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { QuestionPalette } from "./question-palette"
import { motion } from "framer-motion"

interface SolutionNavigatorProps {
  year: string
  subject: string
  prevQuestionId: number | null
  nextQuestionId: number | null
  currentQuestion: number
  totalQuestions: number
  questionIds: number[]
}

export function SolutionNavigator({
  year,
  subject,
  prevQuestionId,
  nextQuestionId,
  currentQuestion,
  totalQuestions,
  questionIds,
}: SolutionNavigatorProps) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-lg"
    >
      <div className="container mx-auto px-4 py-3 max-w-7xl">
        <div className="flex items-center justify-between gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            disabled={!prevQuestionId}
            className="h-10 px-4 disabled:opacity-50 bg-transparent"
          >
            {prevQuestionId ? (
              <Link href={`/review/${year}/${subject}/${prevQuestionId}`}>
                <ChevronLeft className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Previous</span>
              </Link>
            ) : (
              <span>
                <ChevronLeft className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Previous</span>
              </span>
            )}
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="h-10 px-4 font-semibold bg-transparent">
                <LayoutGrid className="h-4 w-4 mr-2" />
                {currentQuestion} / {totalQuestions}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Question Palette</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <QuestionPalette
                  year={year}
                  subject={subject}
                  currentQuestion={currentQuestion}
                  questionIds={questionIds}
                />
              </div>
            </SheetContent>
          </Sheet>

          <Button
            asChild
            size="sm"
            disabled={!nextQuestionId}
            className="h-10 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white disabled:opacity-50"
          >
            {nextQuestionId ? (
              <Link href={`/review/${year}/${subject}/${nextQuestionId}`}>
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            ) : (
              <span>
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4 ml-1" />
              </span>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
