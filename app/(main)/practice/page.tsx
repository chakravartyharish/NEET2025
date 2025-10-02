"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Clock,
  Target,
  TrendingUp,
  BookOpen,
  Brain,
  Zap,
  Trophy,
  Calendar,
  ChevronRight,
  Play,
} from "lucide-react"
import { motion } from "framer-motion"

const subjects = [
  {
    id: "physics",
    name: "Physics",
    icon: "⚡",
    color: "from-primary to-primary/80",
    textColor: "text-primary",
    topics: 15,
    completed: 8,
    accuracy: 82,
    timeSpent: "24h 15m",
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "⚗️",
    color: "from-secondary to-secondary/80",
    textColor: "text-secondary",
    topics: 18,
    completed: 12,
    accuracy: 78,
    timeSpent: "31h 22m",
  },
  {
    id: "botany",
    name: "Botany",
    icon: "🌱",
    color: "from-accent to-accent/80",
    textColor: "text-accent-foreground",
    topics: 12,
    completed: 7,
    accuracy: 85,
    timeSpent: "18h 45m",
  },
  {
    id: "zoology",
    name: "Zoology",
    icon: "🦋",
    color: "from-muted to-muted/80",
    textColor: "text-muted-foreground",
    topics: 14,
    completed: 9,
    accuracy: 80,
    timeSpent: "22h 10m",
  },
]

const topics = [
  {
    id: 1,
    name: "Mechanics",
    subject: "Physics",
    difficulty: "Medium",
    questions: 45,
    completed: 32,
    accuracy: 85,
    timeSpent: "2h 30m",
    lastAttempted: "2 days ago",
    status: "in-progress",
    priority: "high",
  },
  {
    id: 2,
    name: "Organic Chemistry",
    subject: "Chemistry",
    difficulty: "Hard",
    questions: 52,
    completed: 28,
    accuracy: 76,
    timeSpent: "3h 15m",
    lastAttempted: "1 day ago",
    status: "in-progress",
    priority: "medium",
  },
  {
    id: 3,
    name: "Plant Physiology",
    subject: "Botany",
    difficulty: "Medium",
    questions: 38,
    completed: 38,
    accuracy: 92,
    timeSpent: "2h 45m",
    lastAttempted: "3 days ago",
    status: "completed",
    priority: "low",
  },
  {
    id: 4,
    name: "Animal Kingdom",
    subject: "Zoology",
    difficulty: "Easy",
    questions: 42,
    completed: 25,
    accuracy: 88,
    timeSpent: "1h 50m",
    lastAttempted: "Today",
    status: "in-progress",
    priority: "high",
  },
  {
    id: 5,
    name: "Thermodynamics",
    subject: "Physics",
    difficulty: "Hard",
    questions: 35,
    completed: 0,
    accuracy: 0,
    timeSpent: "0m",
    lastAttempted: "Never",
    status: "not-started",
    priority: "medium",
  },
  {
    id: 6,
    name: "Coordination Compounds",
    subject: "Chemistry",
    difficulty: "Hard",
    questions: 29,
    completed: 15,
    accuracy: 73,
    timeSpent: "1h 25m",
    lastAttempted: "1 week ago",
    status: "in-progress",
    priority: "low",
  },
]

const aiRecommendations = [
  {
    topic: "Mechanics",
    subject: "Physics",
    reason: "Low accuracy in recent attempts",
    priority: "High",
    timeNeeded: "30 mins",
    type: "weak-area",
  },
  {
    topic: "Organic Chemistry",
    subject: "Chemistry",
    reason: "Consistent practice needed",
    priority: "Medium",
    timeNeeded: "45 mins",
    type: "regular",
  },
  {
    topic: "Thermodynamics",
    subject: "Physics",
    reason: "Not started yet, exam approaching",
    priority: "High",
    timeNeeded: "1 hour",
    type: "urgent",
  },
]

const stats = [
  {
    label: "Global Rank",
    value: "#2,847",
    change: "+142",
    icon: Trophy,
    color: "text-primary",
  },
  {
    label: "Accuracy Rate",
    value: "82.5%",
    change: "+2.3%",
    icon: Target,
    color: "text-primary",
  },
  {
    label: "Study Streak",
    value: "15 days",
    change: "+1",
    icon: Calendar,
    color: "text-primary",
  },
  {
    label: "Time Spent",
    value: "76h 32m",
    change: "+4h 15m",
    icon: Clock,
    color: "text-primary",
  },
]

