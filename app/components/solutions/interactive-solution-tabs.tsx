"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, BookOpen, Zap, Crown, Brain } from "lucide-react"
import { useApp } from "@/context/app-context"
import type { DetailedQuestion } from "@/lib/types"

interface InteractiveSolutionTabsProps {
  question: DetailedQuestion
  selectedOption?: string
  year?: string
  subject?: string
  questionId?: number
}

export function InteractiveSolutionTabs({ question, selectedOption }: InteractiveSolutionTabsProps) {
  const { user, setUpgradeModalOpen } = useApp()
  const [activeTab, setActiveTab] = useState("step-by-step")

  const selectedOptionData = selectedOption ? question.options[selectedOption.charCodeAt(0) - 65] : null
  const isCorrect = selectedOptionData?.isCorrect || false

  return (
    <div className="space-y-4">
      {/* Compact Result Header */}
      <div
        className={`p-4 rounded-lg border ${
          isCorrect ? "bg-green-500/10 border-green-500/20" : "bg-red-500/10 border-red-500/20"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isCorrect ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {isCorrect ? <CheckCircle className="h-5 w-5 text-white" /> : <XCircle className="h-5 w-5 text-white" />}
          </div>
          <div>
            <h3
              className={`font-semibold ${isCorrect ? "text-green-400" : "text-red-400"}`}
              style={{ fontSize: "16px" }}
            >
              {isCorrect ? "Correct Answer!" : "Incorrect Answer"}
            </h3>
            <p
              className={`${isCorrect ? "text-green-300/80" : "text-red-300/80"}`}
              style={{
                fontSize: "14px",
                color: isCorrect ? "#86EFAC" : "#FCA5A5",
              }}
            >
              {isCorrect
                ? "Great job! You got it right."
                : `The correct answer is ${String.fromCharCode(65 + question.options.findIndex((opt) => opt.isCorrect))}.`}
            </p>
          </div>
        </div>
      </div>

      {/* Compact Solution Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-10 bg-slate-700 border-slate-600">
          <TabsTrigger
            value="step-by-step"
            className="text-xs text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-600"
          >
            <BookOpen className="h-3 w-3 mr-1" />
            Steps
          </TabsTrigger>
          <TabsTrigger
            value="quick-method"
            className="text-xs text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-600"
          >
            <Zap className="h-3 w-3 mr-1" />
            Quick
          </TabsTrigger>
          <TabsTrigger
            value="concepts"
            className="text-xs text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-600"
          >
            <Brain className="h-3 w-3 mr-1" />
            Concepts
          </TabsTrigger>
          <TabsTrigger
            value="analysis"
            className="text-xs text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-600"
          >
            <Crown className="h-3 w-3 mr-1" />
            Analysis
          </TabsTrigger>
        </TabsList>

        <TabsContent value="step-by-step" className="mt-4">
          <Card className="bg-slate-700/50 border-slate-600">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg text-slate-200">
                <BookOpen className="h-4 w-4" />
                Step-by-Step Solution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {question.stepByStep?.map((step, index) => (
                <div key={index} className="p-3 bg-slate-600/30 rounded-lg border-l-4 border-blue-500">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1 text-slate-200">{step.title}</h4>
                      <p
                        className="text-gray-400"
                        style={{
                          fontSize: "14px",
                          color: "#9CA3AF",
                        }}
                      >
                        {step.content}
                      </p>
                      {step.formula && (
                        <div className="mt-2 p-2 bg-slate-600/50 rounded text-xs font-mono text-slate-300">
                          {step.formula}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )) || (
                <div className="text-center py-6">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-slate-500" />
                  <p
                    className="text-gray-400"
                    style={{
                      fontSize: "14px",
                      color: "#9CA3AF",
                    }}
                  >
                    Step-by-step solution coming soon...
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quick-method" className="mt-4">
          <Card className="bg-slate-700/50 border-slate-600">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg text-slate-200">
                <Zap className="h-4 w-4" />
                Quick Method
              </CardTitle>
            </CardHeader>
            <CardContent>
              {question.quickMethod ? (
                <div className="space-y-3">
                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="font-semibold text-sm mb-2 text-green-400">{question.quickMethod.trick.title}</h4>
                    <ul className="space-y-1">
                      {question.quickMethod.trick.steps.map((step, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="font-semibold text-green-500 text-sm">{index + 1}.</span>
                          <span
                            className="text-gray-400"
                            style={{
                              fontSize: "14px",
                              color: "#9CA3AF",
                            }}
                          >
                            {step}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <Zap className="h-8 w-8 mx-auto mb-2 text-slate-500" />
                  <p
                    className="text-gray-400"
                    style={{
                      fontSize: "14px",
                      color: "#9CA3AF",
                    }}
                  >
                    Quick method coming soon...
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="concepts" className="mt-4">
          <Card className="bg-slate-700/50 border-slate-600">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg text-slate-200">
                <Brain className="h-4 w-4" />
                Key Concepts
              </CardTitle>
            </CardHeader>
            <CardContent>
              {question.concepts?.map((concept, index) => (
                <div key={index} className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg mb-3">
                  <h4 className="font-semibold text-sm mb-2 text-purple-400">{concept.title}</h4>
                  <p
                    className="text-gray-400"
                    style={{
                      fontSize: "14px",
                      color: "#9CA3AF",
                    }}
                  >
                    {concept.content}
                  </p>
                </div>
              )) || (
                <div className="text-center py-6">
                  <Brain className="h-8 w-8 mx-auto mb-2 text-slate-500" />
                  <p
                    className="text-gray-400"
                    style={{
                      fontSize: "14px",
                      color: "#9CA3AF",
                    }}
                  >
                    Concept explanations coming soon...
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="mt-4">
          {user?.isPremium ? (
            <Card className="bg-slate-700/50 border-slate-600">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg text-slate-200">
                  <Crown className="h-4 w-4 text-amber-500" />
                  Premium Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <Crown className="h-8 w-8 mx-auto mb-2 text-slate-500" />
                  <p
                    className="text-gray-400"
                    style={{
                      fontSize: "14px",
                      color: "#9CA3AF",
                    }}
                  >
                    Premium analysis coming soon...
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-amber-500/20 bg-amber-500/10">
              <CardContent className="text-center py-8">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Crown className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-amber-400 mb-2">Unlock Premium Content</h3>
                <p
                  className="text-amber-300/80 mb-4"
                  style={{
                    fontSize: "16px",
                    color: "#9CA3AF",
                  }}
                >
                  Get access to detailed analysis, expert tips, and common mistakes.
                </p>
                <Button
                  onClick={() => setUpgradeModalOpen(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-white"
                >
                  <Crown className="mr-2 h-4 w-4" />
                  Upgrade to Premium
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
