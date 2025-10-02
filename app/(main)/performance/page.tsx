"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Trophy,
  BookOpen,
  Brain,
  Zap,
  Calendar,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Star,
  Flame,
  Smartphone,
  Wifi,
  WifiOff,
  RefreshCw,
  BarChart3,
  PieChartIcon,
  TrendingUpIcon,
  Lightbulb,
  Rocket,
  Timer,
  Gauge,
} from "lucide-react"
import { motion } from "framer-motion"

// Enhanced performance data for comprehensive analytics
const performanceData = [
  { month: "Jul", score: 58, accuracy: 65, rank: 3847, questions: 189, studyHours: 85, speed: 1.2 },
  { month: "Aug", score: 62, accuracy: 69, rank: 3234, questions: 245, studyHours: 92, speed: 1.4 },
  { month: "Sep", score: 68, accuracy: 74, rank: 2876, questions: 312, studyHours: 98, speed: 1.5 },
  { month: "Oct", score: 72, accuracy: 78, rank: 2234, questions: 387, studyHours: 105, speed: 1.6 },
  { month: "Nov", score: 78, accuracy: 82, rank: 1543, questions: 445, studyHours: 112, speed: 1.7 },
  { month: "Dec", score: 82, accuracy: 86, rank: 987, questions: 523, studyHours: 109, speed: 1.8 },
]

const weeklyStudyData = [
  { day: "Mon", hours: 4.5, questions: 45, accuracy: 82, focus: 85, energy: 78 },
  { day: "Tue", hours: 5.2, questions: 52, accuracy: 88, focus: 92, energy: 85 },
  { day: "Wed", hours: 3.8, questions: 38, accuracy: 76, focus: 72, energy: 68 },
  { day: "Thu", hours: 4.8, questions: 48, accuracy: 84, focus: 88, energy: 82 },
  { day: "Fri", hours: 3.2, questions: 32, accuracy: 74, focus: 68, energy: 65 },
  { day: "Sat", hours: 6.2, questions: 62, accuracy: 91, focus: 95, energy: 92 },
  { day: "Sun", hours: 5.5, questions: 55, accuracy: 87, focus: 89, energy: 86 },
]

const subjectData = [
  {
    name: "Physics",
    value: 28,
    color: "#3b82f6",
    accuracy: 76,
    time: "30h 45m",
    completed: 892,
    total: 1200,
    score: 76,
    trend: 8,
    weakAreas: ["Rotational Motion", "Thermodynamics"],
    strongAreas: ["Modern Physics", "Waves & Optics"],
  },
  {
    name: "Chemistry",
    value: 32,
    color: "#10b981",
    accuracy: 82,
    time: "35h 15m",
    completed: 1156,
    total: 1400,
    score: 82,
    trend: 12,
    weakAreas: ["Coordination Compounds"],
    strongAreas: ["Organic Chemistry", "Physical Chemistry"],
  },
  {
    name: "Biology",
    value: 40,
    color: "#8b5cf6",
    accuracy: 88,
    time: "44h 20m",
    completed: 1299,
    total: 1500,
    score: 88,
    trend: 5,
    weakAreas: ["Plant Physiology", "Ecology"],
    strongAreas: ["Human Physiology", "Genetics"],
  },
]

const chapterPerformance = {
  Physics: [
    { name: "Modern Physics", mastery: 94, questions: 156, difficulty: "Hard", trend: "up" },
    { name: "Waves & Optics", mastery: 89, questions: 142, difficulty: "Medium", trend: "up" },
    { name: "Electromagnetic Induction", mastery: 82, questions: 128, difficulty: "Hard", trend: "stable" },
    { name: "Current Electricity", mastery: 76, questions: 134, difficulty: "Medium", trend: "up" },
    { name: "Mechanics", mastery: 65, questions: 167, difficulty: "Medium", trend: "up" },
    { name: "Thermodynamics", mastery: 58, questions: 89, difficulty: "Hard", trend: "down" },
    { name: "Rotational Motion", mastery: 54, questions: 76, difficulty: "Hard", trend: "down" },
  ],
  Chemistry: [
    { name: "Organic Chemistry", mastery: 91, questions: 234, difficulty: "Hard", trend: "up" },
    { name: "Physical Chemistry", mastery: 85, questions: 198, difficulty: "Medium", trend: "up" },
    { name: "Inorganic Chemistry", mastery: 79, questions: 187, difficulty: "Medium", trend: "stable" },
    { name: "Coordination Compounds", mastery: 61, questions: 87, difficulty: "Hard", trend: "up" },
  ],
  Biology: [
    { name: "Human Physiology", mastery: 93, questions: 298, difficulty: "Medium", trend: "up" },
    { name: "Genetics", mastery: 90, questions: 245, difficulty: "Hard", trend: "stable" },
    { name: "Cell Biology", mastery: 87, questions: 234, difficulty: "Medium", trend: "up" },
    { name: "Reproduction", mastery: 84, questions: 189, difficulty: "Easy", trend: "up" },
    { name: "Evolution", mastery: 78, questions: 156, difficulty: "Medium", trend: "stable" },
    { name: "Ecology", mastery: 71, questions: 123, difficulty: "Easy", trend: "up" },
    { name: "Plant Physiology", mastery: 67, questions: 154, difficulty: "Medium", trend: "down" },
  ],
}

