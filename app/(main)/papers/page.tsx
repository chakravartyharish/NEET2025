"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, BookOpen, ChevronRight, Clock } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useApp } from "@/context/app-context"

const staticPapers = [
  { id: 1, year: 2024, subject: "Physics", questions: 45, duration: "180 min", status: "New" },
  { id: 2, year: 2024, subject: "Chemistry", questions: 45, duration: "180 min", status: "New" },
  { id: 3, year: 2024, subject: "Biology", questions: 90, duration: "180 min", status: "New" },
  { id: 4, year: 2023, subject: "Physics", questions: 45, duration: "180 min", status: "Completed", score: "38/45" },
  {
    id: 5,
    year: 2023,
    subject: "Chemistry",
    questions: 45,
    duration: "180 min",
    status: "In Progress",
    score: "21/45",
  },
  { id: 6, year: 2023, subject: "Biology", questions: 90, duration: "180 min", status: "Completed", score: "78/90" },
  { id: 7, year: 2022, subject: "Physics", questions: 45, duration: "180 min", status: "Completed", score: "35/45" },
  { id: 8, year: 2022, subject: "Chemistry", questions: 45, duration: "180 min", status: "Completed", score: "40/45" },
  { id: 9, year: 2022, subject: "Biology", questions: 90, duration: "180 min", status: "Completed", score: "82/90" },
]

export default function PapersPage() {
  const router = useRouter()
  const { user, setUpgradeModalOpen } = useApp()
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedYear, setSelectedYear] = useState("2024")
  const [selectedSubject, setSelectedSubject] = useState("all")

  const filteredPapers = staticPapers.filter((paper) => {
    const matchesYear = selectedYear === "all" || paper.year.toString() === selectedYear
    const matchesSubject = selectedSubject === "all" || paper.subject.toLowerCase() === selectedSubject.toLowerCase()
    const matchesSearch =
      !searchQuery ||
      paper.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.year.toString().includes(searchQuery)

    return matchesYear && matchesSubject && matchesSearch
  })

  const handleStartPractice = (paper: any) => {
    if (!user) {
      toast.error("Please login to start practice")
      router.push("/login")
      return
    }

    if (user.subscription !== "premium" && paper.year !== 2024) {
      toast.error(`Access to ${paper.year} papers requires Premium membership!`)
      setUpgradeModalOpen(true)
      return
    }

    router.push(`/review/${paper.year}/${paper.subject.toLowerCase()}`)
  }

  const years = ["all", "2024", "2023", "2022", "2021"]
  const subjects = ["all", "Physics", "Chemistry", "Biology"]

  return (
    <div className="h-full w-full">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white p-8 w-full">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="h-6 w-6" />
              <Badge className="bg-white/20 text-white border-white/40">NEET Question Papers</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-2">Practice & Review</h1>
            <p className="text-white/90 text-lg">
              Master your NEET preparation with authentic question papers and detailed solutions
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="p-8 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600">{filteredPapers.length}</div>
              <div className="text-sm text-muted-foreground mt-1">Total Papers</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600">
                {filteredPapers.filter((p) => p.status === "Completed").length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-orange-600">
                {filteredPapers.filter((p) => p.status === "In Progress").length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600">
                {filteredPapers.filter((p) => p.status === "New").length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">New</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search papers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year === "all" ? "All Years" : year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject === "all" ? "All Subjects" : subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPapers.map((paper, index) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl">NEET {paper.year}</CardTitle>
                      <CardDescription className="text-base font-medium mt-1">{paper.subject}</CardDescription>
                    </div>
                    {paper.status === "New" && <Badge className="bg-green-500 hover:bg-green-600">New</Badge>}
                    {paper.status === "Completed" && <Badge variant="secondary">Completed</Badge>}
                    {paper.status === "In Progress" && (
                      <Badge className="bg-blue-500 hover:bg-blue-600">In Progress</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      <span>{paper.questions} Questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{paper.duration}</span>
                    </div>
                  </div>

                  {paper.score && (
                    <div className="pt-3 border-t">
                      <div className="text-sm text-muted-foreground mb-1">Your Score</div>
                      <div className="text-2xl font-bold text-primary">{paper.score}</div>
                    </div>
                  )}

                  <Button
                    className="w-full"
                    variant={paper.status === "New" ? "default" : "outline"}
                    onClick={() => handleStartPractice(paper)}
                  >
                    {paper.status === "New" ? "Start Test" : paper.status === "In Progress" ? "Continue" : "Review"}
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredPapers.length === 0 && (
          <Card className="mt-8">
            <CardContent className="p-12 text-center">
              <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No papers found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to see more papers.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
