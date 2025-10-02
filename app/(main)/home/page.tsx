"use client"

import { AvatarFallback } from "@/components/ui/avatar"

import { AvatarImage } from "@/components/ui/avatar"

import { Avatar } from "@/components/ui/avatar"

import { CardDescription } from "@/components/ui/card"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/context/app-context"
import Link from "next/link"
import {
  Target,
  TrendingUp,
  Clock,
  BookOpen,
  Brain,
  Zap,
  Trophy,
  Star,
  Flame,
  CheckCircle,
  ArrowRight,
  Users,
  BarChart3,
  Calendar,
  Timer,
  Medal,
  Crown,
  Activity,
  BookMarked,
  Stethoscope,
  FlaskConical,
  Atom,
  Microscope,
  Play,
  AlertCircle,
  TrendingDown,
  Eye,
  Lightbulb,
  FileText,
  Calculator,
  TestTube,
  Dna,
} from "lucide-react"

// NEET-specific data based on the comprehensive information provided
const neetExamInfo = {
  totalQuestions: 180,
  duration: "3 hours",
  totalMarks: 720,
  physics: 45,
  chemistry: 45,
  biology: 90,
  correctMarks: 4,
  negativeMarks: -1,
  languages: 13,
  totalSeats: 95000,
  governmentSeats: 50000,
  candidates: "20+ Lakh",
}

const motivationalQuotes = [
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Every expert was once a beginner. Every pro was once an amateur.",
  "Your only limit is your mind. Push beyond it.",
  "Dream big, work hard, stay focused, and surround yourself with good people.",
  "The pain you feel today will be the strength you feel tomorrow.",
]

const neetToppers2024 = [
  {
    name: "Arjun Sharma",
    rank: "AIR 4",
    score: "715/720",
    mcqsPracticed: "158k",
    image: "/indian-male-student.png",
    percentile: 99.98,
    state: "Delhi",
  },
  {
    name: "Priya Patel",
    rank: "AIR 10",
    score: "710/720",
    mcqsPracticed: "142k",
    image: "/indian-female-student.png",
    percentile: 99.95,
    state: "Gujarat",
  },
  {
    name: "Rohit Kumar",
    rank: "AIR 16",
    score: "705/720",
    mcqsPracticed: "135k",
    image: "/indian-male-student-2.png",
    percentile: 99.92,
    state: "UP",
  },
  {
    name: "Sneha Singh",
    rank: "AIR 21",
    score: "702/720",
    mcqsPracticed: "128k",
    image: "/indian-female-student-2.png",
    percentile: 99.89,
    state: "Bihar",
  },
]

const todaysGoals = [
  { task: "Complete Physics Mechanics - 15 MCQs", completed: true, points: 50, subject: "Physics" },
  { task: "Organic Chemistry Reactions - 20 MCQs", completed: true, points: 60, subject: "Chemistry" },
  { task: "Biology Mock Test - 45 Questions", completed: false, points: 100, subject: "Biology" },
  { task: "Review Yesterday's Mistakes - 12 Questions", completed: false, points: 25, subject: "Mixed" },
  { task: "Formula Revision - Physics & Chemistry", completed: false, points: 30, subject: "Mixed" },
]

const subjectPerformance = [
  {
    subject: "Physics",
    accuracy: 78,
    practiced: 1250,
    color: "bg-blue-500",
    icon: Atom,
    chapters: 25,
    weakTopics: ["Modern Physics", "Thermodynamics"],
    strongTopics: ["Mechanics", "Waves"],
    trend: "up",
  },
  {
    subject: "Chemistry",
    accuracy: 85,
    practiced: 980,
    color: "bg-green-500",
    icon: FlaskConical,
    chapters: 30,
    weakTopics: ["Organic Reactions", "Coordination"],
    strongTopics: ["Inorganic", "Physical"],
    trend: "up",
  },
  {
    subject: "Biology",
    accuracy: 72,
    practiced: 1450,
    color: "bg-purple-500",
    icon: Microscope,
    chapters: 38,
    weakTopics: ["Genetics", "Evolution"],
    strongTopics: ["Botany", "Human Physiology"],
    trend: "down",
  },
]