const difficultyPerformanceData = [
  { topic: "Genetics", difficulty: 85, performance: 90, subject: "Biology", questions: 245 },
  { topic: "Modern Physics", difficulty: 88, performance: 94, subject: "Physics", questions: 156 },
  { topic: "Organic Chemistry", difficulty: 82, performance: 91, subject: "Chemistry", questions: 234 },
  { topic: "Human Physiology", difficulty: 65, performance: 93, subject: "Biology", questions: 298 },
  { topic: "Waves & Optics", difficulty: 70, performance: 89, subject: "Physics", questions: 142 },
  { topic: "Physical Chemistry", difficulty: 75, performance: 85, subject: "Chemistry", questions: 198 },
  { topic: "Ecology", difficulty: 45, performance: 71, subject: "Biology", questions: 123 },
  { topic: "Coordination Compounds", difficulty: 90, performance: 61, subject: "Chemistry", questions: 87 },
  { topic: "Thermodynamics", difficulty: 85, performance: 58, subject: "Physics", questions: 89 },
  { topic: "Rotational Motion", difficulty: 88, performance: 54, subject: "Physics", questions: 76 },
  { topic: "Plant Physiology", difficulty: 72, performance: 67, subject: "Biology", questions: 154 },
]

const aiInsights = [
  {
    type: "urgent",
    title: "Critical: Focus on Rotational Motion (Physics)",
    description:
      "Your performance in Rotational Motion (54%) is significantly below NEET standards. This topic carries 8-10 marks in the exam.",
    confidence: 95,
    priority: "high",
    action: "Allocate 45 minutes daily for next 5 days",
    impact: "+15 marks potential",
    timeline: "5 days",
    resources: ["Video Lectures", "Practice Problems", "Concept Maps"],
  },
  {
    type: "opportunity",
    title: "Quick Win: Master Coordination Compounds",
    description: "You're 61% in Coordination Compounds. With focused effort, you can easily reach 80%+ in 1 week.",
    confidence: 87,
    priority: "medium",
    action: "30 minutes daily practice + crystal field theory focus",
    impact: "+12 marks potential",
    timeline: "7 days",
    resources: ["NCERT Chapter 9", "Previous Year Questions", "Memory Tricks"],
  },
  {
    type: "strength",
    title: "Excellent: Biology Momentum",
    description: "Your Biology performance (88%) is outstanding! You're in the top 5% nationally for this subject.",
    confidence: 92,
    priority: "low",
    action: "Maintain current study pattern + quick daily revision",
    impact: "Maintain advantage",
    timeline: "Ongoing",
    resources: ["Daily Revision", "Diagram Practice"],
  },
  {
    type: "competitive",
    title: "Rank Acceleration Possible",
    description: "You've jumped 2,860 ranks in 6 months. With targeted weak area focus, top 500 is achievable.",
    confidence: 89,
    priority: "high",
    action: "Focus on Physics weak areas + speed enhancement",
    impact: "Top 500 rank possible",
    timeline: "3 months",
    resources: ["Mock Tests", "Speed Practice", "Weak Area Drills"],
  },
]

const peerComparison = {
  you: { overall: 82, physics: 76, chemistry: 82, biology: 88, speed: 1.8, accuracy: 86 },
  top10: { overall: 91, physics: 89, chemistry: 90, biology: 93, speed: 2.2, accuracy: 92 },
  top1: { overall: 96, physics: 94, chemistry: 95, biology: 97, speed: 2.5, accuracy: 95 },
}

const goals = [
  {
    id: 1,
    title: "Achieve 90% Overall Score",
    current: 82,
    target: 90,
    timeline: "4 months",
    status: "on-track",
    progress: 82,
    description: "Consistent improvement across all subjects",
  },
  {
    id: 2,
    title: "Rank in Top 500 Nationally",
    current: 987,
    target: 500,
    timeline: "6 months",
    status: "needs-acceleration",
    progress: 65,
    description: "Focus on Physics weak areas required",
  },
  {
    id: 3,
    title: "Master All Physics Chapters (>80%)",
    current: 5,
    target: 7,
    timeline: "2 months",
    status: "behind",
    progress: 71,
    description: "2 chapters below 80% threshold",
  },
]

