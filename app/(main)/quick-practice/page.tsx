"use client"

import Link from "next/link"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Timer,
  Zap,
  CheckCircle,
  XCircle,
  RotateCcw,
  Play,
  Pause,
  SkipForward,
  Award,
  Target,
  Clock,
  BookOpen,
  Brain,
  TrendingUp,
  Flame,
} from "lucide-react"

// Mock questions for quick practice
const mockQuestions = [
  {
    id: 1,
    subject: "Physics",
    topic: "Mechanics",
    question:
      "A ball is thrown vertically upward with an initial velocity of 20 m/s. What is the maximum height reached? (g = 10 m/s²)",
    options: ["10 m", "20 m", "30 m", "40 m"],
    correctAnswer: 1,
    explanation: "Using v² = u² - 2gh, at maximum height v = 0. So 0 = 400 - 2(10)h, h = 20 m",
    difficulty: "Medium",
    timeLimit: 90,
  },
  {
    id: 2,
    subject: "Chemistry",
    topic: "Organic Chemistry",
    question: "Which of the following is the IUPAC name for CH₃-CH₂-CH(CH₃)-CH₂-OH?",
    options: ["2-methylbutanol", "3-methylbutanol", "2-methylbutan-1-ol", "3-methylbutan-1-ol"],
    correctAnswer: 2,
    explanation: "The longest carbon chain has 4 carbons with OH at position 1, and CH₃ branch at position 3.",
    difficulty: "Easy",
    timeLimit: 60,
  },
  {
    id: 3,
    subject: "Biology",
    topic: "Cell Biology",
    question: "Which organelle is known as the 'powerhouse of the cell'?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Endoplasmic Reticulum"],
    correctAnswer: 1,
    explanation: "Mitochondria produce ATP through cellular respiration, providing energy for cellular processes.",
    difficulty: "Easy",
    timeLimit: 45,
  },
  {
    id: 4,
    subject: "Physics",
    topic: "Thermodynamics",
    question: "In an adiabatic process, which quantity remains constant?",
    options: ["Temperature", "Pressure", "Volume", "Entropy"],
    correctAnswer: 3,
    explanation: "In an adiabatic process, there is no heat exchange (Q = 0), so entropy remains constant.",
    difficulty: "Hard",
    timeLimit: 120,
  },
  {
    id: 5,
    subject: "Chemistry",
    topic: "Physical Chemistry",
    question: "What is the pH of a 0.01 M HCl solution?",
    options: ["1", "2", "12", "14"],
    correctAnswer: 1,
    explanation: "HCl is a strong acid, so [H⁺] = 0.01 M. pH = -log(0.01) = 2",
    difficulty: "Medium",
    timeLimit: 75,
  },
]

