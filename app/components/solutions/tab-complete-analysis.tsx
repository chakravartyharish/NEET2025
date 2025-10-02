"use client"

import { CardDescription } from "@/components/ui/card"

import { useState } from "react"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Crown, Sparkles } from "lucide-react"
import { useApp } from "@/context/app-context"

interface VideoSectionProps {
  videoUrl?: string
  videoThumbnail?: string
  title: string
  description: string
}

function VideoSection({ videoUrl, videoThumbnail, title, description }: VideoSectionProps) {
  return (
    <div className="space-y-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
        {videoUrl ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Crown className="h-12 w-12 text-yellow-500" />
            <p className="ml-3 text-lg font-semibold text-foreground">Premium video content</p>
          </div>
        ) : (
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: videoThumbnail ? `url(${videoThumbnail})` : undefined }}
          >
            <div className="flex h-full w-full items-center justify-center bg-black/60">
              <div className="text-center">
                <Crown className="mx-auto h-12 w-12 text-yellow-400" />
                <p className="mt-3 text-lg font-semibold text-white">Premium video content</p>
                <p className="mt-2 text-sm text-gray-300">Unlock premium to access video solutions</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

interface DetailedExplanationProps {
  sections: {
    title: string
    content: React.ReactNode
  }[]
}

function DetailedExplanation({ sections }: DetailedExplanationProps) {
  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <div key={index}>
          <h3 className="mb-3 text-lg font-semibold text-foreground">{section.title}</h3>
          <div className="text-muted-foreground">{section.content}</div>
        </div>
      ))}
    </div>
  )
}

interface MistakeAnalysisProps {
  commonMistakes: {
    mistake: string
    explanation: string
  }[]
}

function MistakeAnalysis({ commonMistakes }: MistakeAnalysisProps) {
  return (
    <div className="space-y-5">
      {commonMistakes.map((item, index) => (
        <Card key={index} className="border-red-500/30 bg-red-50 dark:border-red-500/20 dark:bg-red-950/10">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-red-500 dark:text-red-400" />
              <CardTitle className="text-base font-medium text-red-700 dark:text-red-300">{item.mistake}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{item.explanation}</CardContent>
        </Card>
      ))}
    </div>
  )
}

interface PracticeQuestionsProps {
  questions: {
    question: string
    options: string[]
    correctOption: number
    explanation: string
  }[]
}

function PracticeQuestions({ questions }: PracticeQuestionsProps) {
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(questions.map(() => null))
  const [showExplanations, setShowExplanations] = useState<boolean[]>(questions.map(() => false))

  const handleOptionSelect = (questionIndex: number, optionIndex: number) => {
    const newSelectedOptions = [...selectedOptions]
    newSelectedOptions[questionIndex] = optionIndex
    setSelectedOptions(newSelectedOptions)

    const newShowExplanations = [...showExplanations]
    newShowExplanations[questionIndex] = true
    setShowExplanations(newShowExplanations)
  }

  return (
    <div className="space-y-8">
      {questions.map((question, qIndex) => (
        <Card key={qIndex}>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Question {qIndex + 1}</CardTitle>
            <CardDescription className="text-base text-muted-foreground">{question.question}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {question.options.map((option, oIndex) => (
                <button
                  key={oIndex}
                  className={`w-full rounded-lg border p-3 text-left transition-colors ${
                    selectedOptions[qIndex] === oIndex
                      ? selectedOptions[qIndex] === question.correctOption
                        ? "border-green-500/50 bg-green-50 text-green-800 dark:bg-green-950/30 dark:text-green-300"
                        : "border-red-500/50 bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-300"
                      : "border-border bg-transparent text-foreground hover:border-primary/50 hover:bg-muted"
                  }`}
                  onClick={() => handleOptionSelect(qIndex, oIndex)}
                  disabled={selectedOptions[qIndex] !== null}
                >
                  {option}
                </button>
              ))}
            </div>
            {showExplanations[qIndex] && (
              <div
                className={`rounded-lg border p-3 ${
                  selectedOptions[qIndex] === question.correctOption
                    ? "border-green-500/30 bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400"
                    : "border-yellow-500/30 bg-yellow-50 text-yellow-700 dark:border-amber-500/30 dark:bg-amber-950/20 dark:text-amber-400"
                }`}
              >
                <p className="text-sm">{question.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

interface TabCompleteAnalysisProps {
  question: any
}

export function TabCompleteAnalysis({ question }: TabCompleteAnalysisProps) {
  const { user, setUpgradeModalOpen } = useApp()

  const handleUpgradeClick = () => {
    console.log("Complete analysis upgrade clicked!")
    setUpgradeModalOpen(true)
  }

  if (user?.isPremium) {
    // Show premium content for premium users
    return (
      <div className="space-y-6">
        <Card className="border-green-500/30 bg-green-500/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-400">
              <Crown className="h-5 w-5" />
              Premium Analysis Unlocked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-300">
              You now have access to complete analysis with AI insights, video explanations, and advanced practice
              recommendations.
            </p>
          </CardContent>
        </Card>

        {/* Add actual premium content here */}
        {question.premiumContent && (
          <div className="space-y-4">
            {/* Video explanations, detailed analysis, etc. */}
            <Card>
              <CardHeader>
                <CardTitle>Complete Solution Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Premium analysis content would be displayed here...</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    )
  }

  // Show upgrade prompt for non-premium users
  return (
    <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-amber-400">
          <Crown className="h-5 w-5" />
          Premium AI Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center py-12">
        <div className="mx-auto mb-6">
          <Sparkles className="h-16 w-16 text-amber-400" />
        </div>
        <h3 className="text-2xl font-bold mb-4">Unlock Complete Analysis</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Get AI-powered insights, video explanations, common mistakes analysis, and personalized practice
          recommendations.
        </p>
        <Button
          className="bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold"
          onClick={handleUpgradeClick}
        >
          <Crown className="mr-2 h-4 w-4" />
          Upgrade to Premium
        </Button>
      </CardContent>
    </Card>
  )
}
