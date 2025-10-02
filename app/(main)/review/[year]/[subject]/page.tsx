"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  BookOpen,
  Clock,
  Target,
  CheckCircle2,
  Circle,
  AlertCircle,
  Star,
  ArrowRight,
  Eye,
  Brain,
  Lightbulb,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { getDetailedPaper } from "@/lib/supabase-api"

interface DetailedQuestion {
  id: number
  questionNumber: number
  title: string
  questionText: string
  subject: string
  topic: string
  difficulty: string
  estimatedTime: number
  isPremium: boolean
  options: Array<{
    text: string
    isCorrect: boolean
    analysis: string
  }>
  correctOption: number
}

export default function ReviewSubjectPage({
  params,
}: {
  params: { year: string; subject: string }
}) {
  const [questions, setQuestions] = useState<DetailedQuestion[]>([])
  const [filteredQuestions, setFilteredQuestions] = useState<DetailedQuestion[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTopic, setSelectedTopic] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [selectedType, setSelectedType] = useState("all")

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const questionData = await getDetailedPaper(params.year, params.subject)
        setQuestions(questionData)
        setFilteredQuestions(questionData)
      } catch (error) {
        console.error("Failed to load questions:", error)
      } finally {
        setLoading(false)
      }
    }

    loadQuestions()
  }, [params.year, params.subject])

  useEffect(() => {
    let filtered = questions

    if (searchQuery) {
      filtered = filtered.filter(
        (q) =>
          q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.questionText.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (selectedTopic !== "all") {
      filtered = filtered.filter((q) => q.topic.toLowerCase().includes(selectedTopic.toLowerCase()))
    }

    if (selectedDifficulty !== "all") {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty)
    }

    if (selectedType !== "all") {
      if (selectedType === "premium") {
        filtered = filtered.filter((q) => q.isPremium)
      } else if (selectedType === "free") {
        filtered = filtered.filter((q) => !q.isPremium)
      }
    }

    setFilteredQuestions(filtered)
  }, [questions, searchQuery, selectedTopic, selectedDifficulty, selectedType])

  const getUniqueTopics = () => {
    return Array.from(new Set(questions.map((q) => q.topic))).sort()
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return <Circle className="h-4 w-4 text-green-500" />
      case "medium":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case "hard":
        return <Target className="h-4 w-4 text-red-500" />
      default:
        return <Circle className="h-4 w-4 text-gray-500" />
    }
  }

  const stats = {
    totalQuestions: questions.length,
    easyQuestions: questions.filter((q) => q.difficulty === "Easy").length,
    mediumQuestions: questions.filter((q) => q.difficulty === "Medium").length,
    hardQuestions: questions.filter((q) => q.difficulty === "Hard").length,
    premiumQuestions: questions.filter((q) => q.isPremium).length,
    topics: getUniqueTopics().length,
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/2"></div>
          <div className="h-4 bg-muted rounded w-3/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-4xl font-bold capitalize">
            NEET {params.year} - {params.subject} Review
          </h1>
          <p className="text-muted-foreground text-lg">
            Detailed solutions and explanations for all {questions.length} questions
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold">{stats.totalQuestions}</div>
              <div className="text-sm text-muted-foreground">Total Questions</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Circle className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <div className="text-2xl font-bold">{stats.easyQuestions}</div>
              <div className="text-sm text-muted-foreground">Easy</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <AlertCircle className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
              <div className="text-2xl font-bold">{stats.mediumQuestions}</div>
              <div className="text-sm text-muted-foreground">Medium</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Target className="h-8 w-8 mx-auto mb-2 text-red-500" />
              <div className="text-2xl font-bold">{stats.hardQuestions}</div>
              <div className="text-sm text-muted-foreground">Hard</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
              <div className="text-2xl font-bold">{stats.premiumQuestions}</div>
              <div className="text-sm text-muted-foreground">Premium</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-4">
              <Brain className="h-8 w-8 mx-auto mb-2 text-orange-500" />
              <div className="text-2xl font-bold">{stats.topics}</div>
              <div className="text-sm text-muted-foreground">Topics</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search questions, topics, or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Select value={selectedTopic} onValueChange={setSelectedTopic}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              {getUniqueTopics().map((topic) => (
                <SelectItem key={topic} value={topic}>
                  {topic}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Questions Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{filteredQuestions.length} Questions Found</h2>
          <div className="text-sm text-muted-foreground">
            Showing {filteredQuestions.length} of {questions.length} questions
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No questions found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuestions.map((question) => (
              <div key={question.id}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            Q{question.questionNumber}
                          </Badge>
                          <Badge className={getDifficultyColor(question.difficulty)}>
                            {getDifficultyIcon(question.difficulty)}
                            <span className="ml-1">{question.difficulty}</span>
                          </Badge>
                          {question.isPremium && (
                            <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                              <Star className="h-3 w-3 mr-1" />
                              Premium
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                          {question.title}
                        </CardTitle>
                        <CardDescription className="mt-1 line-clamp-2">
                          {question.questionText.replace(/<[^>]*>/g, "")}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4 text-muted-foreground" />
                        <span>{question.topic}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{question.estimatedTime} min</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span>Option {question.correctOption} is correct</span>
                    </div>

                    <div className="pt-2">
                      <Button asChild className="w-full group">
                        <Link href={`/review/${params.year}/${params.subject}/${question.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Solution
                          <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Navigation */}
      {filteredQuestions.length > 0 && (
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Quick Navigation</h3>
                  <p className="text-muted-foreground">Jump to any question for detailed analysis and solutions</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button asChild variant="outline">
                    <Link href={`/review/${params.year}/${params.subject}/${filteredQuestions[0]?.id}`}>
                      <Lightbulb className="h-4 w-4 mr-2" />
                      Start from Q1
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link
                      href={`/review/${params.year}/${params.subject}/${filteredQuestions[Math.floor(Math.random() * filteredQuestions.length)]?.id}`}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Random Question
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