const quickActions = [
  {
    title: "Daily Practice",
    description: "45-min mock test",
    icon: Timer,
    href: "/practice",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    title: "Full Mock",
    description: "Complete NEET test",
    icon: FileText,
    href: "/papers",
    gradient: "from-red-500 to-red-600",
  },
  {
    title: "AI Tutor",
    description: "Instant solutions",
    icon: Brain,
    href: "/ai-tutor",
    gradient: "from-purple-500 to-purple-600",
  },
  {
    title: "Quick Practice",
    description: "15 questions",
    icon: Zap,
    href: "/quick-practice",
    gradient: "from-orange-500 to-orange-600",
  },
]

const studyStats = {
  totalStudyHours: 247,
  questionsAttempted: 12847,
  correctAnswers: 9876,
  currentStreak: 15,
  longestStreak: 28,
  averageAccuracy: 76.8,
  rank: 2847,
  percentile: 98.5,
  daysToNeet: 127,
  chaptersCompleted: 67,
  totalChapters: 93,
  weakAreas: 8,
  strongAreas: 15,
}

const recentActivity = [
  { action: "Completed Physics Mock Test", score: "32/45", time: "2 hours ago", type: "test" },
  { action: "Solved Organic Chemistry MCQs", score: "18/20", time: "4 hours ago", type: "practice" },
  { action: "Reviewed Biology Diagrams", score: "Perfect", time: "6 hours ago", type: "study" },
  { action: "AI Tutor Session - Genetics", score: "Cleared 5 doubts", time: "1 day ago", type: "doubt" },
]

