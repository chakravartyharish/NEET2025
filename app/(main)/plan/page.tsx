"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Users,
  Calendar,
  Brain,
  Heart,
  Zap,
  CheckCircle,
  Trophy,
  Timer,
  BarChart3,
  Lightbulb,
  Shield,
  Stethoscope,
  GraduationCap,
  Activity,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function StudyPlanPage() {
  const [selectedPlan, setSelectedPlan] = useState("class12")

  const examStats = {
    totalQuestions: 180,
    duration: "3 hours",
    totalMarks: 720,
    physics: 45,
    chemistry: 45,
    biology: 90,
    candidates: "20+ Lakh",
    seats: "95,000",
    successRate: "4.75%",
  }

  const studyPlans = {
    class11: {
      title: "Class 11 - Foundation Building",
      subtitle: "Building Strong Fundamentals",
      dailyHours: "6-8 hours",
      focus: "NCERT Mastery + Concept Building",
      priority: "Biology 50% | Physics 25% | Chemistry 25%",
      color: "from-blue-500 to-cyan-500",
      darkColor: "dark:from-blue-600 dark:to-cyan-600",
    },
    class12: {
      title: "Class 12 - Intensive Preparation",
      subtitle: "Board + NEET Dual Strategy",
      dailyHours: "10-12 hours",
      focus: "60% NEET + 40% Board Preparation",
      priority: "Biology 40% | Chemistry 35% | Physics 25%",
      color: "from-green-500 to-emerald-500",
      darkColor: "dark:from-green-600 dark:to-emerald-600",
    },
    dropper: {
      title: "Drop Year - Complete Focus",
      subtitle: "100% NEET Dedication",
      dailyHours: "12-14 hours",
      focus: "Complete Syllabus Mastery",
      priority: "Biology 45% | Chemistry 30% | Physics 25%",
      color: "from-purple-500 to-pink-500",
      darkColor: "dark:from-purple-600 dark:to-pink-600",
    },
  }

  const timetables = {
    class11: [
      { time: "5:00-6:30 AM", activity: "Biology NCERT Reading", subject: "biology", duration: "1.5 hrs" },
      { time: "7:00-8:00 AM", activity: "Morning Routine + Breakfast", subject: "break", duration: "1 hr" },
      { time: "8:00 AM-2:00 PM", activity: "School", subject: "school", duration: "6 hrs" },
      { time: "2:00-3:00 PM", activity: "Lunch + Rest", subject: "break", duration: "1 hr" },
      { time: "3:00-4:30 PM", activity: "Physics Theory + Numericals", subject: "physics", duration: "1.5 hrs" },
      { time: "4:30-6:00 PM", activity: "Chemistry Concepts + Practice", subject: "chemistry", duration: "1.5 hrs" },
      { time: "6:00-6:30 PM", activity: "Break", subject: "break", duration: "30 min" },
      { time: "6:30-8:00 PM", activity: "Biology Diagrams + MCQs", subject: "biology", duration: "1.5 hrs" },
      { time: "8:00-9:00 PM", activity: "Dinner", subject: "break", duration: "1 hr" },
      { time: "9:00-10:00 PM", activity: "Revision + Doubt Clearing", subject: "revision", duration: "1 hr" },
    ],
    class12: [
      { time: "4:30-6:00 AM", activity: "Biology Class 11 Revision", subject: "biology", duration: "1.5 hrs" },
      { time: "6:00-7:00 AM", activity: "Morning Routine + Exercise", subject: "break", duration: "1 hr" },
      { time: "7:00 AM-1:00 PM", activity: "School", subject: "school", duration: "6 hrs" },
      { time: "1:00-2:00 PM", activity: "Lunch + Rest", subject: "break", duration: "1 hr" },
      { time: "2:00-4:00 PM", activity: "Physics New Topics + Practice", subject: "physics", duration: "2 hrs" },
      { time: "4:00-6:00 PM", activity: "Chemistry Theory + Numericals", subject: "chemistry", duration: "2 hrs" },
      { time: "6:00-6:30 PM", activity: "Break", subject: "break", duration: "30 min" },
      { time: "6:30-8:30 PM", activity: "Biology Class 12 New Chapters", subject: "biology", duration: "2 hrs" },
      { time: "8:30-9:30 PM", activity: "Dinner", subject: "break", duration: "1 hr" },
      { time: "9:30-11:00 PM", activity: "Revision + Mock Test Analysis", subject: "revision", duration: "1.5 hrs" },
    ],
    dropper: [
      { time: "5:00-7:00 AM", activity: "Biology NCERT + Advanced", subject: "biology", duration: "2 hrs" },
      { time: "7:00-8:00 AM", activity: "Morning Routine + Exercise", subject: "break", duration: "1 hr" },
      { time: "8:00-10:00 AM", activity: "Physics Theory + Numericals", subject: "physics", duration: "2 hrs" },
      { time: "10:00-10:30 AM", activity: "Break", subject: "break", duration: "30 min" },
      { time: "10:30 AM-12:30 PM", activity: "Chemistry All Branches", subject: "chemistry", duration: "2 hrs" },
      { time: "12:30-1:30 PM", activity: "Lunch + Rest", subject: "break", duration: "1 hr" },
      { time: "1:30-3:30 PM", activity: "Biology Diagrams + MCQs", subject: "biology", duration: "2 hrs" },
      { time: "3:30-4:00 PM", activity: "Break", subject: "break", duration: "30 min" },
      { time: "4:00-6:00 PM", activity: "Mock Test/Previous Years", subject: "test", duration: "2 hrs" },
      { time: "6:00-7:00 PM", activity: "Evening Routine + Dinner", subject: "break", duration: "1 hr" },
      { time: "7:00-9:00 PM", activity: "Weak Area Revision", subject: "revision", duration: "2 hrs" },
      { time: "9:00-10:00 PM", activity: "Notes Making/Quick Revision", subject: "notes", duration: "1 hr" },
    ],
  }

  const weeklySchedule = [
    {
      day: "Monday",
      morning: "Physics (Mechanics)",
      afternoon: "Chemistry (Organic)",
      evening: "Biology (Cell Biology)",
    },
    { day: "Tuesday", morning: "Biology (Physiology)", afternoon: "Physics (Modern)", evening: "Chemistry (Physical)" },
    {
      day: "Wednesday",
      morning: "Chemistry (Inorganic)",
      afternoon: "Biology (Plant Biology)",
      evening: "Physics (Waves/Optics)",
    },
    { day: "Thursday", morning: "Mock Test", afternoon: "Test Analysis", evening: "Weak Area Practice" },
    {
      day: "Friday",
      morning: "Biology (Genetics)",
      afternoon: "Chemistry (Organic)",
      evening: "Physics (Thermodynamics)",
    },
    { day: "Saturday", morning: "Revision Day", afternoon: "Previous Year Practice", evening: "Doubt Clearing" },
    { day: "Sunday", morning: "Light Study", afternoon: "Recreation", evening: "Planning Next Week" },
  ]

  const monthlyPlans = {
    class11: [
      {
        month: "June-July",
        physics: "Mechanics Fundamentals",
        chemistry: "Atomic Structure, Chemical Bonding",
        biology: "Cell Structure, Biomolecules",
      },
      {
        month: "Aug-Sept",
        physics: "Laws of Motion, Work-Energy",
        chemistry: "Thermodynamics, Equilibrium",
        biology: "Plant Physiology, Photosynthesis",
      },
      {
        month: "Oct-Nov",
        physics: "Rotational Motion, Gravitation",
        chemistry: "Redox Reactions, Hydrocarbons",
        biology: "Animal Physiology, Respiration",
      },
      {
        month: "Dec-Jan",
        physics: "Oscillations, Waves",
        chemistry: "Alkanes, Alkenes, Alkynes",
        biology: "Circulation, Excretion",
      },
      {
        month: "Feb-Mar",
        physics: "Thermodynamics",
        chemistry: "Benzene, Alcohols",
        biology: "Neural Control, Locomotion",
      },
      {
        month: "April-May",
        physics: "Revision and Mock Tests",
        chemistry: "Previous Year Questions",
        biology: "Diagram Practice",
      },
    ],
    class12: [
      {
        phase: "June-August",
        focus: "Foundation Strengthening",
        details: "Complete Class 11 revision (50%) + Start Class 12 topics (50%)",
      },
      {
        phase: "September-November",
        focus: "Intensive Coverage",
        details: "Class 12 syllabus completion priority + Simultaneous Class 11 revision",
      },
      {
        phase: "December-February",
        focus: "Board Preparation",
        details: "Board exam focus (60%) + NEET revision (40%)",
      },
      {
        phase: "March-April",
        focus: "NEET Final Push",
        details: "100% NEET focus post-boards + Full-length mock tests daily",
      },
    ],
    dropper: [
      {
        phase: "May-July 2025",
        focus: "Foundation Reset",
        hours: "10-12 hours",
        objective: "Complete NCERT mastery for all subjects",
      },
      {
        phase: "August-November 2025",
        focus: "Advanced Learning",
        hours: "12-14 hours",
        objective: "Advanced problem-solving and application",
      },
      {
        phase: "December 2025-February 2026",
        focus: "Test & Revision",
        hours: "14+ hours",
        objective: "Mock test practice and weak area improvement",
      },
      { phase: "March-May 2026", focus: "Final Sprint", hours: "12 hours", objective: "Peak performance preparation" },
    ],
  }

  const getSubjectColor = (subject: string) => {
    const colors = {
      biology: "text-red-600 dark:text-red-400",
      physics: "text-blue-600 dark:text-blue-400",
      chemistry: "text-green-600 dark:text-green-400",
      break: "text-gray-500 dark:text-gray-400",
      school: "text-purple-600 dark:text-purple-400",
      revision: "text-orange-600 dark:text-orange-400",
      test: "text-pink-600 dark:text-pink-400",
      notes: "text-indigo-600 dark:text-indigo-400",
    }
    return colors[subject as keyof typeof colors] || "text-gray-600 dark:text-gray-400"
  }

  const getSubjectBg = (subject: string) => {
    const colors = {
      biology: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
      physics: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
      chemistry: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
      break: "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700",
      school: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800",
      revision: "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800",
      test: "bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800",
      notes: "bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800",
    }
    return (
      colors[subject as keyof typeof colors] || "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700"
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-red-500 to-orange-500 dark:from-red-600 dark:to-orange-600 rounded-full">
              <Stethoscope className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 via-orange-500 to-red-600 dark:from-red-400 dark:via-orange-400 dark:to-red-400 bg-clip-text text-transparent">
              Greatest Ever NEET Study Plan
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Scientifically designed study plans based on 40+ years of medical entrance exam analysis. Choose your path
            to become a doctor! 🩺
          </p>
        </motion.div>

        {/* NEET Exam Overview */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-gradient-to-r from-red-500 to-orange-500 dark:from-red-600 dark:to-orange-600 text-white border-0 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
                <Trophy className="h-6 w-6" />
                NEET 2025 - India's Toughest Medical Entrance
              </CardTitle>
              <CardDescription className="text-red-100 dark:text-red-200 text-lg">
                National Eligibility cum Entrance Test - Your Gateway to Medical Career
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-white/10 dark:bg-white/5 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{examStats.totalQuestions}</div>
                  <div className="text-sm text-red-100 dark:text-red-200">Total Questions</div>
                </div>
                <div className="text-center p-4 bg-white/10 dark:bg-white/5 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{examStats.duration}</div>
                  <div className="text-sm text-red-100 dark:text-red-200">Duration</div>
                </div>
                <div className="text-center p-4 bg-white/10 dark:bg-white/5 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{examStats.totalMarks}</div>
                  <div className="text-sm text-red-100 dark:text-red-200">Total Marks</div>
                </div>
                <div className="text-center p-4 bg-white/10 dark:bg-white/5 rounded-lg backdrop-blur-sm">
                  <div className="text-2xl font-bold">{examStats.successRate}</div>
                  <div className="text-sm text-red-100 dark:text-red-200">Success Rate</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-red-600/20 dark:bg-red-700/20 rounded-lg border border-red-300/30 dark:border-red-600/30">
                  <div className="text-xl font-bold text-red-100 dark:text-red-200">Physics: {examStats.physics}</div>
                  <div className="text-sm text-red-200 dark:text-red-300">Questions</div>
                </div>
                <div className="text-center p-4 bg-green-600/20 dark:bg-green-700/20 rounded-lg border border-green-300/30 dark:border-green-600/30">
                  <div className="text-xl font-bold text-green-100 dark:text-green-200">
                    Chemistry: {examStats.chemistry}
                  </div>
                  <div className="text-sm text-green-200 dark:text-green-300">Questions</div>
                </div>
                <div className="text-center p-4 bg-blue-600/20 dark:bg-blue-700/20 rounded-lg border border-blue-300/30 dark:border-blue-600/30">
                  <div className="text-xl font-bold text-blue-100 dark:text-blue-200">Biology: {examStats.biology}</div>
                  <div className="text-sm text-blue-200 dark:text-blue-300">Questions (Highest Weightage)</div>
                </div>
              </div>

              <div className="text-center p-4 bg-white/10 dark:bg-white/5 rounded-lg backdrop-blur-sm">
                <div className="text-lg font-semibold text-red-100 dark:text-red-200 mb-2">
                  Competition Reality Check
                </div>
                <div className="flex justify-center items-center gap-8 text-sm">
                  <div>
                    <span className="font-bold text-xl">{examStats.candidates}</span>
                    <div className="text-red-200 dark:text-red-300">Candidates</div>
                  </div>
                  <div className="text-2xl">→</div>
                  <div>
                    <span className="font-bold text-xl">{examStats.seats}</span>
                    <div className="text-red-200 dark:text-red-300">Total Seats</div>
                  </div>
                  <div className="text-2xl">→</div>
                  <div>
                    <span className="font-bold text-xl text-yellow-300 dark:text-yellow-200">
                      {examStats.successRate}
                    </span>
                    <div className="text-red-200 dark:text-red-300">Success Rate</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Study Plan Selection */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center justify-center gap-2">
                <Target className="h-6 w-6 text-red-500 dark:text-red-400" />
                Choose Your NEET Preparation Path
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Select the study plan that matches your current academic status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(studyPlans).map(([key, plan]) => (
                  <motion.div key={key} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Card
                      className={`cursor-pointer transition-all duration-300 border-2 ${
                        selectedPlan === key
                          ? "border-red-500 dark:border-red-400 ring-2 ring-red-200 dark:ring-red-800 shadow-lg"
                          : "border-gray-200 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-600"
                      } bg-white dark:bg-gray-800/50 hover:shadow-xl dark:hover:shadow-xl dark:hover:shadow-red-500/20`}
                      onClick={() => setSelectedPlan(key)}
                    >
                      <CardHeader
                        className={`bg-gradient-to-r ${plan.color} ${plan.darkColor} text-white rounded-t-lg`}
                      >
                        <CardTitle className="text-lg font-bold">{plan.title}</CardTitle>
                        <CardDescription className="text-white/90">{plan.subtitle}</CardDescription>
                      </CardHeader>
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-red-500 dark:text-red-400" />
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {plan.dailyHours}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{plan.focus}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <BarChart3 className="h-4 w-4 text-green-500 dark:text-green-400" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{plan.priority}</span>
                        </div>
                        {selectedPlan === key && (
                          <Badge className="w-full justify-center bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700">
                            Selected Plan
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Detailed Study Plan */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Tabs defaultValue="timetable" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <TabsTrigger
                value="timetable"
                className="data-[state=active]:bg-red-500 data-[state=active]:text-white dark:data-[state=active]:bg-red-600"
              >
                Daily Timetable
              </TabsTrigger>
              <TabsTrigger
                value="weekly"
                className="data-[state=active]:bg-red-500 data-[state=active]:text-white dark:data-[state=active]:bg-red-600"
              >
                Weekly Schedule
              </TabsTrigger>
              <TabsTrigger
                value="monthly"
                className="data-[state=active]:bg-red-500 data-[state=active]:text-white dark:data-[state=active]:bg-red-600"
              >
                Monthly Plan
              </TabsTrigger>
              <TabsTrigger
                value="strategy"
                className="data-[state=active]:bg-red-500 data-[state=active]:text-white dark:data-[state=active]:bg-red-600"
              >
                Success Strategy
              </TabsTrigger>
            </TabsList>

            <TabsContent value="timetable" className="space-y-4">
              <Card className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    <Timer className="h-5 w-5 text-red-500 dark:text-red-400" />
                    Daily Timetable - {studyPlans[selectedPlan as keyof typeof studyPlans].title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    Optimized schedule for maximum productivity and retention
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {timetables[selectedPlan as keyof typeof timetables].map((slot, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-lg border ${getSubjectBg(slot.subject)} transition-all hover:shadow-md dark:hover:shadow-lg`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Badge
                              variant="outline"
                              className="font-mono text-xs bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                            >
                              {slot.time}
                            </Badge>
                            <span className={`font-medium ${getSubjectColor(slot.subject)}`}>{slot.activity}</span>
                          </div>
                          <Badge
                            variant="secondary"
                            className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                          >
                            {slot.duration}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="weekly" className="space-y-4">
              <Card className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                    Weekly Subject Rotation
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    Strategic subject distribution for balanced preparation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {weeklySchedule.map((day, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md dark:hover:shadow-lg transition-all"
                      >
                        <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100 mb-3 flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 dark:bg-red-400 rounded-full"></div>
                          {day.day}
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-orange-600 dark:text-orange-400 font-medium">Morning:</span>
                            <span className="text-gray-700 dark:text-gray-300">{day.morning}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-blue-600 dark:text-blue-400 font-medium">Afternoon:</span>
                            <span className="text-gray-700 dark:text-gray-300">{day.afternoon}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-purple-600 dark:text-purple-400 font-medium">Evening:</span>
                            <span className="text-gray-700 dark:text-gray-300">{day.evening}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="monthly" className="space-y-4">
              <Card className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500 dark:text-green-400" />
                    Monthly Preparation Strategy
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    Phase-wise syllabus coverage and milestone tracking
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedPlan === "class11" && (
                    <div className="space-y-4">
                      {monthlyPlans.class11.map((month, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
                        >
                          <h3 className="font-bold text-lg text-blue-800 dark:text-blue-300 mb-3">{month.month}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="space-y-1">
                              <span className="font-medium text-red-600 dark:text-red-400">Physics:</span>
                              <p className="text-gray-700 dark:text-gray-300">{month.physics}</p>
                            </div>
                            <div className="space-y-1">
                              <span className="font-medium text-green-600 dark:text-green-400">Chemistry:</span>
                              <p className="text-gray-700 dark:text-gray-300">{month.chemistry}</p>
                            </div>
                            <div className="space-y-1">
                              <span className="font-medium text-blue-600 dark:text-blue-400">Biology:</span>
                              <p className="text-gray-700 dark:text-gray-300">{month.biology}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {selectedPlan === "class12" && (
                    <div className="space-y-4">
                      {monthlyPlans.class12.map((phase, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200 dark:border-green-800"
                        >
                          <h3 className="font-bold text-lg text-green-800 dark:text-green-300 mb-2">{phase.phase}</h3>
                          <h4 className="font-medium text-green-700 dark:text-green-400 mb-2">{phase.focus}</h4>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{phase.details}</p>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {selectedPlan === "dropper" && (
                    <div className="space-y-4">
                      {monthlyPlans.dropper.map((phase, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-800"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-bold text-lg text-purple-800 dark:text-purple-300">{phase.phase}</h3>
                            <Badge className="bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 border-purple-300 dark:border-purple-600">
                              {phase.hours}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-purple-700 dark:text-purple-400 mb-2">{phase.focus}</h4>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{phase.objective}</p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="strategy" className="space-y-6">
              {/* Assessment Strategy */}
              <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-purple-800 dark:text-purple-300 flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Assessment Strategy
                  </CardTitle>
                  <CardDescription className="text-purple-600 dark:text-purple-400">
                    Regular evaluation for continuous improvement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 bg-white dark:bg-gray-800/50 rounded-lg border border-purple-200 dark:border-purple-700">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Week 1-3</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Chapter-wise Tests</div>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800/50 rounded-lg border border-purple-200 dark:border-purple-700">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Week 4</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Full Mock Test</div>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800/50 rounded-lg border border-purple-200 dark:border-purple-700">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Monthly</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Comprehensive Revision</div>
                      </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-gray-800/50 rounded-lg border border-purple-200 dark:border-purple-700">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Quarterly</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Complete Assessment</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Success Factors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-green-800 dark:text-green-300 flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Study Material Priority
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">NCERT Textbooks (80% weightage)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        NCERT Exemplar (Advanced practice)
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">40-Year Question Bank</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Mock Test Series</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-blue-800 dark:text-blue-300 flex items-center gap-2">
                      <Heart className="h-5 w-5" />
                      Mental Health & Motivation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Regular breaks (Prevent burnout)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Physical exercise (1 hour daily)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Social support system</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Lightbulb className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Professional counseling access</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Subject-wise Focus */}
              <Card className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border border-orange-200 dark:border-orange-800 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-orange-800 dark:text-orange-300 flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Subject-wise Success Factors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <h3 className="font-bold text-red-600 dark:text-red-400 flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 dark:bg-red-400 rounded-full"></div>
                        Biology (90 questions)
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <div>• NCERT Priority: 85% questions</div>
                        <div>• Daily diagram practice (50+)</div>
                        <div>• Human Physiology focus</div>
                        <div>• Plant Biology equal attention</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-bold text-green-600 dark:text-green-400 flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 dark:bg-green-400 rounded-full"></div>
                        Chemistry (45 questions)
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <div>• Organic: Highest scoring</div>
                        <div>• Physical: Numerical practice</div>
                        <div>• Inorganic: Memory-based</div>
                        <div>• Regular revision essential</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
                        Physics (45 questions)
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <div>• Mechanics: Foundation</div>
                        <div>• Modern Physics: Easy scoring</div>
                        <div>• Daily numericals (15-20)</div>
                        <div>• Formula mastery crucial</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-red-500 to-orange-500 dark:from-red-600 dark:to-orange-600 text-white border-0 shadow-2xl">
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <GraduationCap className="h-8 w-8" />
                  <h2 className="text-2xl font-bold">Ready to Start Your NEET Journey?</h2>
                </div>
                <p className="text-red-100 dark:text-red-200 max-w-2xl mx-auto">
                  Join thousands of successful NEET aspirants who have achieved their medical dreams with our proven
                  study plans!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button
                    size="lg"
                    className="bg-white text-red-600 hover:bg-red-50 dark:bg-gray-100 dark:text-red-700 dark:hover:bg-gray-200 font-semibold px-8"
                  >
                    Start Practice Tests
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 dark:border-gray-200 dark:text-gray-200 dark:hover:bg-white/10 font-semibold px-8 bg-transparent"
                  >
                    View Question Papers
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
