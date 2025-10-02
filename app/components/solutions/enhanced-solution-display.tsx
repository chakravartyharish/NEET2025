"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Clock,
  Gem,
  Eye,
  Heart,
  Atom,
  FlaskConical,
  Leaf,
  Lightbulb,
  Volume2,
  VolumeX,
  Bookmark,
  Share2,
  ChevronDown,
  ChevronUp,
  Trophy,
  CheckCircle2,
  Target,
  Sparkles,
  Brain,
  Zap,
} from "lucide-react"
import type { Question } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useApp } from "@/context/app-context"
import { toast } from "sonner"

interface EnhancedSolutionDisplayProps {
  question: Question
  year: string
  subject: string
  questionId: number
}

const subjectConfig: Record<
  string,
  {
    icon: React.ReactNode
    gradient: string
    lightGradient: string
    accent: string
    lightAccent: string
    border: string
    bg: string
    darkBg: string
  }
> = {
  physics: {
    icon: <Atom className="h-5 w-5" />,
    gradient: "from-blue-600 via-purple-600 to-cyan-600",
    lightGradient: "from-blue-500 via-purple-500 to-cyan-500",
    accent: "text-blue-400",
    lightAccent: "text-blue-600",
    border: "border-blue-500/30",
    bg: "bg-blue-500/10",
    darkBg: "bg-blue-950/50",
  },
  chemistry: {
    icon: <FlaskConical className="h-5 w-5" />,
    gradient: "from-red-600 via-pink-600 to-orange-600",
    lightGradient: "from-red-500 via-pink-500 to-orange-500",
    accent: "text-red-400",
    lightAccent: "text-red-600",
    border: "border-red-500/30",
    bg: "bg-red-500/10",
    darkBg: "bg-red-950/50",
  },
  biology: {
    icon: <Leaf className="h-5 w-5" />,
    gradient: "from-green-600 via-emerald-600 to-teal-600",
    lightGradient: "from-green-500 via-emerald-500 to-teal-500",
    accent: "text-green-400",
    lightAccent: "text-green-600",
    border: "border-green-500/30",
    bg: "bg-green-500/10",
    darkBg: "bg-green-950/50",
  },
}

