"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Search,
  BookOpen,
  Clock,
  Target,
  Star,
  MoreHorizontal,
  Download,
  Archive,
  Trash2,
  Eye,
  Edit,
  Tag,
  Calendar,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Settings,
  Play,
  Users,
  Zap,
  Brain,
  BarChart3,
  Plus,
  Share,
  FileText,
  RefreshCw,
  ChevronRight,
  MessageSquare,
  Flag,
  Circle,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// Enhanced bookmark data with NEET-specific structure
const bookmarkedQuestions = [
  {
    id: 1,
    question: "A ball is thrown vertically upward with velocity 20 m/s. Find maximum height reached.",
    subject: "Physics",
    chapter: "Motion in a Straight Line",
    topic: "Kinematics",
    difficulty: "Medium",
    year: "2023",
    paper: "NEET 2023",
    questionType: "Numerical",
    answer: "20 m",
    explanation: "Using v² = u² + 2as, at maximum height v = 0, u = 20 m/s, a = -10 m/s²",
    keyPoints: ["Kinematic equations", "Maximum height formula", "Acceleration due to gravity"],
    bookmarkType: "critical", // critical, important, practice
    accuracy: 45,
    attempts: 8,
    timeSpent: "25 minutes",
    avgTime: "2:30",
    lastReviewed: "2 days ago",
    notes: "Remember to use correct sign convention for acceleration",
    tags: ["kinematics", "projectile", "numerical", "frequently-asked"],
    bookmarkedDate: "2024-01-15",
    masteryLevel: "struggling", // mastered, practicing, struggling
    priority: "high",
    nextReview: "2024-01-18",
    studyGroupShared: true,
    offlineAvailable: true,
  },
  {
    id: 2,
    question: "What is the hybridization of carbon in benzene ring?",
    subject: "Chemistry",
    chapter: "Chemical Bonding and Molecular Structure",
    topic: "Hybridization",
    difficulty: "Easy",
    year: "2022",
    paper: "NEET 2022",
    questionType: "MCQ",
    answer: "sp² hybridization",
    explanation: "Each carbon in benzene is sp² hybridized with 120° bond angles",
    keyPoints: ["sp² hybridization", "Planar structure", "Delocalized π electrons"],
    bookmarkType: "important",
    accuracy: 88,
    attempts: 3,
    timeSpent: "8 minutes",
    avgTime: "1:45",
    lastReviewed: "1 day ago",
    notes: "Easy concept but frequently tested",
    tags: ["organic", "hybridization", "aromatic", "basic-concept"],
    bookmarkedDate: "2024-01-20",
    masteryLevel: "mastered",
    priority: "medium",
    nextReview: "2024-01-25",
    studyGroupShared: false,
    offlineAvailable: true,
  },
  {
    id: 3,
    question: "Which enzyme is responsible for DNA replication?",
    subject: "Biology",
    chapter: "Molecular Basis of Inheritance",
    topic: "DNA Replication",
    difficulty: "Medium",
    year: "2023",
    paper: "NEET 2023",
    questionType: "MCQ",
    answer: "DNA Polymerase",
    explanation: "DNA Polymerase synthesizes new DNA strands during replication",
    keyPoints: ["DNA Polymerase function", "5' to 3' synthesis", "Proofreading activity"],
    bookmarkType: "practice",
    accuracy: 72,
    attempts: 5,
    timeSpent: "15 minutes",
    avgTime: "2:00",
    lastReviewed: "3 days ago",
    notes: "Remember the direction of synthesis",
    tags: ["molecular-biology", "enzymes", "dna", "important"],
    bookmarkedDate: "2024-01-18",
    masteryLevel: "practicing",
    priority: "medium",
    nextReview: "2024-01-21",
    studyGroupShared: true,
    offlineAvailable: false,
  },
  {
    id: 4,
    question: "Calculate the pH of 0.1 M HCl solution.",
    subject: "Chemistry",
    chapter: "Equilibrium",
    topic: "Ionic Equilibrium",
    difficulty: "Easy",
    year: "2021",
    paper: "NEET 2021",
    questionType: "Numerical",
    answer: "pH = 1",
    explanation: "For strong acid HCl, [H⁺] = 0.1 M, pH = -log(0.1) = 1",
    keyPoints: ["Strong acid dissociation", "pH calculation", "Logarithmic scale"],
    bookmarkType: "critical",
    accuracy: 35,
    attempts: 12,
    timeSpent: "45 minutes",
    avgTime: "3:00",
    lastReviewed: "5 days ago",
    notes: "Confused with weak acid calculations",
    tags: ["physical-chemistry", "acids-bases", "numerical", "basic"],
    bookmarkedDate: "2024-01-12",
    masteryLevel: "struggling",
    priority: "high",
    nextReview: "2024-01-17",
    studyGroupShared: false,
    offlineAvailable: true,
  },
  {
    id: 5,
    question: "What is the function of mitochondria in cell?",
    subject: "Biology",
    chapter: "Cell: The Unit of Life",
    topic: "Cell Organelles",
    difficulty: "Easy",
    year: "2022",
    paper: "NEET 2022",
    questionType: "MCQ",
    answer: "ATP production (Powerhouse of cell)",
    explanation: "Mitochondria produce ATP through cellular respiration",
    keyPoints: ["ATP synthesis", "Cellular respiration", "Double membrane"],
    bookmarkType: "important",
    accuracy: 95,
    attempts: 2,
    timeSpent: "5 minutes",
    avgTime: "1:30",
    lastReviewed: "1 day ago",
    notes: "Basic but high-yield concept",
    tags: ["cell-biology", "organelles", "basic-concept", "high-yield"],
    bookmarkedDate: "2024-01-22",
    masteryLevel: "mastered",
    priority: "low",
    nextReview: "2024-01-30",
    studyGroupShared: true,
    offlineAvailable: true,
  },
]

