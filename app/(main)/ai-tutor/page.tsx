"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  Send,
  Mic,
  Camera,
  Settings,
  BookOpen,
  Target,
  TrendingUp,
  Sparkles,
  User,
  Bot,
  Atom,
  FlaskConical,
  Dna,
  CheckCircle2,
  Lightbulb,
  Share2,
  ThumbsUp,
  Zap,
  Eye,
  Calendar,
  Volume2,
  Download,
  Users,
  Trophy,
  Clock,
  Star,
  MessageCircle,
  HelpCircle,
  Flame,
  BarChart3,
  Headphones,
  Globe,
  Wifi,
  WifiOff,
  Plus,
  Search,
  Shuffle,
  BookmarkPlus,
} from "lucide-react"
import { toast } from "react-hot-toast"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  type?: "text" | "question" | "explanation" | "solution" | "encouragement" | "insight"
  metadata?: {
    subject?: string
    difficulty?: string
    topic?: string
    confidence?: number
    ncertRef?: string
    relatedQuestions?: string[]
    visualAids?: boolean
    memoryTrick?: string
  }
}

interface StudySession {
  duration: number
  questionsSolved: number
  streak: number
  nextGoal: number
  todayProgress: {
    physics: number
    chemistry: number
    biology: number
  }
}

interface LearningProfile {
  name: string
  learningStyle: string
  preferredMode: string
  optimalSessionLength: string
  bestPerformanceTime: string
  currentLevel: {
    physics: number
    chemistry: number
    biology: number
  }
  weakAreas: string[]
  strongAreas: string[]
}

