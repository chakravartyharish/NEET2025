import type React from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function StepCard({
  step,
  title,
  children,
  style,
}: {
  step: number
  title: string
  children: React.ReactNode
  style?: React.CSSProperties
}) {
  return (
    <Card className="overflow-hidden border transition-all hover:shadow-md animate-slideInUp bg-card" style={style}>
      <CardHeader className="flex flex-row items-center gap-4 bg-muted/30 p-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 font-bold text-white">
          {step}
        </div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </CardHeader>
      <CardContent className="p-6">{children}</CardContent>
    </Card>
  )
}
