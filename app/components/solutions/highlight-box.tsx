import type React from "react"
import { Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

export function HighlightBox({
  title,
  children,
  variant = "default",
}: {
  title: string
  children: React.ReactNode
  variant?: "default" | "success"
}) {
  const variantClasses = {
    default: {
      container: "border-purple-500/30 dark:border-purple-500/50 bg-purple-50 dark:bg-purple-950/20",
      title: "text-purple-700 dark:text-purple-300",
    },
    success: {
      container: "border-green-500/30 dark:border-green-500/50 bg-green-50 dark:bg-green-950/20",
      title: "text-green-700 dark:text-green-300",
    },
  }

  const styles = variantClasses[variant]

  return (
    <div className={cn("relative my-4 rounded-lg border p-4", styles.container)}>
      <h4 className={cn("mb-2 flex items-center font-bold", styles.title)}>
        <Lightbulb className="mr-2 h-5 w-5" /> {title}
      </h4>
      <div className="text-foreground/80">{children}</div>
    </div>
  )
}