export default function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Namaste! I'm Dr. NEET Buddy, your AI NEET mentor. Ready to crack some challenging questions together? 🎯\n\nI can help you with:\n• Step-by-step problem solving\n• Concept explanations with diagrams\n• Memory tricks and mnemonics\n• Personalized practice questions\n• NCERT references and shortcuts\n\nWhat would you like to learn today?",
      timestamp: new Date(),
      type: "text",
      metadata: { confidence: 100 },
    },
  ])

  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [currentSubject, setCurrentSubject] = useState<string>("all")
  const [explanationMode, setExplanationMode] = useState<string>("detailed")
  const [isListening, setIsListening] = useState(false)
  const [isOfflineMode, setIsOfflineMode] = useState(false)
  const [activeTab, setActiveTab] = useState("chat")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [studySession] = useState<StudySession>({
    duration: 45,
    questionsSolved: 23,
    streak: 12,
    nextGoal: 50,
    todayProgress: {
      physics: 65,
      chemistry: 78,
      biology: 82,
    },
  })

  const [learningProfile] = useState<LearningProfile>({
    name: "Student",
    learningStyle: "Visual + Analytical learner",
    preferredMode: "Step-by-step + Diagrams",
    optimalSessionLength: "45-60 minutes",
    bestPerformanceTime: "6-8 PM",
    currentLevel: {
      physics: 80,
      chemistry: 60,
      biology: 70,
    },
    weakAreas: ["Organic Mechanisms", "Rotational Motion", "Plant Physiology"],
    strongAreas: ["Inorganic Chemistry", "Human Physiology", "Optics"],
  })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
      type: "text",
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    try {
      const response = await fetch("/api/grok", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: inputMessage }),
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch Grok: ${response.status} ${response.statusText}`)
      }

      const { text } = await response.json()

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: text,
        timestamp: new Date(),
        type: "explanation",
        metadata: {
          confidence: 90,
        },
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error: any) {
      console.error("Error fetching Grok:", error)
      toast.error(error.message || "Failed to get response from Grok")
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I am having trouble connecting to Grok. Please try again later.",
        timestamp: new Date(),
        type: "explanation",
        metadata: {
          confidence: 50,
        },
      }
      setMessages((prev) => [...prev, aiMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickActions = [
    { icon: Camera, label: "Photo Question", action: () => console.log("Photo capture") },
    { icon: Mic, label: "Voice Ask", action: () => setIsListening(!isListening) },
    { icon: Zap, label: "Quick Practice", action: () => console.log("Quick practice") },
    { icon: Search, label: "Search Topics", action: () => console.log("Search topics") },
    { icon: BarChart3, label: "My Progress", action: () => setActiveTab("progress") },
    { icon: BookOpen, label: "NCERT Mode", action: () => setExplanationMode("ncert") },
  ]

  const subjectSpecialists = [
    {
      subject: "Physics",
      icon: Atom,
      color: "from-blue-500 to-cyan-500",
      description:
        "I'm specialized in making Physics concepts crystal clear! Ask me about mechanics, optics, or any numerical problems.",
      expertise: [
        "Numerical problem solving with shortcuts",
        "Concept visualization with diagrams",
        "Formula derivations and applications",
        "Common mistake identification",
      ],
      actions: ["Practice Numericals", "Concept Clarity", "Formula Bank"],
    },
    {
      subject: "Chemistry",
      icon: FlaskConical,
      color: "from-red-500 to-orange-500",
      description: "Chemistry के reactions और mechanisms को समझना मेरी speciality है! Let's make chemistry fun!",
      expertise: [
        "Organic reaction mechanisms",
        "Inorganic compound properties",
        "Physical chemistry calculations",
        "Chemical bonding visualizations",
      ],
      actions: ["Reaction Practice", "Mechanism Builder", "Periodic Table"],
    },
    {
      subject: "Biology",
      icon: Dna,
      color: "from-green-500 to-emerald-500",
      description: "Biology facts और diagrams याद रखना है? I'll teach you amazing memory techniques and visualization!",
      expertise: [
        "Diagram interpretation and labeling",
        "Physiological processes step-by-step",
        "Memory techniques for classifications",
        "NCERT fact-based question practice",
      ],
      actions: ["Diagram Practice", "Memory Palace", "Process Animation"],
    },
  ]

  const explanationModes = [
    { id: "detailed", label: "Detailed Mode", description: "Complete step-by-step", icon: BookOpen },
    { id: "quick", label: "Quick Mode", description: "Summary + key points", icon: Zap },
    { id: "visual", label: "Visual Mode", description: "Diagrams + animations", icon: Eye },
    { id: "voice", label: "Voice Mode", description: "Audio explanations", icon: Volume2 },
    { id: "ncert", label: "NCERT Mode", description: "Textbook references", icon: BookOpen },
    { id: "exam", label: "Exam Mode", description: "NEET-specific tricks", icon: Target },
    { id: "hindi", label: "Hindi Mode", description: "हिंदी में explanation", icon: Globe },
    { id: "english", label: "English Mode", description: "English explanations", icon: Globe },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="relative"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </div>
              </motion.div>
              <div className="text-left">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Dr. NEET Buddy
                </h1>
                <p className="text-muted-foreground">Your AI NEET Mentor • Available 24/7</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  Help
                </Button>
              </div>
            </div>

            {/* Session Stats */}
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Today's Session: {studySession.duration} min</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Questions Solved: {studySession.questionsSolved}</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-orange-500" />
                <span>Your Streak: {studySession.streak} days</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-blue-500" />
                <span>Next Goal: {studySession.nextGoal} questions</span>
              </div>
            </div>

            {/* Network Status */}
            <div className="flex items-center justify-center gap-2 mb-4">
              {isOfflineMode ? (
                <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                  <WifiOff className="h-3 w-3 mr-1" />
                  Offline Mode Active
                </Badge>
              ) : (
                <Badge className="bg-green-100 text-green-700">
                  <Wifi className="h-3 w-3 mr-1" />
                  Online & Synced
                </Badge>
              )}
            </div>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="chat" className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="specialists" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                Specialists
              </TabsTrigger>
              <TabsTrigger value="progress" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Progress
              </TabsTrigger>
              <TabsTrigger value="practice" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Practice
              </TabsTrigger>
              <TabsTrigger value="groups" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Groups
              </TabsTrigger>
            </TabsList>

            {/* Chat Tab */}
            <TabsContent value="chat" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Quick Actions Sidebar */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="lg:col-span-1 space-y-4"
                >
                  {/* Quick Actions */}
                  <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Zap className="h-5 w-5 text-yellow-600" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {quickActions.map((action, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="w-full justify-start bg-transparent"
                          onClick={action.action}
                        >
                          <action.icon className="h-4 w-4 mr-2" />
                          {action.label}
                        </Button>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Explanation Modes */}
                  <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Settings className="h-5 w-5 text-purple-600" />
                        Explanation Modes
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        {explanationModes.map((mode) => (
                          <Button
                            key={mode.id}
                            variant={explanationMode === mode.id ? "default" : "outline"}
                            size="sm"
                            className="text-xs p-2 h-auto flex flex-col items-center gap-1"
                            onClick={() => setExplanationMode(mode.id)}
                          >
                            <mode.icon className="h-3 w-3" />
                            <span>{mode.label}</span>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Today's Progress */}
                  <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Today's Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-1">
                            <Atom className="h-3 w-3 text-blue-500" />
                            Physics
                          </span>
                          <span>{studySession.todayProgress.physics}%</span>
                        </div>
                        <Progress value={studySession.todayProgress.physics} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-1">
                            <FlaskConical className="h-3 w-3 text-red-500" />
                            Chemistry
                          </span>
                          <span>{studySession.todayProgress.chemistry}%</span>
                        </div>
                        <Progress value={studySession.todayProgress.chemistry} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-1">
                            <Dna className="h-3 w-3 text-green-500" />
                            Biology
                          </span>
                          <span>{studySession.todayProgress.biology}%</span>
                        </div>
                        <Progress value={studySession.todayProgress.biology} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Main Chat Interface */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="lg:col-span-3"
                >
                  <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20 h-[70vh] flex flex-col">
                    {/* Chat Header */}
                    <CardHeader className="border-b border-white/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="bg-gradient-to-r from-purple-500 to-pink-500">
                            <AvatarFallback className="text-white">
                              <Brain className="h-5 w-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-lg">Dr. NEET Buddy</CardTitle>
                            <CardDescription>Ready to help you crack NEET • Mode: {explanationMode}</CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-500">
                            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                            Active
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>

                    {/* Messages Area */}
                    <ScrollArea className="flex-1 p-4">
                      <div className="space-y-4">
                        <AnimatePresence>
                          {messages.map((message) => (
                            <motion.div
                              key={message.id}
                              initial={{ opacity: 0, y: 20, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: 0.3 }}
                              className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                            >
                              <Avatar
                                className={
                                  message.role === "user"
                                    ? "bg-blue-500"
                                    : "bg-gradient-to-r from-purple-500 to-pink-500"
                                }
                              >
                                <AvatarFallback className="text-white">
                                  {message.role === "user" ? (
                                    <User className="h-4 w-4" />
                                  ) : (
                                    <Brain className="h-4 w-4" />
                                  )}
                                </AvatarFallback>
                              </Avatar>

                              <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                                <div
                                  className={`p-4 rounded-xl ${
                                    message.role === "user"
                                      ? "bg-blue-500 text-white ml-auto"
                                      : "bg-white dark:bg-gray-800 border border-white/20"
                                  }`}
                                >
                                  <p className="whitespace-pre-wrap">{message.content}</p>

                                  {/* AI Message Enhancements */}
                                  {message.role === "assistant" && message.metadata && (
                                    <div className="mt-3 space-y-2">
                                      {message.metadata.ncertRef && (
                                        <div className="flex items-center gap-2 text-xs bg-blue-50 dark:bg-blue-900/20 p-2 rounded">
                                          <BookOpen className="h-3 w-3 text-blue-500" />
                                          <span>NCERT Reference: {message.metadata.ncertRef}</span>
                                        </div>
                                      )}

                                      {message.metadata.memoryTrick && (
                                        <div className="flex items-center gap-2 text-xs bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded">
                                          <Lightbulb className="h-3 w-3 text-yellow-500" />
                                          <span>Memory Trick: {message.metadata.memoryTrick}</span>
                                        </div>
                                      )}

                                      {message.metadata.relatedQuestions && (
                                        <div className="flex flex-wrap gap-1 mt-2">
                                          <Button variant="outline" size="sm" className="h-6 text-xs bg-transparent">
                                            View Related Questions
                                          </Button>
                                          <Button variant="outline" size="sm" className="h-6 text-xs bg-transparent">
                                            Practice Similar
                                          </Button>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>

                                <div
                                  className={`flex items-center gap-2 mt-2 text-xs text-muted-foreground ${message.role === "user" ? "justify-end" : ""}`}
                                >
                                  <span>{message.timestamp.toLocaleTimeString()}</span>
                                  {message.metadata && (
                                    <>
                                      {message.metadata.subject && (
                                        <Badge variant="outline" className="text-xs">
                                          {message.metadata.subject}
                                        </Badge>
                                      )}
                                      {message.metadata.confidence && (
                                        <span className="flex items-center gap-1">
                                          <Target className="h-3 w-3" />
                                          {message.metadata.confidence}%
                                        </span>
                                      )}
                                    </>
                                  )}
                                  {message.role === "assistant" && (
                                    <div className="flex items-center gap-1">
                                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                        <ThumbsUp className="h-3 w-3" />
                                      </Button>
                                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                        <Share2 className="h-3 w-3" />
                                      </Button>
                                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                        <BookmarkPlus className="h-3 w-3" />
                                      </Button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        {/* Typing Indicator */}
                        <AnimatePresence>
                          {isTyping && (
                            <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              className="flex gap-3"
                            >
                              <Avatar className="bg-gradient-to-r from-purple-500 to-pink-500">
                                <AvatarFallback className="text-white">
                                  <Brain className="h-4 w-4" />
                                </AvatarFallback>
                              </Avatar>
                              <div className="bg-white dark:bg-gray-800 border border-white/20 p-4 rounded-xl">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                  <Sparkles className="h-3 w-3 animate-pulse" />
                                  <span>Dr. NEET Buddy is thinking...</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-75"></div>
                                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-150"></div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div ref={messagesEndRef} />
                      </div>
                    </ScrollArea>

                    {/* Input Area */}
                    <div className="border-t border-white/20 p-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="shrink-0 bg-transparent"
                          onClick={() => console.log("Photo capture")}
                        >
                          <Camera className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className={`shrink-0 ${isListening ? "bg-red-100 text-red-600" : ""}`}
                          onClick={() => setIsListening(!isListening)}
                        >
                          <Mic className="h-4 w-4" />
                        </Button>
                        <div className="flex-1 relative">
                          <Input
                            placeholder="Ask me anything about Physics, Chemistry, or Biology..."
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="pr-12 bg-white/50 dark:bg-gray-900/50 border-white/30"
                            disabled={isTyping}
                          />
                        </div>
                        <Button
                          onClick={handleSendMessage}
                          disabled={!inputMessage.trim() || isTyping}
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shrink-0"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Suggested Questions */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {[
                          "Explain SN1 vs SN2 reactions",
                          "Solve kinematics problem",
                          "Photosynthesis mechanism",
                          "Organic nomenclature rules",
                          "Newton's laws with examples",
                          "Human heart structure",
                        ].map((suggestion) => (
                          <Badge
                            key={suggestion}
                            variant="outline"
                            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs"
                            onClick={() => setInputMessage(suggestion)}
                          >
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            {/* Subject Specialists Tab */}
            <TabsContent value="specialists" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {subjectSpecialists.map((specialist, index) => (
                  <motion.div
                    key={specialist.subject}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20 h-full">
                      <CardHeader>
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className={`w-12 h-12 bg-gradient-to-r ${specialist.color} rounded-full flex items-center justify-center`}
                          >
                            <specialist.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{specialist.subject} AI Specialist</CardTitle>
                          </div>
                        </div>
                        <CardDescription className="text-sm leading-relaxed">{specialist.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" />
                            Expert in:
                          </h4>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {specialist.expertise.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="h-3 w-3 text-green-500 mt-0.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {specialist.actions.map((action, idx) => (
                            <Button key={idx} variant="outline" size="sm" className="text-xs bg-transparent">
                              {action}
                            </Button>
                          ))}
                        </div>
                        <Button className={`w-full bg-gradient-to-r ${specialist.color} text-white`}>
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Chat with {specialist.subject} AI
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Progress Tab */}
            <TabsContent value="progress" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Learning Profile */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-purple-600" />
                      Personalized Learning Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium">Learning Style:</span>
                        <p className="text-sm text-muted-foreground">{learningProfile.learningStyle}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium">Preferred Explanation:</span>
                        <p className="text-sm text-muted-foreground">{learningProfile.preferredMode}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium">Optimal Session Length:</span>
                        <p className="text-sm text-muted-foreground">{learningProfile.optimalSessionLength}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium">Best Performance Time:</span>
                        <p className="text-sm text-muted-foreground">{learningProfile.bestPerformanceTime}</p>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-semibold mb-3">Current Difficulty Level:</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="flex items-center gap-1">
                              <Atom className="h-3 w-3 text-blue-500" />
                              Physics
                            </span>
                            <span>{learningProfile.currentLevel.physics}% (Advanced)</span>
                          </div>
                          <Progress value={learningProfile.currentLevel.physics} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="flex items-center gap-1">
                              <FlaskConical className="h-3 w-3 text-red-500" />
                              Chemistry
                            </span>
                            <span>{learningProfile.currentLevel.chemistry}% (Intermediate)</span>
                          </div>
                          <Progress value={learningProfile.currentLevel.chemistry} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="flex items-center gap-1">
                              <Dna className="h-3 w-3 text-green-500" />
                              Biology
                            </span>
                            <span>{learningProfile.currentLevel.biology}% (Intermediate+)</span>
                          </div>
                          <Progress value={learningProfile.currentLevel.biology} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        View Analytics
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Settings className="h-4 w-4 mr-2" />
                        Adjust Preferences
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Insights */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-purple-600" />
                      AI Learning Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Current Focus Areas:</h4>
                      <div className="space-y-2">
                        {learningProfile.weakAreas.map((area, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm">{area}</span>
                            <Badge variant="outline" className="text-xs">
                              {index === 0 ? "High" : index === 1 ? "Medium" : "Low"} Priority
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">AI Recommendations:</h4>
                      <p className="text-sm text-green-600 dark:text-green-400">
                        "Based on your recent performance, I suggest spending 30 min on SN1/SN2 reactions today. You're
                        close to mastering this topic! 🎯"
                      </p>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Start Recommended Study
                        </Button>
                        <Button variant="outline" size="sm">
                          Customize Plan
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <h4 className="font-semibold text-yellow-700 dark:text-yellow-300 mb-2">This Week's Progress:</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span>Questions Solved: 156 (+23 from last week)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-blue-500" />
                          <span>Accuracy Improved: +12% overall</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-purple-500" />
                          <span>Speed Enhanced: 15 seconds faster per question</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Motivational Section */}
              <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-200 dark:border-purple-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    AI Motivation Center
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-2">आपकी performance amazing है! Keep it up! 🌟</h3>
                    <p className="text-muted-foreground">You're in the top 15% of students this week!</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircle2 className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-semibold">Today's Achievement</h4>
                      <p className="text-sm text-muted-foreground">Solved 15 consecutive questions correctly</p>
                    </div>
                    <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <TrendingUp className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-semibold">Improvement</h4>
                      <p className="text-sm text-muted-foreground">Improved organic chemistry by 8%</p>
                    </div>
                    <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                      <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Zap className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-semibold">Speed Record</h4>
                      <p className="text-sm text-muted-foreground">Beat your best time by 30 seconds</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="mb-3">
                      <span className="text-sm text-muted-foreground">Encouragement Level:</span>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="ml-2 text-sm font-medium">(Excellent!)</span>
                      </div>
                    </div>
                    <p className="text-lg font-medium text-purple-600 dark:text-purple-400 mb-4">
                      "Your NEET dream is getting closer every day! 🎯"
                    </p>
                    <div className="flex justify-center gap-2">
                      <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Achievement
                      </Button>
                      <Button variant="outline">
                        <Target className="h-4 w-4 mr-2" />
                        Set New Challenge
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Practice Tab */}
            <TabsContent value="practice" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Question Generator */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-purple-600" />
                      AI Question Generator
                    </CardTitle>
                    <CardDescription>
                      I can create custom questions based on your weak areas and learning progress!
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3">Generate Questions:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm">
                          <Target className="h-4 w-4 mr-2" />
                          Based on Weak Topics
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trophy className="h-4 w-4 mr-2" />
                          Exam-like Difficulty
                        </Button>
                        <Button variant="outline" size="sm">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Specific Chapter
                        </Button>
                        <Button variant="outline" size="sm">
                          <Zap className="h-4 w-4 mr-2" />
                          Quick Practice
                        </Button>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Question Types:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="mcq" defaultChecked className="rounded" />
                          <label htmlFor="mcq" className="text-sm">
                            Multiple Choice Questions
                          </label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="numerical" defaultChecked className="rounded" />
                          <label htmlFor="numerical" className="text-sm">
                            Numerical Problems
                          </label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="assertion" className="rounded" />
                          <label htmlFor="assertion" className="text-sm">
                            Assertion-Reason
                          </label>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" id="diagram" className="rounded" />
                          <label htmlFor="diagram" className="text-sm">
                            Diagram-based
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Custom Test
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        <Shuffle className="h-4 w-4 mr-2" />
                        Random Practice
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Smart Study Planner */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      AI Study Planner
                    </CardTitle>
                    <CardDescription>Let me create the perfect study schedule for you!</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Based on your data:</h4>
                      <ul className="text-sm space-y-1 text-blue-600 dark:text-blue-400">
                        <li>• Available study time: 6 hours/day</li>
                        <li>• Peak performance: 6-8 PM</li>
                        <li>• Weak subjects: Organic Chemistry, Physics</li>
                        <li>• Learning style: Visual + Practice-heavy</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Today's AI-Generated Plan:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded">
                          <span className="text-sm">2:00-3:30 PM: Biology (Human Physiology)</span>
                          <Badge variant="outline" className="text-xs">
                            Normal
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-red-50 dark:bg-red-900/20 rounded">
                          <span className="text-sm">4:00-5:30 PM: Chemistry (Organic Mechanisms)</span>
                          <Badge variant="outline" className="text-xs">
                            Focus
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                          <span className="text-sm">6:00-7:30 PM: Physics (Kinematics - Peak Time)</span>
                          <Badge className="text-xs bg-blue-500">Peak</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-purple-50 dark:bg-purple-900/20 rounded">
                          <span className="text-sm">8:00-8:30 PM: Quick Revision + Mock Test</span>
                          <Badge variant="outline" className="text-xs">
                            Review
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Accept Plan
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        <Settings className="h-4 w-4 mr-2" />
                        Modify
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Voice & Offline Features */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Voice AI Tutor */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Headphones className="h-5 w-5 text-green-600" />
                      Voice AI Tutor
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <Button
                        size="lg"
                        className={`w-32 h-32 rounded-full ${isListening ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-green-500 hover:bg-green-600"}`}
                        onClick={() => setIsListening(!isListening)}
                      >
                        <Mic className="h-8 w-8 text-white" />
                      </Button>
                      <p className="mt-3 text-sm text-muted-foreground">
                        {isListening ? "Listening... Tap to stop" : "Tap & Hold to Ask Question"}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Supported Languages:</h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• English (Indian accent optimized)</li>
                        <li>• Hindi (Hinglish supported)</li>
                        <li>• Regional pronunciations accepted</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Voice Features:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Question asking in voice</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Audio explanations available</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Formula pronunciation help</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Scientific term pronunciation</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Volume2 className="h-4 w-4 mr-2" />
                        Enable Voice Mode
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Offline AI Assistant */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <WifiOff className="h-5 w-5 text-orange-600" />
                      Offline AI Tutor
                    </CardTitle>
                    <CardDescription>
                      No internet? No problem! I have essential content cached for offline learning.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Available Offline:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">5,000+ solved questions with explanations</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Complete NCERT solutions</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Formula sheets & quick references</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Diagram collections</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Memory techniques library</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Sync when online:</h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• Progress tracking</li>
                        <li>• New AI insights</li>
                        <li>• Updated question bank</li>
                      </ul>
                    </div>

                    <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Storage Status:</span>
                        <Badge variant="outline" className="text-xs">
                          45 MB / 200 MB
                        </Badge>
                      </div>
                      <Progress value={22.5} className="h-2" />
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Download More
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Settings className="h-4 w-4 mr-2" />
                        Manage Storage
                      </Button>
                    </div>

                    <Button
                      onClick={() => setIsOfflineMode(!isOfflineMode)}
                      className={`w-full ${isOfflineMode ? "bg-orange-500 hover:bg-orange-600" : "bg-green-500 hover:bg-green-600"}`}
                    >
                      {isOfflineMode ? (
                        <>
                          <Wifi className="h-4 w-4 mr-2" />
                          Switch to Online Mode
                        </>
                      ) : (
                        <>
                          <WifiOff className="h-4 w-4 mr-2" />
                          Enable Offline Mode
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Study Groups Tab */}
            <TabsContent value="groups" className="space-y-6">
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-white/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    AI-Moderated Study Groups
                  </CardTitle>
                  <CardDescription>
                    Join collaborative learning sessions with AI-powered group activities
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Active Group */}
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-lg">Mumbai NEET 2026 Group</h3>
                      <Badge className="bg-green-500">47 members</Badge>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="bg-gradient-to-r from-purple-500 to-pink-500">
                          <AvatarFallback className="text-white">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 bg-white dark:bg-gray-800 p-3 rounded-lg">
                          <p className="text-sm">
                            <strong>AI Moderator:</strong> "Today's group challenge - Solve these 10 organic chemistry
                            questions together! 🧪"
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">73%</div>
                        <div className="text-sm text-muted-foreground">Average Accuracy</div>
                      </div>
                      <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">Priya</div>
                        <div className="text-sm text-muted-foreground">Top Performer (+15%)</div>
                      </div>
                      <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">Friday</div>
                        <div className="text-sm text-muted-foreground">Thermodynamics Goal</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">AI Facilitates:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span>Daily group challenges</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span>Peer learning suggestions</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span>Group progress tracking</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <span>Collaborative doubt solving</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Join Discussion
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        <Trophy className="h-4 w-4 mr-2" />
                        View Leaderboard
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        <HelpCircle className="h-4 w-4 mr-2" />
                        Ask Group
                      </Button>
                    </div>
                  </div>

                  {/* Available Groups */}
                  <div>
                    <h3 className="font-semibold mb-4">Available Study Groups</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { name: "Delhi NEET Aspirants 2026", members: 89, subject: "All Subjects", activity: "High" },
                        { name: "Chemistry Masters", members: 34, subject: "Chemistry", activity: "Medium" },
                        { name: "Physics Problem Solvers", members: 56, subject: "Physics", activity: "High" },
                        { name: "Biology Diagram Practice", members: 23, subject: "Biology", activity: "Low" },
                      ].map((group, index) => (
                        <Card key={index} className="bg-white/50 dark:bg-gray-800/50">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium">{group.name}</h4>
                              <Badge variant="outline">{group.members} members</Badge>
                            </div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm text-muted-foreground">{group.subject}</span>
                              <Badge
                                className={`text-xs ${
                                  group.activity === "High"
                                    ? "bg-green-500"
                                    : group.activity === "Medium"
                                      ? "bg-yellow-500"
                                      : "bg-gray-500"
                                }`}
                              >
                                {group.activity} Activity
                              </Badge>
                            </div>
                            <Button size="sm" className="w-full">
                              <Plus className="h-4 w-4 mr-2" />
                              Join Group
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
