"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { CheckCircle2, XCircle } from "lucide-react"

interface ExplanationCardProps {
  title: string
  items: string[]
}

const ExplanationCard = ({ title, items }: ExplanationCardProps) => (
  <Card className="h-full bg-muted/30">
    <CardHeader>
      <CardTitle className="text-lg text-primary">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </ul>
    </CardContent>
  </Card>
)

interface OptionCardProps {
  option: string
  content: string
  isCorrect: boolean
}

const OptionCard = ({ option, content, isCorrect }: OptionCardProps) => (
  <Card
    className={`border-2 ${
      isCorrect
        ? "border-green-500/50 bg-green-50 dark:bg-green-950/30"
        : "border-red-500/50 bg-red-50 dark:bg-red-950/30"
    }`}
  >
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle
        className={`text-base font-medium ${
          isCorrect ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"
        }`}
      >
        {option}
      </CardTitle>
      {isCorrect ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}
    </CardHeader>
    <CardContent>
      <p className={`text-sm ${isCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
        {content}
      </p>
    </CardContent>
  </Card>
)

interface TabVisualAnalysisProps {
  observationItems: string[]
  recognitionItems: string[]
  options: {
    text: string
    explanation: string
    isCorrect: boolean
  }[]
  interactiveDemo?: {
    title: string
    description: string
    inputs: string[]
    computeOutput: (inputs: boolean[]) => boolean
  }
}

export function TabVisualAnalysis({
  observationItems,
  recognitionItems,
  options,
  interactiveDemo,
}: TabVisualAnalysisProps) {
  const [inputValues, setInputValues] = useState<boolean[]>(interactiveDemo?.inputs.map(() => false) || [])

  const output = useMemo(() => {
    if (!interactiveDemo) return false
    return interactiveDemo.computeOutput(inputValues)
  }, [inputValues, interactiveDemo])

  const handleInputChange = (index: number, value: boolean) => {
    const newInputs = [...inputValues]
    newInputs[index] = value
    setInputValues(newInputs)
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <Card>
        <CardHeader>
          <CardTitle>Pattern Recognition</CardTitle>
          <CardDescription>Observe the relationships between inputs and outputs.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <ExplanationCard title="Key Observation" items={observationItems} />
            <ExplanationCard title="Quick Recognition" items={recognitionItems} />
          </div>
        </CardContent>
      </Card>

      {interactiveDemo && (
        <Card>
          <CardHeader>
            <CardTitle>{interactiveDemo.title}</CardTitle>
            <CardDescription>{interactiveDemo.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center gap-6">
            <div className="flex items-center gap-8">
              {interactiveDemo.inputs.map((input, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Label htmlFor={`input-${index}`} className="text-lg font-medium">
                    {input}:
                  </Label>
                  <Switch
                    id={`input-${index}`}
                    checked={inputValues[index]}
                    onCheckedChange={(value) => handleInputChange(index, value)}
                  />
                  <span className="font-mono text-xl">{inputValues[index] ? "1" : "0"}</span>
                </div>
              ))}
            </div>
            <div
              className={`rounded-lg p-4 text-center font-mono text-3xl font-bold transition-colors duration-300 ${
                output
                  ? "bg-green-100 text-green-700 dark:bg-green-600/50 dark:text-green-200"
                  : "bg-red-100 text-red-700 dark:bg-red-600/50 dark:text-red-200"
              }`}
            >
              Output = {output ? "1" : "0"}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Option Analysis</CardTitle>
          <CardDescription>Let's break down why each option is correct or incorrect.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          {options.map((option, index) => (
            <OptionCard key={index} option={option.text} content={option.explanation} isCorrect={option.isCorrect} />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
