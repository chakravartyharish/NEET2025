"use client"

import { useApp } from "@/context/app-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Target, Trophy, Clock, Calendar, Brain, Play, BookMarked } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function DashboardPage() {
  const { user } = useApp()

  if (!user) return null

  const stats = [
    {
      title: "Questions Solved",
      value: user.totalQuestions.toString(),
      change: "+12%",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      title: "Current Streak",
      value: `${user.streak} days`,
      change: "+3 days",
      icon: Target,
      color: "text-green-600",
    },
    {
      title: "Accuracy",
      value: user.totalQuestions > 0 ? `${Math.round((user.correctAnswers / user.totalQuestions) * 100)}%` : "0%",
      change: "+5%",
      icon: Trophy,
      color: "text-yellow-600",
    },
    {
      title: "Study Time",
      value: "4.2h",
      change: "Today",
      icon: Clock,
      color: "text-purple-600",
    },
  ]

  const subjects = [
    { name: "Physics", progress: 75, score: 82, color: "bg-blue-500" },
    { name: "Chemistry", progress: 68, score: 76, color: "bg-green-500" },
    { name: "Biology", progress: 85, score: 89, color: "bg-red-500" },
  ]

  return (
    <div className="h-full w-full">
      {/* Welcome Section - Full Width */}
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
            <p className="text-blue-100 mb-4 text-lg">Ready to conquer NEET? You're doing great!</p>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span className="font-semibold">150 days until NEET</span>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                {user.subscription === "premium" ? "Premium" : "Free"} Plan
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid - Full Width */}
      <div className="p-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.change}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="px-8 pb-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Subject Progress</CardTitle>
              <CardDescription>Your performance across subjects</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {subjects.map((subject) => (
                <div key={subject.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{subject.name}</span>
                    <span className="text-sm text-muted-foreground">{subject.score}%</span>
                  </div>
                  <Progress value={subject.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Jump into your study session</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Link href="/practice">
                <Button variant="outline" className="w-full h-20 flex-col gap-2 bg-transparent">
                  <Play className="h-6 w-6" />
                  <span>Start Practice</span>
                </Button>
              </Link>
              <Link href="/papers">
                <Button variant="outline" className="w-full h-20 flex-col gap-2 bg-transparent">
                  <BookOpen className="h-6 w-6" />
                  <span>Question Papers</span>
                </Button>
              </Link>
              <Link href="/bookmarks">
                <Button variant="outline" className="w-full h-20 flex-col gap-2 bg-transparent">
                  <BookMarked className="h-6 w-6" />
                  <span>Bookmarks</span>
                </Button>
              </Link>
              <Link href="/ai-tutor">
                <Button variant="outline" className="w-full h-20 flex-col gap-2 bg-transparent">
                  <Brain className="h-6 w-6" />
                  <span>AI Tutor</span>
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Insights - Full Width */}
      <div className="px-8 pb-8 w-full">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              AI Insights
            </CardTitle>
            <CardDescription>Personalized recommendations for you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">🎯 Focus Area: Thermodynamics</p>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                You've struggled with 3 thermodynamics questions. Practice more!
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border-l-4 border-green-500">
              <p className="text-sm font-medium text-green-900 dark:text-green-100">⚡ Strength: Genetics</p>
              <p className="text-xs text-green-700 dark:text-green-300 mt-1">95% accuracy in genetics! Keep it up!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
