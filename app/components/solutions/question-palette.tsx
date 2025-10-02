"use client"

import Link from "next/link"
import { useApp } from "@/context/app-context"
import { cn } from "@/lib/utils"
import { Lock, CheckCircle2, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface QuestionPaletteProps {
  year: string
  subject: string
  currentQuestion: number
  questionIds: number[]
}

export function QuestionPalette({ year, subject, currentQuestion, questionIds }: QuestionPaletteProps) {
  const { user, canAccessQuestion, setUpgradeModalOpen } = useApp()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
        {questionIds.map((qId, index) => {
          const isCurrent = qId === currentQuestion
          const canAccess = canAccessQuestion(year, subject, qId)
          const isAnswered = false

          if (!canAccess) {
            return (
              <motion.div
                key={qId}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.01 }}
                onClick={() => setUpgradeModalOpen?.(true)}
                className="relative flex h-12 w-12 items-center justify-center rounded-lg border-2 border-muted bg-muted/50 font-bold text-muted-foreground transition-all cursor-pointer hover:bg-muted"
              >
                <Lock className="h-4 w-4" />
                <Crown className="absolute -top-1 -right-1 h-3 w-3 text-amber-500" />
              </motion.div>
            )
          }

          return (
            <motion.div
              key={qId}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.01 }}
            >
              <Button
                asChild
                variant={isCurrent ? "default" : "outline"}
                size="sm"
                className={cn(
                  "h-12 w-12 rounded-lg font-bold transition-all",
                  isCurrent && "bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg scale-105",
                  !isCurrent && isAnswered && "bg-green-50 border-green-500 text-green-700 dark:bg-green-950/30",
                  !isCurrent && !isAnswered && "hover:border-primary hover:bg-primary/5",
                )}
              >
                <Link href={`/review/${year}/${subject}/${qId}`}>
                  {isAnswered && !isCurrent && (
                    <CheckCircle2 className="absolute -top-1 -right-1 h-4 w-4 text-green-600 bg-background rounded-full" />
                  )}
                  {qId}
                </Link>
              </Button>
            </motion.div>
          )
        })}
      </div>

      {user && user.subscription !== "premium" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-2 border-amber-200 dark:border-amber-900 rounded-xl"
        >
          <div className="flex items-center gap-2 mb-2">
            <Crown className="h-5 w-5 text-amber-600" />
            <span className="font-bold text-amber-700 dark:text-amber-400">Premium Access</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Free users can access questions 1-5 for 2024 papers only. Upgrade for unlimited access.
          </p>
          <Button
            onClick={() => setUpgradeModalOpen?.(true)}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-sm"
            size="sm"
          >
            <Crown className="mr-2 h-3.5 w-3.5" />
            Upgrade Now
          </Button>
        </motion.div>
      )}
    </div>
  )
}