export function EnhancedSolutionDisplay({ question, year, subject, questionId }: EnhancedSolutionDisplayProps) {
  const { user } = useApp()
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [readingProgress, setReadingProgress] = useState(0)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [showCelebration, setShowCelebration] = useState(false)

  const config = subjectConfig[subject.toLowerCase()] || subjectConfig.physics
  const totalSteps = question.solution.stepByStep.length

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxHeight > 0 ? (scrolled / maxHeight) * 100 : 0
      setReadingProgress(Math.min(progress, 100))
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    toast.success(isBookmarked ? "Bookmark removed" : "Question bookmarked!")
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    if (!isLiked) {
      setShowCelebration(true)
      setTimeout(() => setShowCelebration(false), 2000)
      toast.success("Thanks for the feedback!")
    }
  }

  const handleStepComplete = (stepIndex: number) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex])
      toast.success(`Step ${stepIndex + 1} completed!`)

      if (completedSteps.length + 1 === totalSteps) {
        setTimeout(() => {
          setShowCelebration(true)
          setTimeout(() => setShowCelebration(false), 3000)
        }, 500)
      }
    }
  }

  const toggleAudio = () => {
    setIsAudioPlaying(!isAudioPlaying)
    toast.info(isAudioPlaying ? "Audio paused" : "Audio playing")
  }

  return (
    <div className="relative space-y-6">
      {/* Celebration Animation */}
      <AnimatePresence>
        {showCelebration && completedSteps.length === totalSteps && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -50 }}
            className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ duration: 0.5, repeat: 2 }}
              className="text-9xl"
            >
              🎉
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1">
        <motion.div
          className={`h-full bg-gradient-to-r ${config.gradient} shadow-lg`}
          style={{ width: `${readingProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${readingProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        <motion.div whileHover={{ scale: 1.1, x: -4 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full shadow-xl backdrop-blur-md h-14 w-14 border-2"
            onClick={handleBookmark}
          >
            <Bookmark className={cn("h-5 w-5", isBookmarked && "fill-yellow-500 text-yellow-500")} />
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1, x: -4 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full shadow-xl backdrop-blur-md h-14 w-14 border-2"
            onClick={handleLike}
          >
            <Heart className={cn("h-5 w-5", isLiked && "fill-red-500 text-red-500")} />
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1, x: -4 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full shadow-xl backdrop-blur-md h-14 w-14 border-2"
            onClick={toggleAudio}
          >
            {isAudioPlaying ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.1, x: -4 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full shadow-xl backdrop-blur-md h-14 w-14 border-2"
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>

      {/* Enhanced Question Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] shadow-2xl"
      >
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />

        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${config.gradient}`}
            animate={{
              opacity: [0.3, 0.5, 0.3],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 p-10">
          {/* Top badges and stats */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-3 rounded-full border-2 px-6 py-3 font-semibold backdrop-blur-xl ${config.darkBg} ${config.border} border-opacity-50`}
              >
                {config.icon}
                <span className={`capitalize text-lg ${config.accent}`}>
                  {subject} • Question {questionId}
                </span>
              </motion.div>

              <Badge className="px-4 py-2 text-sm font-semibold bg-purple-500/20 text-purple-300 border-purple-500/30 backdrop-blur-md">
                {question.difficulty}
              </Badge>

              {question.isPremium && (
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2 text-sm font-bold text-black shadow-lg"
                >
                  <Gem className="h-4 w-4" />
                  Premium
                </motion.div>
              )}
            </div>

            <div className="flex items-center gap-4 text-sm">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 backdrop-blur-md border border-white/20"
              >
                <Eye className="h-4 w-4 text-blue-400" />
                <span className="font-semibold text-slate-200">4.2k</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 backdrop-blur-md border border-white/20"
              >
                <Heart className="h-4 w-4 text-red-400" />
                <span className="font-semibold text-slate-200">96%</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 backdrop-blur-md border border-white/20"
              >
                <Clock className="h-4 w-4 text-green-400" />
                <span className="font-semibold text-slate-200">2 min</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 backdrop-blur-md border border-white/20"
              >
                <Target className="h-4 w-4 text-yellow-400" />
                <span className="font-semibold text-slate-200">4 marks</span>
              </motion.div>
            </div>
          </div>

          {/* Question title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8 text-5xl font-bold leading-tight"
          >
            <span className={`bg-gradient-to-br ${config.lightGradient} bg-clip-text text-transparent`}>
              Question {questionId}
            </span>
          </motion.h1>

          {/* Question content box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className={`rounded-3xl border-2 ${config.border} ${config.darkBg} p-8 backdrop-blur-xl`}
          >
            <p className="text-xl leading-relaxed text-slate-100 mb-8">{question.questionText}</p>

            {/* Options grid */}
            <div className="space-y-4">
              {question.options.map((option, index) => {
                const isCorrect = index === question.correctAnswer
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02, x: 8 }}
                    className={`group relative overflow-hidden rounded-2xl border-2 p-6 transition-all duration-300 ${
                      isCorrect
                        ? "border-green-400 bg-green-500/20 shadow-[0_0_40px_rgba(34,197,94,0.25)]"
                        : "border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10 hover:shadow-xl"
                    }`}
                  >
                    {isCorrect && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 1 + index * 0.1, type: "spring", stiffness: 200 }}
                        className="absolute top-4 right-4"
                      >
                        <div className="rounded-full bg-green-500 p-2">
                          <CheckCircle2 className="h-6 w-6 text-white" />
                        </div>
                      </motion.div>
                    )}

                    <div className="flex items-center gap-5">
                      <div
                        className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-xl font-bold shadow-lg ${
                          isCorrect
                            ? "bg-gradient-to-br from-green-400 to-green-600 text-white"
                            : "bg-gradient-to-br from-slate-600 to-slate-700 text-white"
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </div>
                      <p className="flex-1 text-lg font-medium text-white pr-12">{option}</p>
                    </div>

                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Solution Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Card className="overflow-hidden border-2 shadow-2xl rounded-3xl">
          <CardHeader className={`${config.bg} border-b-2 ${config.border} p-8`}>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${config.darkBg} border-2 ${config.border}`}>{config.icon}</div>
              <div>
                <CardTitle className="text-2xl font-bold">Step-by-Step Solution</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Master this concept completely</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-8 space-y-8">
            {/* Step by Step */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Zap className={`h-6 w-6 ${config.lightAccent}`} />
                <h3 className="text-2xl font-bold text-foreground">Solution Steps</h3>
              </div>

              <div className="space-y-4">
                {question.solution.stepByStep.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.15, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    className={cn(
                      "group flex gap-5 p-6 rounded-2xl transition-all duration-300 cursor-pointer border-2",
                      completedSteps.includes(index)
                        ? `${config.bg} ${config.border} shadow-lg`
                        : "bg-muted/30 border-transparent hover:bg-muted/50 hover:border-border",
                    )}
                    onClick={() => handleStepComplete(index)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-base font-bold shadow-lg transition-all",
                        completedSteps.includes(index)
                          ? `bg-gradient-to-br ${config.gradient} text-white`
                          : "bg-muted text-muted-foreground group-hover:bg-muted-foreground/20",
                      )}
                    >
                      {completedSteps.includes(index) ? <CheckCircle2 className="h-6 w-6" /> : index + 1}
                    </motion.div>
                    <div className="flex-1 pt-1">
                      <p className="text-base leading-relaxed text-foreground font-medium">{step}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <Separator className="my-8" />

            {/* Detailed Explanation */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Brain className={`h-6 w-6 ${config.lightAccent}`} />
                <h3 className="text-2xl font-bold text-foreground">Detailed Explanation</h3>
              </div>
              <div className={`p-8 rounded-2xl border-2 ${config.border} ${config.bg}`}>
                <p className="text-base leading-relaxed text-foreground">{question.solution.explanation}</p>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Key Points */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Sparkles className={`h-6 w-6 ${config.lightAccent}`} />
                <h3 className="text-2xl font-bold text-foreground">Key Points to Remember</h3>
              </div>
              <div className="space-y-3">
                {question.solution.keyPoints.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02, x: 8 }}
                    className="flex items-start gap-4 p-5 rounded-xl bg-green-500/10 border-2 border-green-500/20 hover:bg-green-500/20 hover:border-green-500/30 transition-all"
                  >
                    <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-base text-foreground leading-relaxed">{point}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <Separator className="my-8" />

            {/* Related Concepts */}
            <div className="space-y-5">
              <h3 className="text-2xl font-bold text-foreground">🔗 Related Concepts</h3>
              <div className="flex flex-wrap gap-3">
                {question.solution.relatedConcepts.map((concept, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.8 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -4 }}
                  >
                    <Badge className="px-5 py-2.5 text-sm font-semibold cursor-pointer" variant="secondary">
                      {concept}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Smart Hint */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-2 border-yellow-500/50 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 shadow-xl overflow-hidden rounded-2xl">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-yellow-700 dark:text-yellow-400">
                  <div className="p-2 rounded-xl bg-yellow-500/20">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <span className="text-xl">💡 Smart Hint</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed text-foreground font-medium">
                  {question.solution.stepByStep[0] || "Try breaking down the problem into smaller steps."}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center">
        <Button
          variant="outline"
          size="lg"
          onClick={() => setShowHint(!showHint)}
          className="gap-3 px-8 py-6 text-base font-semibold rounded-2xl border-2 hover:scale-105 transition-transform"
        >
          <Lightbulb className="h-5 w-5" />
          {showHint ? "Hide Hint" : "Need a Hint?"}
          {showHint ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </Button>
      </div>

      {/* Progress Tracker */}
      <Card className="border-2 border-primary/50 bg-gradient-to-br from-primary/5 to-primary/10 shadow-xl overflow-hidden rounded-3xl">
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/20">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Learning Progress</h3>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary tabular-nums">{completedSteps.length}</div>
              <div className="text-sm text-muted-foreground">of {totalSteps} steps</div>
            </div>
          </div>

          <Progress value={(completedSteps.length / totalSteps) * 100} className="h-3 mb-6" />

          <div className="flex items-center gap-3 flex-wrap">
            {Array.from({ length: totalSteps }).map((_, step) => (
              <motion.div
                key={step}
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold transition-all cursor-pointer shadow-lg",
                  completedSteps.includes(step)
                    ? `bg-gradient-to-br ${config.gradient} text-white scale-110`
                    : "bg-muted text-muted-foreground hover:bg-muted-foreground/20",
                )}
                onClick={() => handleStepComplete(step)}
              >
                {completedSteps.includes(step) ? <CheckCircle2 className="h-7 w-7" /> : step + 1}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievement Toast */}
      <AnimatePresence>
        {completedSteps.length === totalSteps && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <Card className="border-2 border-yellow-500 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-black shadow-2xl overflow-hidden rounded-2xl max-w-sm">
              <CardContent className="p-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 rounded-full bg-white/30">
                    <Trophy className="h-10 w-10" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">🎉 Achievement Unlocked!</p>
                    <p className="text-base font-semibold mt-1">Solution Master</p>
                    <p className="text-sm mt-1 opacity-90">All steps completed!</p>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