// Smart collections data
const smartCollections = [
  {
    id: "hot-topics",
    name: "🔥 Hot Topics",
    description: "Most bookmarked this week",
    count: 23,
    color: "from-red-500 to-orange-500",
    questions: bookmarkedQuestions.slice(0, 3),
  },
  {
    id: "weak-areas",
    name: "⚠️ Weak Areas",
    description: "Your lowest scoring topics",
    count: 18,
    color: "from-red-600 to-red-400",
    questions: bookmarkedQuestions.filter((q) => q.masteryLevel === "struggling"),
  },
  {
    id: "quick-revision",
    name: "⚡ Quick Revision",
    description: "<2 min questions",
    count: 31,
    color: "from-yellow-500 to-amber-500",
    questions: bookmarkedQuestions.filter((q) => Number.parseInt(q.avgTime.split(":")[0]) < 2),
  },
  {
    id: "exam-essentials",
    name: "🎯 Exam Essentials",
    description: "High probability questions",
    count: 45,
    color: "from-green-500 to-emerald-500",
    questions: bookmarkedQuestions.filter((q) => q.bookmarkType === "important"),
  },
]

// Bookmark type configurations
const bookmarkTypeConfig = {
  critical: {
    color: "text-red-600",
    bg: "bg-red-50 dark:bg-red-950/20",
    icon: Circle,
    label: "Critical Mistakes",
    description: "Questions repeatedly answered incorrectly",
  },
  important: {
    color: "text-yellow-600",
    bg: "bg-yellow-50 dark:bg-yellow-950/20",
    icon: Star,
    label: "Important for Exam",
    description: "High-yield questions likely to appear in NEET",
  },
  practice: {
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950/20",
    icon: Flag,
    label: "Need More Practice",
    description: "Partially understood concepts",
  },
}