export default function QuickPracticePage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [answers, setAnswers] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(mockQuestions[0]?.timeLimit || 60)
  const [isActive, setIsActive] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    if (isActive && timeLeft > 0 && !showResult) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1)
      }, 1000)
    } else if (timeLeft === 0 && !showResult) {
      handleTimeUp()
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft, showResult])

  const startSession = () => {
    setIsActive(true)
    setCurrentQuestion(0)
    setAnswers([])
    setScore(0)
    setStreak(0)
    setSessionComplete(false)
    setTimeLeft(mockQuestions[0]?.timeLimit || 60)
  }

  const handleTimeUp = () => {
    setShowResult(true)
    setIsActive(false)
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = -1 // -1 indicates no answer
    setAnswers(newAnswers)
  }

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return

    const answerIndex = Number.parseInt(selectedAnswer)
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answerIndex
    setAnswers(newAnswers)

    const isCorrect = answerIndex === mockQuestions[currentQuestion].correctAnswer
    if (isCorrect) {
      setScore(score + 1)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }

    setShowResult(true)
    setIsActive(false)
  }

  const nextQuestion = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer("")
      setShowResult(false)
      setTimeLeft(mockQuestions[currentQuestion + 1]?.timeLimit || 60)
      setIsActive(true)
    } else {
      setSessionComplete(true)
      setIsActive(false)
    }
  }

  const resetSession = () => {
    setCurrentQuestion(0)
    setSelectedAnswer("")
    setAnswers([])
    setTimeLeft(mockQuestions[0]?.timeLimit || 60)
    setIsActive(false)
    setShowResult(false)
    setSessionComplete(false)
    setScore(0)
    setStreak(0)
  }

  const currentQ = mockQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100
  const accuracy = answers.length > 0 ? (score / answers.length) * 100 : 0

  if (sessionComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-2xl bg-gradient-to-r from-green-500 to-blue-600 text-white">
              <CardContent className="p-8 text-center">
                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 2, ease: "easeInOut" }}>
                  <Award className="h-20 w-20 mx-auto mb-6 text-yellow-300" />
                </motion.div>
                <h1 className="text-4xl font-bold mb-4">Session Complete! 🎉</h1>
                <p className="text-xl text-blue-100 mb-8">Great job on completing your quick practice session!</p>

                <div className="grid md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <Target className="h-8 w-8 mx-auto mb-2 text-yellow-300" />
                    <div className="text-2xl font-bold">
                      {score}/{mockQuestions.length}
                    </div>
                    <div className="text-sm text-blue-100">Correct Answers</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-300" />
                    <div className="text-2xl font-bold">{accuracy.toFixed(0)}%</div>
                    <div className="text-sm text-blue-100">Accuracy</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <Flame className="h-8 w-8 mx-auto mb-2 text-orange-300" />
                    <div className="text-2xl font-bold">{streak}</div>
                    <div className="text-sm text-blue-100">Best Streak</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-purple-300" />
                    <div className="text-2xl font-bold">
                      {Math.floor((mockQuestions.reduce((acc, q) => acc + q.timeLimit, 0) - timeLeft) / 60)}m
                    </div>
                    <div className="text-sm text-blue-100">Time Taken</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
                    onClick={resetSession}
                  >
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Practice Again
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                    asChild
                  >
                    <Link href="/performance">
                      <TrendingUp className="mr-2 h-5 w-5" />
                      View Analytics
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Detailed Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8"
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Question Review
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockQuestions.map((question, index) => {
                    const userAnswer = answers[index]
                    const isCorrect = userAnswer === question.correctAnswer
                    const wasSkipped = userAnswer === -1

                    return (
                      <div
                        key={question.id}
                        className={`p-4 rounded-lg border ${
                          isCorrect
                            ? "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
                            : wasSkipped
                              ? "bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800"
                              : "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{question.subject}</Badge>
                            <Badge variant="secondary">{question.difficulty}</Badge>
                          </div>
                          {isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : wasSkipped ? (
                            <Clock className="h-5 w-5 text-yellow-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <p className="font-medium mb-2">{question.question}</p>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          {question.options.map((option, optIndex) => (
                            <div
                              key={optIndex}
                              className={`p-2 rounded text-sm ${
                                optIndex === question.correctAnswer
                                  ? "bg-green-100 text-green-800 font-medium"
                                  : optIndex === userAnswer && userAnswer !== question.correctAnswer
                                    ? "bg-red-100 text-red-800"
                                    : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          <strong>Explanation:</strong> {question.explanation}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  if (!isActive && !showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Card className="border-0 shadow-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <CardContent className="p-8 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Zap className="h-20 w-20 mx-auto mb-6 text-yellow-300" />
                </motion.div>
                <h1 className="text-4xl font-bold mb-4">Quick Practice Session ⚡</h1>
                <p className="text-xl text-purple-100 mb-8">
                  Rapid-fire NEET questions to boost your speed and accuracy!
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <Timer className="h-8 w-8 mx-auto mb-2 text-orange-300" />
                    <div className="text-2xl font-bold">10 Minutes</div>
                    <div className="text-sm text-purple-100">Total Time</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <Target className="h-8 w-8 mx-auto mb-2 text-green-300" />
                    <div className="text-2xl font-bold">{mockQuestions.length}</div>
                    <div className="text-sm text-purple-100">Questions</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <Brain className="h-8 w-8 mx-auto mb-2 text-blue-300" />
                    <div className="text-2xl font-bold">Mixed</div>
                    <div className="text-sm text-purple-100">All Subjects</div>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 font-semibold"
                  onClick={startSession}
                >
                  <Play className="mr-2 h-5 w-5" />
                  Start Quick Practice
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8"
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>How Quick Practice Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-600 font-bold">1</span>
                    </div>
                    <h3 className="font-semibold mb-2">Timed Questions</h3>
                    <p className="text-sm text-muted-foreground">
                      Each question has a specific time limit based on difficulty
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-green-600 font-bold">2</span>
                    </div>
                    <h3 className="font-semibold mb-2">Instant Feedback</h3>
                    <p className="text-sm text-muted-foreground">Get immediate explanations for each answer</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-purple-600 font-bold">3</span>
                    </div>
                    <h3 className="font-semibold mb-2">Track Progress</h3>
                    <p className="text-sm text-muted-foreground">Monitor your speed and accuracy improvements</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    Question {currentQuestion + 1}/{mockQuestions.length}
                  </Badge>
                  <Badge variant="outline">{currentQ?.subject}</Badge>
                  <Badge variant="secondary">{currentQ?.difficulty}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-orange-500" />
                  <span
                    className={`font-mono text-lg font-bold ${timeLeft <= 10 ? "text-red-500" : "text-orange-500"}`}
                  >
                    {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
                  </span>
                </div>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>Progress: {progress.toFixed(0)}%</span>
                <span>
                  Score: {score}/{answers.length}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-0 shadow-lg mb-6">
              <CardHeader>
                <CardTitle className="text-xl">{currentQ?.question}</CardTitle>
                <p className="text-sm text-muted-foreground">Topic: {currentQ?.topic}</p>
              </CardHeader>
              <CardContent>
                {!showResult ? (
                  <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3">
                    {currentQ?.options.map((option, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                        className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                          {option}
                        </Label>
                      </motion.div>
                    ))}
                  </RadioGroup>
                ) : (
                  <div className="space-y-4">
                    <div className="grid gap-3">
                      {currentQ?.options.map((option, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border ${
                            index === currentQ.correctAnswer
                              ? "bg-green-100 border-green-300 text-green-800 font-medium"
                              : index === Number.parseInt(selectedAnswer) &&
                                  Number.parseInt(selectedAnswer) !== currentQ.correctAnswer
                                ? "bg-red-100 border-red-300 text-red-800"
                                : "bg-gray-50 border-gray-200"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {index === currentQ.correctAnswer ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : index === Number.parseInt(selectedAnswer) &&
                              Number.parseInt(selectedAnswer) !== currentQ.correctAnswer ? (
                              <XCircle className="h-4 w-4 text-red-600" />
                            ) : null}
                            {option}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border-l-4 border-blue-400">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">Explanation:</h4>
                      <p className="text-blue-700 dark:text-blue-300">{currentQ?.explanation}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => setIsActive(!isActive)} disabled={showResult}>
                    {isActive ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {isActive ? "Pause" : "Resume"}
                  </Button>
                  <Button variant="outline" onClick={resetSession}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  {!showResult ? (
                    <Button
                      onClick={handleAnswerSubmit}
                      disabled={!selectedAnswer}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                    >
                      Submit Answer
                    </Button>
                  ) : (
                    <Button
                      onClick={nextQuestion}
                      className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                    >
                      {currentQuestion < mockQuestions.length - 1 ? (
                        <>
                          Next Question
                          <SkipForward className="h-4 w-4 ml-2" />
                        </>
                      ) : (
                        <>
                          Finish Session
                          <CheckCircle className="h-4 w-4 ml-2" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
