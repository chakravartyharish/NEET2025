"use client"
import { BookOpen, Zap, BrainCircuit, Crown, Target } from "lucide-react"
import { SolutionTabsWrapper, type TabConfig } from "./solution-tabs-wrapper"

interface SolutionTabsProps {
  tabsConfig: TabConfig[]
  defaultTab?: string
}

export function SolutionTabs({ tabsConfig, defaultTab = "visual-analysis" }: SolutionTabsProps) {
  return <SolutionTabsWrapper tabsConfig={tabsConfig} defaultTab={defaultTab} />
}

// Default tabs configuration for easy setup
export const DEFAULT_TABS_CONFIG: (components: {
  visualAnalysis: React.ReactNode
  stepByStep: React.ReactNode
  quickMethod: React.ReactNode
  concepts: React.ReactNode
  completeAnalysis: React.ReactNode
}) => TabConfig[] = ({ visualAnalysis, stepByStep, quickMethod, concepts, completeAnalysis }) => [
  { value: "visual-analysis", label: "Visual Analysis", Icon: Target, component: visualAnalysis },
  { value: "step-by-step", label: "Step-by-Step", Icon: BookOpen, component: stepByStep },
  { value: "quick-method", label: "Quick Method", Icon: Zap, component: quickMethod },
  { value: "concepts", label: "Concepts", Icon: BrainCircuit, component: concepts },
  { value: "complete-analysis", label: "Premium", Icon: Crown, isPremium: true, component: completeAnalysis },
]