export default function HomePage() {
  const { user } = useApp()
  const [currentQuote, setCurrentQuote] = useState(0)
  const [timeOfDay, setTimeOfDay] = useState("")
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setTimeOfDay("Morning")
    else if (hour < 17) setTimeOfDay("Afternoon")
    else setTimeOfDay("Evening")

    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length)
    }, 6000)

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => {
      clearInterval(quoteInterval)
      clearInterval(timeInterval)
    }
  }, [])

  const completedGoals = todaysGoals.filter((goal) => goal.completed).length
  const goalProgress = (completedGoals / todaysGoals.length) * 100
  const chapterProgress = (studyStats.chaptersCompleted / studyStats.totalChapters) * 100

  const stats = [
    { label: "Rank", value: "2,847", sublabel: "98.5%ile", icon: Trophy, color: "text-yellow-600" },
    { label: "Streak", value: "15 🔥", sublabel: "Best: 28", icon: Flame, color: "text-orange-600" },
    { label: "Accuracy", value: "76.8%", sublabel: "9,876/12,847", icon: Target, color: "text-green-600" },
    { label: "Days to NEET", value: "127", sublabel: "247h studied", icon: Calendar, color: "text-blue-600" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Width */}
      <div className="relative bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 text-white overflow-hidden">
        <div className="px-6 py-12 lg:py-16 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1 space-y-4">
              <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400 px-3 py-1">
                🩺 NEET 2025 Preparation
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Good {timeOfDay},
                <br />
                {user?.name}! 👨‍⚕️
              </h1>
              <p className="text-xl lg:text-2xl text-white/90 max-w-2xl">
                Ready to conquer NEET 2025? {studyStats.daysToNeet} days to make your medical dreams come true!
              </p>
              <div className="flex gap-3">
                <Button size="lg" variant="secondary" className="mt-4">
                  <Play className="mr-2 h-5 w-5" />
                  Start Practice
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white">
                  <Link href="/papers">
                    <FileText className="mr-2 h-5 w-5" />
                    Mock Test
                  </Link>
                </Button>
              </div>
            </div>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full lg:w-auto">
              {stats.map((stat) => (
                <Card key={stat.label} className="bg-white/95 backdrop-blur border-0 shadow-lg">
                  <CardContent className="p-4 lg:p-6 text-center">
                    <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm font-medium text-gray-700">{stat.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.sublabel}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="px-6 py-8 lg:px-12">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Link href={action.href}>
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all cursor-pointer group h-full">
                  <CardContent className="p-4">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-r ${action.gradient} flex items-center justify-center mb-4`}
                    >
                      <action.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-1 text-sm group-hover:text-orange-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                    <ArrowRight className="h-4 w-4 text-orange-600 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Today's Progress */}
      <div className="px-6 pb-8 lg:px-12">
        <Card>
          <CardHeader>
            <CardTitle>Today's Progress</CardTitle>
            <CardDescription>Keep up the momentum!</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Daily Goal</span>
                <span className="text-sm text-muted-foreground">32 / 50 questions</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600" style={{ width: "64%" }} />
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div>
                  <div className="text-2xl font-bold text-blue-600">32</div>
                  <div className="text-xs text-muted-foreground">Attempted</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">24</div>
                  <div className="text-xs text-muted-foreground">Correct</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">4.2h</div>
                  <div className="text-xs text-muted-foreground">Study Time</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* NEET Exam Pattern Quick Reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-center justify-center text-lg">
                <FileText className="h-5 w-5 text-blue-600" />
                NEET 2025 Exam Pattern
                <Badge className="bg-blue-600 text-white">Updated</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid md:grid-cols-4 gap-4 text-center">
                <div className="space-y-1">
                  <div className="flex items-center justify-center">
                    <Atom className="h-6 w-6 text-blue-600 mb-1" />
                  </div>
                  <div className="text-xl font-bold text-blue-600">{neetExamInfo.physics}</div>
                  <div className="text-xs text-muted-foreground">Physics Questions</div>
                  <div className="text-xs text-blue-600">180 Marks</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center">
                    <TestTube className="h-6 w-6 text-green-600 mb-1" />
                  </div>
                  <div className="text-xl font-bold text-green-600">{neetExamInfo.chemistry}</div>
                  <div className="text-xs text-muted-foreground">Chemistry Questions</div>
                  <div className="text-xs text-green-600">180 Marks</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center">
                    <Dna className="h-6 w-6 text-purple-600 mb-1" />
                  </div>
                  <div className="text-xl font-bold text-purple-600">{neetExamInfo.biology}</div>
                  <div className="text-xs text-muted-foreground">Biology Questions</div>
                  <div className="text-xs text-purple-600">360 Marks</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-center">
                    <Clock className="h-6 w-6 text-orange-600 mb-1" />
                  </div>
                  <div className="text-xl font-bold text-orange-600">{neetExamInfo.totalMarks}</div>
                  <div className="text-xs text-muted-foreground">Total Marks</div>
                  <div className="text-xs text-orange-600">{neetExamInfo.duration}</div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <Badge variant="outline" className="text-xs px-3 py-1">
                  <Calculator className="h-3 w-3 mr-1" />+{neetExamInfo.correctMarks} for correct,{" "}
                  {neetExamInfo.negativeMarks} for wrong answers
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Today's Goals with NEET Focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-orange-600" />
                Today's NEET Preparation Goals
                <Badge variant="secondary" className="ml-auto">
                  {completedGoals}/{todaysGoals.length} Complete
                </Badge>
              </CardTitle>
              <div className="space-y-1 pt-2">
                <Progress value={goalProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {goalProgress.toFixed(0)}% of daily goals completed •{" "}
                  {todaysGoals.reduce((acc, goal) => acc + goal.points, 0)} total points available
                </p>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid gap-2">
                {todaysGoals.map((goal, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                    className={`flex items-center gap-2 p-3 rounded-lg border transition-all hover:shadow-md ${
                      goal.completed
                        ? "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
                        : "bg-gray-50 border-gray-200 dark:bg-gray-900 dark:border-gray-700"
                    }`}
                  >
                    <CheckCircle className={`h-5 w-5 ${goal.completed ? "text-green-600" : "text-gray-400"}`} />
                    <div className="flex-1">
                      <span className={`text-sm font-medium ${goal.completed ? "line-through text-gray-600" : ""}`}>
                        {goal.task}
                      </span>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {goal.subject}
                        </Badge>
                        <Badge variant={goal.completed ? "default" : "secondary"} className="text-xs">
                          +{goal.points} pts
                        </Badge>
                      </div>
                    </div>
                    {!goal.completed && (
                      <Button size="sm" variant="outline">
                        <Play className="h-3 w-3 mr-1" />
                        Start
                      </Button>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Enhanced Subject Performance with NEET Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5 text-orange-600" />
                Subject-wise NEET Performance Analysis
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Track your progress across all NEET subjects with detailed insights
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-6">
                {subjectPerformance.map((subject, index) => {
                  const Icon = subject.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.4 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`p-2 rounded-lg ${subject.color} bg-opacity-10`}>
                            <Icon className={`h-5 w-5 text-${subject.color.split("-")[1]}-600`} />
                          </div>
                          <div>
                            <h3 className="font-semibold">{subject.subject}</h3>
                            <p className="text-xs text-muted-foreground">{subject.chapters} chapters</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <div className="text-xl font-bold">{subject.accuracy}%</div>
                            {subject.trend === "up" ? (
                              <TrendingUp className="h-4 w-4 text-green-500" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-500" />
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">{subject.practiced} MCQs practiced</div>
                        </div>
                      </div>

                      <Progress value={subject.accuracy} className="h-2" />

                      <div className="grid md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <h4 className="text-xs font-medium text-red-600 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            Needs Focus
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {subject.weakTopics.map((topic, idx) => (
                              <Badge key={idx} variant="destructive" className="text-xs">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-medium text-green-600 flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Strong Areas
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {subject.strongTopics.map((topic, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs bg-green-100 text-green-800">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              <div className="mt-4 pt-4 border-t">
                <div className="grid md:grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-xl font-bold text-green-600">{studyStats.strongAreas}</div>
                    <div className="text-xs text-muted-foreground">Strong Topics</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-orange-600">{chapterProgress.toFixed(0)}%</div>
                    <div className="text-xs text-muted-foreground">Syllabus Complete</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-red-600">{studyStats.weakAreas}</div>
                    <div className="text-xs text-muted-foreground">Areas to Improve</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-4">
                <Button variant="outline" className="bg-transparent text-sm" asChild>
                  <Link href="/performance">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Detailed Analytics
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* NEET 2024 Toppers Success Stories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Card className="border-0 shadow-lg bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 dark:from-yellow-950 dark:via-orange-950 dark:to-red-950">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-center justify-center text-lg">
                <Crown className="h-5 w-5 text-yellow-600" />
                NEET 2024 Toppers - Success Stories from NeetPrep
                <Medal className="h-5 w-5 text-orange-600" />
              </CardTitle>
              <p className="text-center text-xs text-muted-foreground">
                Join 50,000+ students who cracked NEET with our comprehensive preparation platform
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {neetToppers2024.map((topper, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                    className="text-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <div className="relative mb-3">
                      <Avatar className="w-16 h-16 mx-auto border-4 border-yellow-400">
                        <AvatarImage src={topper.image || "/placeholder.svg"} alt={topper.name} />
                        <AvatarFallback className="text-lg font-bold">{topper.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -top-1 -right-1">
                        <Badge className="bg-yellow-500 text-black font-bold text-xs">
                          #{topper.rank.split(" ")[1]}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="font-bold text-sm mb-1">{topper.name}</h3>
                    <div className="text-xs text-muted-foreground mb-2">{topper.state}</div>

                    <div className="space-y-1 mb-3">
                      <div className="text-lg font-bold text-orange-600">{topper.rank}</div>
                      <div className="text-sm font-semibold text-green-600">{topper.score}</div>
                      <div className="text-xs text-purple-600">{topper.percentile}%ile</div>
                    </div>

                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs">
                        <BookOpen className="h-3 w-3 mr-1" />
                        {topper.mcqsPracticed} MCQs
                      </Badge>
                      <div className="text-xs text-muted-foreground">Practiced on NeetPrep</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center mt-6 space-y-3">
                <div className="flex justify-center items-center gap-3">
                  <Badge variant="secondary" className="text-xs px-3 py-1">
                    <Star className="h-3 w-3 mr-1" />
                    Trusted by 7000+ NEET Toppers
                  </Badge>
                  <Badge variant="secondary" className="text-xs px-3 py-1">
                    <Trophy className="h-3 w-3 mr-1" />
                    95% Success Rate
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
                  These students achieved their dreams through consistent practice, smart study strategies, and our
                  comprehensive question bank covering 40 years of NEET papers.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity & Study Insights */}
        <div className="grid lg:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <Card className="border-0 shadow-lg h-full">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="h-5 w-5 text-blue-600" />
                  Recent Study Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.4 }}
                      className="flex items-center gap-2 p-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div
                        className={`p-1.5 rounded-full ${
                          activity.type === "test"
                            ? "bg-blue-100 text-blue-600"
                            : activity.type === "practice"
                              ? "bg-green-100 text-green-600"
                              : activity.type === "study"
                                ? "bg-purple-100 text-purple-600"
                                : "bg-orange-100 text-orange-600"
                        }`}
                      >
                        {activity.type === "test" ? (
                          <FileText className="h-3 w-3" />
                        ) : activity.type === "practice" ? (
                          <Zap className="h-3 w-3" />
                        ) : activity.type === "study" ? (
                          <BookOpen className="h-3 w-3" />
                        ) : (
                          <Brain className="h-3 w-3" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-xs">{activity.action}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {activity.score}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-3 bg-transparent text-xs h-8" asChild>
                  <Link href="/performance">
                    <Eye className="mr-2 h-3 w-3" />
                    View All Activity
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <Card className="border-0 shadow-lg h-full">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                  Daily Motivation & Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuote}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950 p-3 rounded-lg"
                  >
                    <blockquote className="text-xs italic text-center mb-1">
                      "{motivationalQuotes[currentQuote]}"
                    </blockquote>
                    <p className="text-xs text-center text-muted-foreground">- For Future Doctors 👨‍⚕️👩‍⚕️</p>
                  </motion.div>
                </AnimatePresence>

                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-muted/50 rounded-lg">
                    <Flame className="h-5 w-5 mx-auto mb-1 text-orange-500" />
                    <div className="text-base font-bold">{studyStats.currentStreak}</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded-lg">
                    <Clock className="h-5 w-5 mx-auto mb-1 text-blue-500" />
                    <div className="text-base font-bold">{studyStats.totalStudyHours}h</div>
                    <div className="text-xs text-muted-foreground">Total Study</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-xs">Today's NEET Tip:</h4>
                  <div className="bg-yellow-50 dark:bg-yellow-950 p-2 rounded-lg border-l-4 border-yellow-400">
                    <p className="text-xs">
                      <strong>Time Management:</strong> In NEET, spend maximum 90 seconds per question. Biology
                      questions often take less time than Physics calculations.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent" asChild>
                    <Link href="/bookmarks">
                      <BookMarked className="mr-1 h-3 w-3" />
                      Bookmarks
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent" asChild>
                    <Link href="/ai-tutor">
                      <Brain className="mr-1 h-3 w-3" />
                      Ask AI
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Call to Action - NEET Focused */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white border-0 shadow-2xl">
            <CardContent className="p-8 text-center">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
              >
                <Stethoscope className="h-12 w-12 mx-auto mb-3 text-yellow-300" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-3">Ready to Become a Doctor? 👨‍⚕️</h2>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto text-sm">
                Join thousands of successful NEET aspirants who achieved their medical dreams with our comprehensive
                preparation platform. With 40 years of question papers, AI-powered doubt solving, and expert guidance -
                your success is our mission!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Link href="/practice">
                    <Play className="mr-2 h-5 w-5" />
                    Start Practice Session
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent"
                >
                  <Link href="/papers">
                    <Timer className="mr-2 h-5 w-5" />
                    Take Full Mock Test
                  </Link>
                </Button>
              </div>
              <div className="flex justify-center gap-6 mt-6 text-sm">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>50,000+ Students</span>
                </div>
                <div className="flex items-center gap-1">
                  <Trophy className="h-4 w-4" />
                  <span>95% Success</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