const masteryConfig = {
  mastered: { color: "text-green-600", bg: "bg-green-50 dark:bg-green-950/20", icon: CheckCircle2 },
  practicing: { color: "text-yellow-600", bg: "bg-yellow-50 dark:bg-yellow-950/20", icon: AlertCircle },
  struggling: { color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/20", icon: XCircle },
}

const subjectConfig = {
  Physics: { color: "from-blue-500 to-cyan-500", icon: "⚡", count: 89 },
  Chemistry: { color: "from-green-500 to-emerald-500", icon: "⚗️", count: 76 },
  Biology: { color: "from-purple-500 to-pink-500", icon: "🧬", count: 82 },
}

export default function BookmarksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [selectedBookmarkType, setSelectedBookmarkType] = useState("all")
  const [selectedMastery, setSelectedMastery] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [selectedQuestions, setSelectedQuestions] = useState<number[]>([])
  const [activeTab, setActiveTab] = useState("all")
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [practiceMode, setPracticeMode] = useState<string | null>(null)

  // Calculate statistics
  const stats = {
    total: bookmarkedQuestions.length,
    mastered: bookmarkedQuestions.filter((q) => q.masteryLevel === "mastered").length,
    practicing: bookmarkedQuestions.filter((q) => q.masteryLevel === "practicing").length,
    struggling: bookmarkedQuestions.filter((q) => q.masteryLevel === "struggling").length,
    critical: bookmarkedQuestions.filter((q) => q.bookmarkType === "critical").length,
    important: bookmarkedQuestions.filter((q) => q.bookmarkType === "important").length,
    practice: bookmarkedQuestions.filter((q) => q.bookmarkType === "practice").length,
    offlineReady: bookmarkedQuestions.filter((q) => q.offlineAvailable).length,
  }

  const filteredAndSortedQuestions = useMemo(() => {
    let filtered = bookmarkedQuestions.filter((question) => {
      const matchesSearch =
        question.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        question.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        question.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
        question.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesSubject = selectedSubject === "all" || question.subject === selectedSubject
      const matchesBookmarkType = selectedBookmarkType === "all" || question.bookmarkType === selectedBookmarkType
      const matchesMastery = selectedMastery === "all" || question.masteryLevel === selectedMastery
      const matchesDifficulty = selectedDifficulty === "all" || question.difficulty === selectedDifficulty

      return matchesSearch && matchesSubject && matchesBookmarkType && matchesMastery && matchesDifficulty
    })

    // Apply tab filter
    if (activeTab !== "all") {
      switch (activeTab) {
        case "critical":
          filtered = filtered.filter((q) => q.bookmarkType === "critical")
          break
        case "important":
          filtered = filtered.filter((q) => q.bookmarkType === "important")
          break
        case "practice":
          filtered = filtered.filter((q) => q.bookmarkType === "practice")
          break
        case "recent":
          filtered = filtered.filter((q) => {
            const bookmarkedDate = new Date(q.bookmarkedDate)
            const weekAgo = new Date()
            weekAgo.setDate(weekAgo.getDate() - 7)
            return bookmarkedDate >= weekAgo
          })
          break
      }
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.bookmarkedDate).getTime() - new Date(a.bookmarkedDate).getTime()
        case "accuracy":
          return b.accuracy - a.accuracy
        case "difficulty":
          const diffOrder = { Easy: 1, Medium: 2, Hard: 3 }
          return diffOrder[b.difficulty] - diffOrder[a.difficulty]
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          return priorityOrder[b.priority] - priorityOrder[a.priority]
        default:
          return 0
      }
    })

    return filtered
  }, [searchQuery, selectedSubject, selectedBookmarkType, selectedMastery, selectedDifficulty, sortBy, activeTab])

  const handleSelectQuestion = (questionId: number) => {
    setSelectedQuestions((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId],
    )
  }

  const handleSelectAll = () => {
    if (selectedQuestions.length === filteredAndSortedQuestions.length && filteredAndSortedQuestions.length > 0) {
      setSelectedQuestions([])
    } else {
      setSelectedQuestions(filteredAndSortedQuestions.map((q) => q.id))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                📚 My Bookmarks
              </h1>
              <p className="text-muted-foreground mt-1">Total: {stats.total} bookmarks | Last added: 2 hours ago</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Subject Stats */}
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(subjectConfig).map(([subject, config]) => (
              <div key={subject} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${config.color} flex items-center justify-center text-white text-lg`}
                >
                  {config.icon}
                </div>
                <div>
                  <p className="font-medium">{subject}</p>
                  <p className="text-sm text-muted-foreground">{config.count} questions</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Smart Collections */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h2 className="text-xl font-semibold mb-4">🧠 Smart Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {smartCollections.map((collection) => (
              <Card key={collection.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${collection.color} flex items-center justify-center text-white text-xl mb-3`}
                  >
                    {collection.name.charAt(0)}
                  </div>
                  <h3 className="font-semibold mb-1">{collection.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{collection.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{collection.count} questions</Badge>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-none lg:inline-flex">
              <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
              <TabsTrigger value="critical" className="text-red-600">
                🔴 Critical ({stats.critical})
              </TabsTrigger>
              <TabsTrigger value="important" className="text-yellow-600">
                ⭐ Important ({stats.important})
              </TabsTrigger>
              <TabsTrigger value="practice" className="text-blue-600">
                🏳️ Practice ({stats.practice})
              </TabsTrigger>
              <TabsTrigger value="recent">📅 Recent</TabsTrigger>
              <TabsTrigger value="analytics">📊 Analytics</TabsTrigger>
            </TabsList>

            {/* Search and Filters */}
            <div className="mt-4 space-y-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search questions, topics, chapters, or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subjects</SelectItem>
                      <SelectItem value="Physics">⚡ Physics</SelectItem>
                      <SelectItem value="Chemistry">⚗️ Chemistry</SelectItem>
                      <SelectItem value="Biology">🧬 Biology</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedMastery} onValueChange={setSelectedMastery}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Mastery" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="mastered">✅ Mastered</SelectItem>
                      <SelectItem value="practicing">🔄 Practicing</SelectItem>
                      <SelectItem value="struggling">❌ Struggling</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="priority">Priority</SelectItem>
                      <SelectItem value="accuracy">Accuracy</SelectItem>
                      <SelectItem value="difficulty">Difficulty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Quick Filter Tags */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Last 7 days
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  High difficulty
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Physics numericals
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Organic chemistry
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  Human physiology
                </Badge>
              </div>
            </div>

            {/* Bulk Actions */}
            <AnimatePresence>
              {selectedQuestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-medium text-blue-900 dark:text-blue-100">
                        {selectedQuestions.length} selected
                      </span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Play className="w-4 h-4 mr-2" />
                          Practice Selected
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText className="w-4 h-4 mr-2" />
                          Create Test
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => setSelectedQuestions([])}>
                      Clear Selection
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <TabsContent value="analytics" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Overview */}
                <Card>
                  <CardHeader>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Performance Overview
                    </h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Mastered</span>
                        <span className="text-sm font-medium text-green-600">{stats.mastered}</span>
                      </div>
                      <Progress value={(stats.mastered / stats.total) * 100} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Practicing</span>
                        <span className="text-sm font-medium text-yellow-600">{stats.practicing}</span>
                      </div>
                      <Progress value={(stats.practicing / stats.total) * 100} className="h-2" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Struggling</span>
                        <span className="text-sm font-medium text-red-600">{stats.struggling}</span>
                      </div>
                      <Progress value={(stats.struggling / stats.total) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Revision Planner */}
                <Card>
                  <CardHeader>
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Revision Planner
                    </h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                        <div>
                          <p className="font-medium text-red-900 dark:text-red-100">Critical ({stats.critical})</p>
                          <p className="text-sm text-red-700 dark:text-red-300">Review today</p>
                        </div>
                        <Button size="sm" variant="outline">
                          Start Review
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                        <div>
                          <p className="font-medium text-yellow-900 dark:text-yellow-100">
                            Important ({stats.important})
                          </p>
                          <p className="text-sm text-yellow-700 dark:text-yellow-300">Review in 3 days</p>
                        </div>
                        <Button size="sm" variant="outline">
                          Schedule
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <div>
                          <p className="font-medium text-blue-900 dark:text-blue-100">Practice ({stats.practice})</p>
                          <p className="text-sm text-blue-700 dark:text-blue-300">Review in 1 week</p>
                        </div>
                        <Button size="sm" variant="outline">
                          Plan
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Questions List */}
            <TabsContent value={activeTab} className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={
                      selectedQuestions.length === filteredAndSortedQuestions.length &&
                      filteredAndSortedQuestions.length > 0
                    }
                    onCheckedChange={handleSelectAll}
                  />
                  <span className="text-sm text-muted-foreground">
                    Select All ({filteredAndSortedQuestions.length} questions)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    <RefreshCw className="w-3 h-3 mr-1" />
                    {stats.offlineReady} offline ready
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {filteredAndSortedQuestions.map((question, index) => {
                    const bookmarkTypeInfo = bookmarkTypeConfig[question.bookmarkType]
                    const masteryInfo = masteryConfig[question.masteryLevel]
                    const subjectInfo = subjectConfig[question.subject]
                    const isSelected = selectedQuestions.includes(question.id)

                    return (
                      <motion.div
                        key={question.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        whileHover={{ y: -2, transition: { duration: 0.2 } }}
                      >
                        <Card
                          className={`hover:shadow-lg transition-all duration-300 ${isSelected ? "ring-2 ring-blue-500" : ""}`}
                        >
                          <CardContent className="p-6">
                            <div className="space-y-4">
                              {/* Header */}
                              <div className="flex items-start gap-4">
                                <Checkbox
                                  checked={isSelected}
                                  onCheckedChange={() => handleSelectQuestion(question.id)}
                                />
                                <div className="flex items-start gap-4 flex-1">
                                  <div
                                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${subjectInfo.color} flex items-center justify-center text-white text-xl relative`}
                                  >
                                    {subjectInfo.icon}
                                    <div
                                      className={`absolute -top-1 -right-1 w-5 h-5 rounded-full ${bookmarkTypeInfo.bg} flex items-center justify-center`}
                                    >
                                      <bookmarkTypeInfo.icon className={`w-3 h-3 ${bookmarkTypeInfo.color}`} />
                                    </div>
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                      <h3 className="text-lg font-semibold leading-tight pr-4">{question.question}</h3>
                                      <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                          <Button variant="ghost" size="sm">
                                            <MoreHorizontal className="w-4 h-4" />
                                          </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                          <DropdownMenuItem>
                                            <Eye className="w-4 h-4 mr-2" />
                                            View Solution
                                          </DropdownMenuItem>
                                          <DropdownMenuItem>
                                            <Edit className="w-4 h-4 mr-2" />
                                            Edit Notes
                                          </DropdownMenuItem>
                                          <DropdownMenuItem>
                                            <Tag className="w-4 h-4 mr-2" />
                                            Change Type
                                          </DropdownMenuItem>
                                          <DropdownMenuItem>
                                            <Share className="w-4 h-4 mr-2" />
                                            Share with Group
                                          </DropdownMenuItem>
                                          <DropdownMenuSeparator />
                                          <DropdownMenuItem>
                                            <Archive className="w-4 h-4 mr-2" />
                                            Archive
                                          </DropdownMenuItem>
                                          <DropdownMenuItem className="text-red-600">
                                            <Trash2 className="w-4 h-4 mr-2" />
                                            Remove
                                          </DropdownMenuItem>
                                        </DropdownMenuContent>
                                      </DropdownMenu>
                                    </div>

                                    {/* Metadata */}
                                    <div className="flex flex-wrap items-center gap-2 mb-3">
                                      <Badge variant="outline" className="text-xs">
                                        {question.subject}
                                      </Badge>
                                      <Badge variant="outline" className="text-xs">
                                        {question.chapter}
                                      </Badge>
                                      <Badge variant="outline" className="text-xs">
                                        {question.topic}
                                      </Badge>
                                      <Badge
                                        variant={
                                          question.difficulty === "Easy"
                                            ? "secondary"
                                            : question.difficulty === "Medium"
                                              ? "default"
                                              : "destructive"
                                        }
                                        className="text-xs"
                                      >
                                        {question.difficulty}
                                      </Badge>
                                      <Badge className={`text-xs ${masteryInfo.color} ${masteryInfo.bg}`}>
                                        <masteryInfo.icon className="w-3 h-3 mr-1" />
                                        {question.masteryLevel}
                                      </Badge>
                                      {question.studyGroupShared && (
                                        <Badge variant="outline" className="text-xs">
                                          <Users className="w-3 h-3 mr-1" />
                                          Shared
                                        </Badge>
                                      )}
                                      {question.offlineAvailable && (
                                        <Badge variant="outline" className="text-xs">
                                          <Download className="w-4 h-4 mr-1" />
                                          Offline
                                        </Badge>
                                      )}
                                    </div>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1 mb-3">
                                      {question.tags.map((tag) => (
                                        <Badge key={tag} variant="secondary" className="text-xs">
                                          #{tag}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Performance Stats */}
                              <div className="bg-muted/30 rounded-lg p-4">
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Target className="w-4 h-4 text-green-500" />
                                    <span>Accuracy: {question.accuracy}%</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4 text-blue-500" />
                                    <span>Attempts: {question.attempts}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-purple-500" />
                                    <span>Avg: {question.avgTime}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-500" />
                                    <span>Reviewed: {question.lastReviewed}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Personal Notes */}
                              {question.notes && (
                                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                                  <div className="flex items-start gap-2">
                                    <MessageSquare className="w-4 h-4 text-blue-600 mt-0.5" />
                                    <div>
                                      <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                                        Personal Notes:
                                      </p>
                                      <p className="text-sm text-blue-800 dark:text-blue-200">{question.notes}</p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Action Buttons */}
                              <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-2">
                                  <Button size="sm">
                                    <Play className="w-4 h-4 mr-2" />
                                    Practice Again
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Eye className="w-4 h-4 mr-2" />
                                    View Solution
                                  </Button>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <span>Next review: {question.nextReview}</span>
                                  {question.priority === "high" && (
                                    <Badge variant="destructive" className="text-xs">
                                      High Priority
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>

                {filteredAndSortedQuestions.length === 0 && (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-medium mb-2">No bookmarks found</h3>
                      <p className="text-muted-foreground mb-6">
                        {searchQuery ||
                        selectedSubject !== "all" ||
                        selectedBookmarkType !== "all" ||
                        selectedMastery !== "all"
                          ? "Try adjusting your search or filter criteria."
                          : "Start bookmarking questions to build your personal study library."}
                      </p>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Browse Questions
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Practice Mode Dialog */}
        <Dialog open={!!practiceMode} onOpenChange={() => setPracticeMode(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>🚀 Start Practice Session</DialogTitle>
              <DialogDescription>
                Selected bookmarks: {selectedQuestions.length}
                <br />
                Estimated time: {Math.ceil(selectedQuestions.length * 2.5)} minutes
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Button className="w-full" size="lg">
                <BookOpen className="w-4 h-4 mr-2" />
                Study Mode
                <span className="text-xs ml-2 opacity-75">Detailed explanations</span>
              </Button>
              <Button className="w-full bg-transparent" size="lg" variant="outline">
                <Zap className="w-4 h-4 mr-2" />
                Speed Mode
                <span className="text-xs ml-2 opacity-75">Quick practice</span>
              </Button>
              <Button className="w-full bg-transparent" size="lg" variant="outline">
                <Brain className="w-4 h-4 mr-2" />
                Random Mode
                <span className="text-xs ml-2 opacity-75">Mixed questions</span>
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Floating Action Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button size="lg" className="rounded-full shadow-lg">
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