const stats = [
  {
    label: "Overall Score",
    value: "82%",
    change: "+4%",
    trend: "up",
    description: "vs last month",
    icon: Target,
    color: "text-green-600",
    bgColor: "bg-green-50 dark:bg-green-950/20",
    detail: "Excellent progress! Above 80% threshold",
  },
  {
    label: "Global Rank",
    value: "#987",
    change: "+302",
    trend: "up",
    description: "positions gained",
    icon: Trophy,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50 dark:bg-yellow-950/20",
    detail: "Top 15% nationally - Great improvement!",
  },
  {
    label: "Accuracy Rate",
    value: "86%",
    change: "+3%",
    trend: "up",
    description: "vs last month",
    icon: Zap,
    color: "text-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    detail: "Excellent accuracy - Keep it up!",
  },
  {
    label: "Study Streak",
    value: "23 days",
    change: "+23",
    trend: "up",
    description: "current streak",
    icon: Flame,
    color: "text-orange-600",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
    detail: "Amazing consistency! 🔥",
  },
  {
    label: "Questions Solved",
    value: "2,847",
    change: "+345",
    trend: "up",
    description: "this month",
    icon: BookOpen,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 dark:bg-indigo-950/20",
    detail: "High volume practice - Excellent!",
  },
  {
    label: "Study Time",
    value: "109h",
    change: "+12h",
    trend: "up",
    description: "this month",
    icon: Clock,
    color: "text-pink-600",
    bgColor: "bg-pink-50 dark:bg-pink-950/20",
    detail: "Optimal study hours maintained",
  },
]

const learningProfile = {
  style: "Visual + Kinesthetic Learner",
  peakTime: "6:00-8:00 PM",
  attentionSpan: "45-50 minutes",
  retentionRate: 87,
  strengths: [
    "Excellent at concept application",
    "Strong visual memory for diagrams",
    "Good at connecting related topics",
    "Consistent daily study habits",
  ],
  growthAreas: [
    "Speed solving numerical problems",
    "Memory retention for factual data",
    "Time management in mock tests",
  ],
}

const predictiveAnalytics = {
  currentTrajectory: { min: 547, max: 582, confidence: 78 },
  withRecommendations: { min: 580, max: 615, confidence: 85 },
  collegeRankRange: { min: 500, max: 800 },
  improvementTimeline: [
    { period: "Week 1-2", focus: "Physics weak areas", impact: "+15 marks" },
    { period: "Week 3-4", focus: "Coordination Chemistry", impact: "+12 marks" },
    { period: "Week 5-6", focus: "Speed enhancement", impact: "+8 marks" },
    { period: "Month 2-3", focus: "Mock test mastery", impact: "+18 marks" },
  ],
}

