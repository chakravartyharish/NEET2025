import type React from "react"
import { HighlightBox } from "./highlight-box"
import { StepCard } from "./step-card"
import { FormulaBox } from "./formula-box"

interface StepProps {
  title: string
  content: React.ReactNode
  formula?: string
  insight?: string
}

interface TabStepByStepProps {
  steps: StepProps[]
  finalAnswer: {
    answer: string
    explanation: string
  }
}

export function TabStepByStep({ steps, finalAnswer }: TabStepByStepProps) {
  return (
    <div className="relative">
      <div className="step-timeline">
        {steps.map((step, index) => (
          <StepCard key={index} step={index + 1} title={step.title} style={{ animationDelay: `${index * 100}ms` }}>
            <div className="space-y-4 text-foreground/80">
              {step.content}
              {step.formula && <FormulaBox formula={step.formula} />}
              {step.insight && (
                <HighlightBox title="Key Insight" variant="default">
                  <p className="text-sm">{step.insight}</p>
                </HighlightBox>
              )}
            </div>
          </StepCard>
        ))}
        <div className="relative animate-fadeIn" style={{ animationDelay: `${steps.length * 100}ms` }}>
          <HighlightBox title="Final Answer" variant="success">
            <p className="text-center text-xl font-bold text-green-500">{finalAnswer.answer}</p>
            <p className="mt-2 text-center font-semibold text-foreground/90">{finalAnswer.explanation}</p>
          </HighlightBox>
        </div>
      </div>
    </div>
  )
}