export default function PracticePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [viewMode, setViewMode] = useState("subjects")
  const router = useRouter()

  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      const matchesSearch = topic.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesSubject = selectedSubject === "all" || topic.subject === selectedSubject
      const matchesDifficulty = selectedDifficulty === "all" || topic.difficulty === selectedDifficulty
      return matchesSearch && matchesSubject && matchesDifficulty
    })
  }, [searchQuery, selectedSubject, selectedDifficulty])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full text-sm font-medium">
            <Brain className="w-4 h-4" />
            AI-Powered Learning Hub
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
            Topic-wise Practice
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hone your skills by focusing on specific topics with AI-powered recommendations
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="relative overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className={`text-xs ${stat.color} flex items-center gap-1`}>
                        <TrendingUp className="w-3 h-3" />
                        {stat.change}
                      </p>
                    </div>
                    <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-2 border-dashed border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                AI Recommendations
              </CardTitle>
              <CardDescription>Personalized suggestions based on your performance and exam timeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {aiRecommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          rec.type === "urgent"
                            ? "bg-destructive"
                            : rec.type === "weak-area"
                              ? "bg-primary"
                              : "bg-accent"
                        }`}
                      />
                      <div>
                        <p className="font-medium">{rec.topic}</p>
                        <p className="text-sm text-muted-foreground">{rec.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={rec.priority === "High" ? "destructive" : "secondary"}>{rec.priority}</Badge>
                      <span className="text-sm text-muted-foreground">{rec.timeNeeded}</span>
                      <Button size="sm" onClick={() => router.push(`/practice/${rec.subject.toLowerCase()}`)}>
                        <Play className="w-4 h-4 mr-1" />
                        Start
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subjects</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Botany">Botany</SelectItem>
                    <SelectItem value="Zoology">Zoology</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* View Mode Tabs */}
        <Tabs value={viewMode} onValueChange={setViewMode}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="subjects">By Subjects</TabsTrigger>
            <TabsTrigger value="topics">By Topics</TabsTrigger>
          </TabsList>

          {/* Subjects View */}
          <TabsContent value="subjects">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {subjects.map((subject, index) => (
                <motion.div
                  key={subject.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <Card className="h-full overflow-hidden relative group cursor-pointer">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{subject.icon}</div>
                          <div>
                            <CardTitle className="text-xl">{subject.name}</CardTitle>
                            <CardDescription>
                              {subject.topics} topics • {subject.completed} completed
                            </CardDescription>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span>{Math.round((subject.completed / subject.topics) * 100)}%</span>
                        </div>
                        <Progress value={(subject.completed / subject.topics) * 100} className="h-2" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-primary" />
                          <span>Accuracy: {subject.accuracy}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>Time: {subject.timeSpent}</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4" size="sm" onClick={() => router.push(`/practice/${subject.id}`)}>
                        Continue Practice
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* Topics View */}
          <TabsContent value="topics">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {filteredTopics.map((topic, index) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                >
                  <Card className="hover:shadow-md transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div
                            className={`w-12 h-12 rounded-lg bg-gradient-to-br ${
                              topic.subject === "Physics"
                                ? "from-primary to-primary/80"
                                : topic.subject === "Chemistry"
                                  ? "from-secondary to-secondary/80"
                                  : topic.subject === "Botany"
                                    ? "from-accent to-accent/80"
                                    : "from-muted to-muted/80"
                            } flex items-center justify-center text-primary-foreground font-bold text-lg`}
                          >
                            {topic.subject === "Physics"
                              ? "⚡"
                              : topic.subject === "Chemistry"
                                ? "⚗️"
                                : topic.subject === "Botany"
                                  ? "🌱"
                                  : "🦋"}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-lg">{topic.name}</h3>
                              <Badge variant="outline" className="text-xs">
                                {topic.subject}
                              </Badge>
                              <Badge
                                variant={
                                  topic.difficulty === "Easy"
                                    ? "secondary"
                                    : topic.difficulty === "Medium"
                                      ? "default"
                                      : "destructive"
                                }
                              >
                                {topic.difficulty}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{topic.questions} questions</span>
                              <span>•</span>
                              <span>
                                {topic.completed}/{topic.questions} completed
                              </span>
                              <span>•</span>
                              <span>Last: {topic.lastAttempted}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right space-y-1">
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4 text-primary" />
                              <span className="font-medium">{topic.accuracy}%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-primary" />
                              <span className="text-sm text-muted-foreground">{topic.timeSpent}</span>
                            </div>
                          </div>
                          <div className="w-16">
                            <Progress value={(topic.completed / topic.questions) * 100} className="h-2 w-full" />
                            <span className="text-xs text-muted-foreground mt-1 block text-center">
                              {Math.round((topic.completed / topic.questions) * 100)}%
                            </span>
                          </div>
                          <Button
                            size="sm"
                            variant={topic.status === "completed" ? "outline" : "default"}
                            onClick={() => router.push(`/practice/${topic.subject.toLowerCase()}/${topic.id}`)}
                          >
                            {topic.status === "completed"
                              ? "Review"
                              : topic.status === "not-started"
                                ? "Start"
                                : "Continue"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              {filteredTopics.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No topics found</h3>
                    <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