export default function PerformancePage() {
  const [timeRange, setTimeRange] = useState("6months")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [isOnline, setIsOnline] = useState(true)
  const [lastUpdated, setLastUpdated] = useState("2 min ago")

  const filteredChapters = useMemo(() => {
    if (selectedSubject === "all") {
      return Object.entries(chapterPerformance).flatMap(([subject, chapters]) =>
        chapters.map((chapter) => ({ ...chapter, subject })),
      )
    }
    return (
      chapterPerformance[selectedSubject as keyof typeof chapterPerformance]?.map((chapter) => ({
        ...chapter,
        subject: selectedSubject,
      })) || []
    )
  }, [selectedSubject])

  const handleRefresh = () => {
    setLastUpdated("Just now")
    // Simulate data refresh
    setTimeout(() => setLastUpdated("1 min ago"), 60000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Enhanced Header with AI Insights */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Status Bar */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {isOnline ? <Wifi className="w-4 h-4 text-green-500" /> : <WifiOff className="w-4 h-4 text-red-500" />}
                <span>{isOnline ? "Online" : "Offline Mode"}</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                <span>Last Updated: {lastUpdated}</span>
                <Button variant="ghost" size="sm" onClick={handleRefresh}>
                  <RefreshCw className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4" />
              <span>Mobile Optimized</span>
            </div>
          </div>

          {/* AI Insight Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 via-purple-600 to-indigo-600 p-6 text-white"
          >
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative flex items-start gap-4">
              <div className="p-2 bg-white/20 rounded-lg">
                <Brain className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">🎯 AI Performance Insight</h3>
                <p className="text-blue-100 mb-3">
                  Excellent progress! Your Physics score improved by 15% this month. Focus on Organic Chemistry next -
                  you're just 8% away from mastering it! With targeted practice, you can reach top 500 rank.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +15% Physics
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    <Target className="w-3 h-3 mr-1" />
                    Top 500 Possible
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    <Zap className="w-3 h-3 mr-1" />
                    85% Confidence
                  </Badge>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Title */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium">
              <Activity className="w-4 h-4" />
              Your NEET Performance Journey
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Advanced Performance Analytics
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              AI-powered insights and comprehensive analytics to accelerate your NEET preparation journey
            </p>
          </div>
        </motion.div>

        {/* Enhanced Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2 rounded-lg ${stat.bgColor} group-hover:scale-110 transition-transform`}>
                        <stat.icon className={`w-4 h-4 ${stat.color}`} />
                      </div>
                      <div className={`flex items-center text-xs ${stat.color} font-medium`}>
                        {stat.trend === "up" ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {stat.change}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                      <p className="text-xs font-medium text-green-600">{stat.detail}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Time Range Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-end"
        >
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Enhanced Analytics Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 h-12">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="subjects" className="flex items-center gap-2">
              <PieChartIcon className="w-4 h-4" />
              Subjects
            </TabsTrigger>
            <TabsTrigger value="topics" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Topics
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              AI Insights
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab - Enhanced */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Performance Trend Chart */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUpIcon className="w-5 h-5 text-green-500" />
                          Performance Trend
                        </CardTitle>
                        <CardDescription>Score and accuracy progression over 6 months</CardDescription>
                      </div>
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        +24% Growth
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <ComposedChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="month" stroke="#666" fontSize={12} />
                        <YAxis stroke="#666" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--background))",
                            borderColor: "hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="score"
                          fill="#3b82f6"
                          fillOpacity={0.2}
                          stroke="#3b82f6"
                          strokeWidth={3}
                          name="Overall Score %"
                        />
                        <Line
                          type="monotone"
                          dataKey="accuracy"
                          stroke="#10b981"
                          strokeWidth={3}
                          dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
                          name="Accuracy %"
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                    <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        🎉 Key Milestone: Crossed 80% threshold in November!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Rank Progression */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Trophy className="w-5 h-5 text-yellow-500" />
                          Competitive Ranking Journey
                        </CardTitle>
                        <CardDescription>Your national rank improvement</CardDescription>
                      </div>
                      <Badge variant="outline" className="text-yellow-600 border-yellow-200">
                        +2,860 Ranks
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="month" stroke="#666" fontSize={12} />
                        <YAxis
                          domain={["dataMin - 200", "dataMax + 200"]}
                          stroke="#666"
                          fontSize={12}
                          tickFormatter={(value) => `#${value}`}
                        />
                        <Tooltip
                          formatter={(value) => [`#${value}`, "Rank"]}
                          contentStyle={{
                            backgroundColor: "hsl(var(--background))",
                            borderColor: "hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="rank"
                          stroke="#8b5cf6"
                          strokeWidth={4}
                          dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Current Position</p>
                        <p className="text-lg font-bold text-blue-600">Top 15%</p>
                      </div>
                      <div className="p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Target Rank</p>
                        <p className="text-lg font-bold text-purple-600">Top 500</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Weekly Study Pattern */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-500" />
                      Weekly Study Pattern Analysis
                    </CardTitle>
                    <CardDescription>Study hours vs performance correlation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <ComposedChart data={weeklyStudyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="day" stroke="#666" fontSize={12} />
                        <YAxis yAxisId="left" stroke="#666" fontSize={12} />
                        <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--background))",
                            borderColor: "hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar yAxisId="left" dataKey="hours" fill="#3b82f6" name="Study Hours" radius={[4, 4, 0, 0]} />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="questions"
                          stroke="#10b981"
                          strokeWidth={3}
                          dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
                          name="Questions Solved"
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                      <div className="p-2 bg-blue-50 dark:bg-blue-950/20 rounded">
                        <p className="font-medium text-blue-600">Peak Performance</p>
                        <p className="text-muted-foreground">Tuesday & Saturday evenings</p>
                      </div>
                      <div className="p-2 bg-green-50 dark:bg-green-950/20 rounded">
                        <p className="font-medium text-green-600">Consistency Score</p>
                        <p className="text-muted-foreground">78% (Good!)</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Subject Distribution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChartIcon className="w-5 h-5 text-purple-500" />
                      Subject Time Distribution
                    </CardTitle>
                    <CardDescription>Study time allocation across subjects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={subjectData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                          labelLine={false}
                        >
                          {subjectData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                      <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                        💡 Recommendation: Increase Physics time by 30 min/day
                      </p>
                      <p className="text-xs text-yellow-600 dark:text-yellow-300 mt-1">
                        Target: 33% Physics, 33% Chemistry, 34% Biology
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Enhanced Subjects Tab */}
          <TabsContent value="subjects" className="space-y-6">
            {/* Subject Performance Overview */}
            <div className="grid md:grid-cols-3 gap-4">
              {subjectData.map((subject, index) => (
                <motion.div
                  key={subject.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-6 h-6 rounded-full" style={{ backgroundColor: subject.color }} />
                        <div>
                          <h3 className="font-bold text-lg">{subject.name}</h3>
                          <p className="text-sm text-muted-foreground">Score: {subject.score}%</p>
                        </div>
                        <div className="ml-auto">
                          <Badge variant={subject.trend > 0 ? "default" : "secondary"} className="text-xs">
                            {subject.trend > 0 ? "+" : ""}
                            {subject.trend}%
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Accuracy</span>
                            <span className="font-medium">{subject.accuracy}%</span>
                          </div>
                          <Progress value={subject.accuracy} className="h-3" />
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Completion</span>
                            <span className="font-medium">
                              {subject.completed}/{subject.total}
                            </span>
                          </div>
                          <Progress value={(subject.completed / subject.total) * 100} className="h-3" />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Study Time</span>
                          <span className="font-medium">{subject.time}</span>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <p className="text-xs font-medium text-green-600 mb-1">Strengths:</p>
                            <div className="flex flex-wrap gap-1">
                              {subject.strongAreas.map((area, i) => (
                                <Badge key={i} variant="secondary" className="text-xs bg-green-100 text-green-700">
                                  {area}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-medium text-red-600 mb-1">Needs Work:</p>
                            <div className="flex flex-wrap gap-1">
                              {subject.weakAreas.map((area, i) => (
                                <Badge key={i} variant="secondary" className="text-xs bg-red-100 text-red-700">
                                  {area}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                            View Details
                          </Button>
                          <Button size="sm" className="flex-1 text-xs">
                            Practice Weak Areas
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Subject Performance Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Subject Performance Comparison</CardTitle>
                  <CardDescription>Accuracy and score analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={subjectData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" domain={[0, 100]} />
                      <YAxis type="category" dataKey="name" width={80} />
                      <Tooltip />
                      <Bar dataKey="accuracy" fill="#3b82f6" name="Accuracy %" />
                      <Bar dataKey="score" fill="#10b981" name="Score %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Radial Performance View</CardTitle>
                  <CardDescription>Visual performance representation</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={subjectData}>
                      <RadialBar
                        minAngle={15}
                        label={{ position: "insideStart", fill: "#fff", fontSize: 12 }}
                        dataKey="score"
                      />
                      <Legend />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Enhanced Topics Tab */}
          <TabsContent value="topics" className="space-y-6">
            {/* Subject Filter */}
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Chapter-wise Mastery Matrix</h3>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Chemistry">Chemistry</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Chapter Performance Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredChapters.map((chapter, index) => (
                <motion.div
                  key={`${chapter.subject}-${chapter.name}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-sm leading-tight">{chapter.name}</h4>
                        <div className="flex items-center gap-1">
                          {chapter.trend === "up" && <TrendingUp className="w-3 h-3 text-green-500" />}
                          {chapter.trend === "down" && <TrendingDown className="w-3 h-3 text-red-500" />}
                          {chapter.trend === "stable" && <div className="w-3 h-3 bg-gray-400 rounded-full" />}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">{chapter.subject}</span>
                          <Badge
                            variant={
                              chapter.difficulty === "Easy"
                                ? "secondary"
                                : chapter.difficulty === "Medium"
                                  ? "default"
                                  : "destructive"
                            }
                            className="text-xs"
                          >
                            {chapter.difficulty}
                          </Badge>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Mastery Level</span>
                            <span
                              className={`font-medium ${
                                chapter.mastery >= 80
                                  ? "text-green-600"
                                  : chapter.mastery >= 60
                                    ? "text-yellow-600"
                                    : "text-red-600"
                              }`}
                            >
                              {chapter.mastery}%
                            </span>
                          </div>
                          <Progress
                            value={chapter.mastery}
                            className={`h-3 ${
                              chapter.mastery >= 80
                                ? "[&>div]:bg-green-500"
                                : chapter.mastery >= 60
                                  ? "[&>div]:bg-yellow-500"
                                  : "[&>div]:bg-red-500"
                            }`}
                          />
                        </div>

                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Questions Solved</span>
                          <span>{chapter.questions}</span>
                        </div>

                        {chapter.mastery < 80 && (
                          <div className="pt-2">
                            <Button size="sm" variant="outline" className="w-full text-xs bg-transparent">
                              <Target className="w-3 h-3 mr-1" />
                              Focus Practice
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Topic Difficulty vs Performance Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Topic Difficulty vs Performance Analysis</CardTitle>
                <CardDescription>Identify focus zones and opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart data={difficultyPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      type="number"
                      dataKey="difficulty"
                      name="Difficulty"
                      domain={[40, 95]}
                      label={{ value: "Topic Difficulty", position: "insideBottom", offset: -10 }}
                    />
                    <YAxis
                      type="number"
                      dataKey="performance"
                      name="Performance"
                      domain={[50, 100]}
                      label={{ value: "Performance %", angle: -90, position: "insideLeft" }}
                    />
                    <Tooltip
                      cursor={{ strokeDasharray: "3 3" }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload
                          return (
                            <div className="bg-white p-3 border rounded-lg shadow-lg">
                              <p className="font-semibold">{data.topic}</p>
                              <p className="text-sm text-muted-foreground">{data.subject}</p>
                              <p className="text-sm">Performance: {data.performance}%</p>
                              <p className="text-sm">Difficulty: {data.difficulty}%</p>
                              <p className="text-sm">Questions: {data.questions}</p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Scatter dataKey="performance" fill="#3b82f6" />
                  </ScatterChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <p className="font-medium text-red-600">🎯 Focus Zone</p>
                    <p className="text-muted-foreground">High difficulty, Medium performance</p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="font-medium text-green-600">💡 Opportunity</p>
                    <p className="text-muted-foreground">Easy topics with low performance</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced AI Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            {/* AI Recommendations */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Brain className="w-6 h-6 text-purple-500" />
                Personalized AI Recommendations
              </h3>

              {aiInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className={`border-l-4 hover:shadow-lg transition-all duration-300 ${
                      insight.priority === "high"
                        ? "border-l-red-500 bg-red-50/50 dark:bg-red-950/10"
                        : insight.priority === "medium"
                          ? "border-l-yellow-500 bg-yellow-50/50 dark:bg-yellow-950/10"
                          : "border-l-green-500 bg-green-50/50 dark:bg-green-950/10"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div
                            className={`p-3 rounded-lg ${
                              insight.type === "urgent"
                                ? "bg-red-100 dark:bg-red-900/20"
                                : insight.type === "opportunity"
                                  ? "bg-yellow-100 dark:bg-yellow-900/20"
                                  : insight.type === "strength"
                                    ? "bg-green-100 dark:bg-green-900/20"
                                    : "bg-blue-100 dark:bg-blue-900/20"
                            }`}
                          >
                            {insight.type === "urgent" && <AlertTriangle className="w-6 h-6 text-red-600" />}
                            {insight.type === "opportunity" && <Lightbulb className="w-6 h-6 text-yellow-600" />}
                            {insight.type === "strength" && <Trophy className="w-6 h-6 text-green-600" />}
                            {insight.type === "competitive" && <Rocket className="w-6 h-6 text-blue-600" />}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-bold text-lg">{insight.title}</h4>
                              <Badge
                                variant={
                                  insight.priority === "high"
                                    ? "destructive"
                                    : insight.priority === "medium"
                                      ? "default"
                                      : "secondary"
                                }
                                className="text-xs"
                              >
                                {insight.priority} priority
                              </Badge>
                            </div>

                            <p className="text-muted-foreground mb-4">{insight.description}</p>

                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              <div className="flex items-center gap-2 text-sm">
                                <Brain className="w-4 h-4 text-purple-500" />
                                <span>AI Confidence: {insight.confidence}%</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Target className="w-4 h-4 text-blue-500" />
                                <span>Impact: {insight.impact}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Timer className="w-4 h-4 text-green-500" />
                                <span>Timeline: {insight.timeline}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <BookOpen className="w-4 h-4 text-indigo-500" />
                                <span>Resources: {insight.resources.length} available</span>
                              </div>
                            </div>

                            <div className="p-4 bg-muted/50 rounded-lg mb-4">
                              <p className="text-sm font-medium mb-1">📋 Recommended Action Plan:</p>
                              <p className="text-sm text-muted-foreground">{insight.action}</p>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              {insight.resources.map((resource, i) => (
                                <Badge key={i} variant="outline" className="text-xs">
                                  {resource}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Button size="sm" className="whitespace-nowrap">
                            Start Action
                          </Button>
                          <Button size="sm" variant="outline" className="whitespace-nowrap bg-transparent">
                            View Resources
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Predictive Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-blue-500" />
                  NEET 2026 Score Prediction
                </CardTitle>
                <CardDescription>AI-powered performance forecasting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Current Trajectory</h4>
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {predictiveAnalytics.currentTrajectory.min}-{predictiveAnalytics.currentTrajectory.max} marks
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Confidence: {predictiveAnalytics.currentTrajectory.confidence}%
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950/20">
                      <h4 className="font-semibold mb-2 text-green-800 dark:text-green-200">
                        With Recommended Actions
                      </h4>
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {predictiveAnalytics.withRecommendations.min}-{predictiveAnalytics.withRecommendations.max}{" "}
                        marks
                      </div>
                      <div className="text-sm text-green-600">
                        Confidence: {predictiveAnalytics.withRecommendations.confidence}%
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg bg-purple-50 dark:bg-purple-950/20">
                      <h4 className="font-semibold mb-2 text-purple-800 dark:text-purple-200">
                        Potential College Rank Range
                      </h4>
                      <div className="text-2xl font-bold text-purple-600">
                        {predictiveAnalytics.collegeRankRange.min}-{predictiveAnalytics.collegeRankRange.max}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-4">Improvement Timeline</h4>
                    <div className="space-y-3">
                      {predictiveAnalytics.improvementTimeline.map((phase, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{phase.period}</p>
                            <p className="text-xs text-muted-foreground">{phase.focus}</p>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {phase.impact}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <Button className="flex-1">
                    <Target className="w-4 h-4 mr-2" />
                    Get Detailed Action Plan
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Star className="w-4 h-4 mr-2" />
                    Set Custom Goals
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Learning Profile Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-500" />
                  Your Learning Profile
                </CardTitle>
                <CardDescription>AI-analyzed learning patterns and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Learning Style</h4>
                      <p className="text-blue-600">{learningProfile.style}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 border rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Peak Time</p>
                        <p className="font-semibold">{learningProfile.peakTime}</p>
                      </div>
                      <div className="p-3 border rounded-lg text-center">
                        <p className="text-sm text-muted-foreground">Attention Span</p>
                        <p className="font-semibold">{learningProfile.attentionSpan}</p>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Retention Rate</span>
                        <span className="text-lg font-bold text-green-600">{learningProfile.retentionRate}%</span>
                      </div>
                      <Progress value={learningProfile.retentionRate} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">After 24 hours</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Strengths Identified
                      </h4>
                      <div className="space-y-2">
                        {learningProfile.strengths.map((strength, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span>{strength}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-orange-600 mb-3 flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Growth Areas
                      </h4>
                      <div className="space-y-2">
                        {learningProfile.growthAreas.map((area, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <Target className="w-3 h-3 text-orange-500" />
                            <span>{area}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Brain className="w-4 h-4 mr-2" />
                    Optimize Study Plan
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Recommended Resources
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Peer Comparison Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-500" />
                  Competitive Peer Analysis
                </CardTitle>
                <CardDescription>How you compare with top NEET performers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Metric</th>
                        <th className="text-center py-2">You</th>
                        <th className="text-center py-2">Top 10%</th>
                        <th className="text-center py-2">Top 1%</th>
                        <th className="text-center py-2">Gap to Top 10%</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <tr className="border-b">
                        <td className="py-3 font-medium">Overall Score</td>
                        <td className="text-center py-3">{peerComparison.you.overall}%</td>
                        <td className="text-center py-3">{peerComparison.top10.overall}%</td>
                        <td className="text-center py-3">{peerComparison.top1.overall}%</td>
                        <td className="text-center py-3 text-red-600 font-medium">
                          +{peerComparison.top10.overall - peerComparison.you.overall}%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Physics</td>
                        <td className="text-center py-3">{peerComparison.you.physics}%</td>
                        <td className="text-center py-3">{peerComparison.top10.physics}%</td>
                        <td className="text-center py-3">{peerComparison.top1.physics}%</td>
                        <td className="text-center py-3 text-red-600 font-medium">
                          +{peerComparison.top10.physics - peerComparison.you.physics}%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Chemistry</td>
                        <td className="text-center py-3">{peerComparison.you.chemistry}%</td>
                        <td className="text-center py-3">{peerComparison.top10.chemistry}%</td>
                        <td className="text-center py-3">{peerComparison.top1.chemistry}%</td>
                        <td className="text-center py-3 text-red-600 font-medium">
                          +{peerComparison.top10.chemistry - peerComparison.you.chemistry}%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Biology</td>
                        <td className="text-center py-3">{peerComparison.you.biology}%</td>
                        <td className="text-center py-3">{peerComparison.top10.biology}%</td>
                        <td className="text-center py-3">{peerComparison.top1.biology}%</td>
                        <td className="text-center py-3 text-green-600 font-medium">
                          +{peerComparison.top10.biology - peerComparison.you.biology}%
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 font-medium">Speed (Q/min)</td>
                        <td className="text-center py-3">{peerComparison.you.speed}</td>
                        <td className="text-center py-3">{peerComparison.top10.speed}</td>
                        <td className="text-center py-3">{peerComparison.top1.speed}</td>
                        <td className="text-center py-3 text-red-600 font-medium">
                          +{peerComparison.top10.speed - peerComparison.you.speed}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 font-medium">Accuracy</td>
                        <td className="text-center py-3">{peerComparison.you.accuracy}%</td>
                        <td className="text-center py-3">{peerComparison.top10.accuracy}%</td>
                        <td className="text-center py-3">{peerComparison.top1.accuracy}%</td>
                        <td className="text-center py-3 text-red-600 font-medium">
                          +{peerComparison.top10.accuracy - peerComparison.you.accuracy}%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">🎯 To reach Top 10%</h4>
                    <p className="text-sm text-blue-600">Focus on Physics (+13%) and Speed (+0.4 Q/min)</p>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Your Advantage</h4>
                    <p className="text-sm text-green-600">Biology performance is close to top 10% level</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Detailed Comparison
                  </Button>
                  <Button className="flex-1">
                    <Rocket className="w-4 h-4 mr-2" />
                    Bridge the Gap Plan
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Smart Goals Dashboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-500" />
                  Smart Goals Dashboard
                </CardTitle>
                <CardDescription>Track your personalized NEET preparation goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {goals.map((goal, index) => (
                    <motion.div
                      key={goal.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="p-4 border rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{goal.title}</h4>
                        <Badge
                          variant={
                            goal.status === "on-track"
                              ? "default"
                              : goal.status === "needs-acceleration"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {goal.status === "on-track" && <CheckCircle className="w-3 h-3 mr-1" />}
                          {goal.status === "needs-acceleration" && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {goal.status === "behind" && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {goal.status.replace("-", " ")}
                        </Badge>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Progress</span>
                            <span className="font-medium">
                              {typeof goal.current === "number" && goal.current > 100
                                ? `#${goal.current} → #${goal.target}`
                                : `${goal.current}${typeof goal.current === "number" && goal.current <= 100 ? "%" : ""} → ${goal.target}${typeof goal.target === "number" && goal.target <= 100 ? "%" : ""}`}
                            </span>
                          </div>
                          <Progress
                            value={goal.progress}
                            className={`h-3 ${
                              goal.status === "on-track"
                                ? "[&>div]:bg-green-500"
                                : goal.status === "needs-acceleration"
                                  ? "[&>div]:bg-yellow-500"
                                  : "[&>div]:bg-red-500"
                            }`}
                          />
                        </div>

                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Timeline: {goal.timeline}</span>
                          <span>{goal.progress}% Complete</span>
                        </div>

                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 flex gap-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Target className="w-4 h-4 mr-2" />
                    Modify Goals
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Activity className="w-4 h-4 mr-2" />
                    Track Progress
                  </Button>
                  <Button className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Set Reminders
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Mobile Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="lg:hidden"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-2xl font-bold text-blue-600">82%</div>
                  <div className="text-sm text-muted-foreground">Current Score</div>
                  <div className="text-xs text-green-600 flex items-center justify-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +4%
                  </div>
                </Card>

                <Card className="p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-2xl font-bold text-yellow-600">#987</div>
                  <div className="text-sm text-muted-foreground">Global Rank</div>
                  <div className="text-xs text-green-600 flex items-center justify-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +302
                  </div>
                </Card>

                <Card className="p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-lg font-bold text-red-600">Rotational Motion</div>
                  <div className="text-sm text-muted-foreground">Weak Area</div>
                  <div className="text-xs text-red-600">54% - Needs Focus</div>
                </Card>

                <Card className="p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-2xl font-bold text-orange-600 flex items-center justify-center gap-1">
                    <Flame className="w-6 h-6" />
                    23
                  </div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                  <div className="text-xs text-orange-600">Keep Going! 🔥</div>
                </Card>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button size="sm" variant="outline" className="w-full bg-transparent">
                  <Target className="w-4 h-4 mr-2" />
                  Practice Weak Areas
                </Button>
                <Button size="sm" className="w-full">
                  <Rocket className="w-4 h-4 mr-2" />
                  Start Mock Test
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
