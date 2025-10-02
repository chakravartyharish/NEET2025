"use client"

import { Suspense, lazy } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import type { DetailedQuestion } from "@/lib/types"

const InteractiveSolutionTabs = lazy(() =>
  import("./interactive-solution-tabs").then((module) => ({
    default: module.InteractiveSolutionTabs,
  })),
)

interface LazySolutionTabsProps {
  question: DetailedQuestion
  selectedOption?: string
  year?: string
  subject?: string
  questionId?: number
}

function SolutionTabsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-16 w-full bg-slate-700" />
      <div className="flex space-x-2">
        <Skeleton className="h-8 w-20 bg-slate-700" />
        <Skeleton className="h-8 w-20 bg-slate-700" />
        <Skeleton className="h-8 w-20 bg-slate-700" />
        <Skeleton className="h-8 w-20 bg-slate-700" />
      </div>
      <Skeleton className="h-32 w-full bg-slate-700" />
    </div>
  )
}

export function LazySolutionTabs(props: LazySolutionTabsProps) {
  return (
    <Suspense fallback={<SolutionTabsSkeleton />}>
      <InteractiveSolutionTabs {...props} />
    </Suspense>
  )
}
