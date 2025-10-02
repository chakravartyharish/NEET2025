"use client"

import { useApp } from "@/context/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Trophy,
  TrendingUp,
  Users,
  Target,
  Crown,
  Award,
  Zap,
  MapPin,
  UserPlus,
  Calendar,
  Star,
  Flame,
  Plus,
  Share2,
  MessageCircle,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

// Mock data for comprehensive leaderboard
const globalLeaderboard = [
  {
    rank: 1,
    name: "Arjun Patel",
    location: "Gujarat",
    score: 98.7,
    avatar: "/indian-male-student.png",
    streak: 234,
    badge: "🏆",
    points: 4567,
    change: 0,
    specialty: "All-Rounder",
    avgSpeed: "32s",
    questionsToday: 67,
  },
  {
    rank: 2,
    name: "Priya Sharma",
    location: "Chennai",
    score: 96.2,
    avatar: "/indian-female-student.png",
    streak: 156,
    badge: "🥈",
    points: 4234,
    change: 1,
    specialty: "Physics Master",
    avgSpeed: "35s",
    questionsToday: 54,
  },
  {
    rank: 3,
    name: "Meera Kumar",
    location: "Delhi",
    score: 95.8,
    avatar: "/indian-female-student-2.png",
    streak: 128,
    badge: "🥉",
    points: 4156,
    change: -1,
    specialty: "Biology Expert",
    avgSpeed: "38s",
    questionsToday: 61,
  },
  {
    rank: 4,
    name: "Rohit Sharma",
    location: "Delhi",
    score: 95.1,
    avatar: "/indian-male-student-2.png",
    streak: 89,
    badge: "⭐",
    points: 3956,
    change: 2,
    specialty: "Physics Master",
    avgSpeed: "45s",
    questionsToday: 43,
  },
  {
    rank: 5,
    name: "Kavya Reddy",
    location: "Hyderabad",
    score: 94.8,
    avatar: "/indian-female-student-3.png",
    streak: 67,
    badge: "⭐",
    points: 3923,
    change: 1,
    specialty: "Biology Expert",
    avgSpeed: "42s",
    questionsToday: 58,
  },
]

const cityLeaderboard = [
  {
    rank: 1,
    name: "Ananya Shah",
    location: "Bandra",
    score: 91.2,
    avatar: "/indian-female-student.png",
    streak: 78,
    badge: "👑",
    points: 3234,
    change: 0,
    specialty: "Mumbai Topper",
  },
  {
    rank: 2,
    name: "Karan Mehta",
    location: "Andheri",
    score: 89.8,
    avatar: "/indian-male-student.png",
    streak: 92,
    badge: "🥈",
    points: 3156,
    change: 1,
    specialty: "Chemistry King",
  },
  {
    rank: 33,
    name: "Ravi Gupta",
    location: "Malad",
    score: 82.1,
    avatar: "/indian-male-student-2.png",
    streak: 15,
    badge: "🚀",
    points: 1851,
    change: 7,
    specialty: "Climbing Fast",
  },
  {
    rank: 34,
    name: "You - Rajesh",
    location: "Borivali",
    score: 82.0,
    avatar: "/indian-male-student-3.png",
    streak: 23,
    badge: "🏠",
    points: 1847,
    change: 2,
    specialty: "Local Hero",
    isCurrentUser: true,
  },
]

const friendsLeaderboard = [
  {
    rank: 1,
    name: "Priya Desai",
    score: 87.5,
    avatar: "/indian-female-student.png",
    streak: 45,
    points: 2456,
    change: 3,
    status: "Online now",
    message: "Physics done!",
    challenge: "Beat you!",
  },
  {
    rank: 2,
    name: "You - Rajesh",
    score: 82.0,
    avatar: "/indian-male-student-3.png",
    streak: 23,
    points: 1847,
    change: 12,
    status: "Active 2h",
    message: "Chemistry next",
    challenge: "Climbing!",
    isCurrentUser: true,
  },
  {
    rank: 3,
    name: "Sneha Jain",
    score: 79.3,
    avatar: "/indian-female-student-2.png",
    streak: 45,
    points: 1634,
    change: 1,
    status: "Online now",
    message: "Mock test time",
    challenge: "Speed Master",
  },
  {
    rank: 4,
    name: "Abhishek Rao",
    score: 76.8,
    avatar: "/indian-male-student-2.png",
    streak: 28,
    points: 1456,
    change: -2,
    status: "Active 4h",
    message: "Need help in Phy",
    challenge: "Help mode",
  },
]

const achievements = [
  { name: "Streak Master", description: "20+ days", earned: true, icon: "🔥" },
  { name: "Climber Hero", description: "+50 ranks", earned: true, icon: "📈" },
  { name: "Bio Pro", description: "Coming Soon...", earned: false, icon: "🧬" },
  { name: "Social Butterfly", description: "10 friends", earned: true, icon: "👥" },
  { name: "Speed Solver", description: "<60s avg", earned: false, icon: "⚡" },
  { name: "Accurate Archer", description: ">90% acc", earned: false, icon: "🎯" },
]

const dailyChallenge = {
  title: "Speed Biology",
  description: "Solve 50 Biology MCQs in 60 minutes",
  participants: 15847,
  timeRemaining: "4h 23m",
  userProgress: { completed: 32, total: 50, timeSpent: "38m 45s", points: 85, rank: 156 },
  winners: [
    { name: "Meera Singh", location: "Kolkata", score: "50/50", time: "34m 12s", points: 500 },
    { name: "Arjun Nair", location: "Kochi", score: "48/50", time: "41m 56s", points: 350 },
    { name: "Ishita Gupta", location: "Jaipur", score: "47/50", time: "45m 23s", points: 250 },
  ],
}

export default function LeaderboardPage() {
  const { user } = useApp()
  const [activeTab, setActiveTab] = useState("global")
  const [showMotivation, setShowMotivation] = useState(true)

  const userStats = {
    rank: 987,
    percentile: 15,
    points: 2847,
    todayPoints: 45,
    streak: 23,
    todayClimbed: 12,
    todayScore: 82,
    todayQuestions: 45,
    nextMilestone: { target: 500, needed: 487, progress: 78 },
  }

  const renderRankChange = (change: number) => {
    if (change > 0) return <span className="text-green-600 text-sm">+{change} ↗</span>
    if (change < 0) return <span className="text-red-500 text-sm">{change} ↘</span>
    return <span className="text-muted-foreground text-sm">↔ no change</span>
  }

  const renderLeaderboardItem = (player: any, showLocation = true) => (
    <motion.div
      key={`${player.rank}-${player.name}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center justify-between p-4 rounded-xl transition-all hover:shadow-md ${
        player.isCurrentUser
          ? "bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-blue-200 dark:border-blue-800"
          : player.rank <= 3
            ? "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20"
            : "bg-muted/50 hover:bg-muted/70"
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center">
          <div className="text-2xl font-bold w-8 text-center">{player.badge || `#${player.rank}`}</div>
          {player.change !== undefined && <div className="text-xs">{renderRankChange(player.change)}</div>}
        </div>
        <Avatar className="h-12 w-12 ring-2 ring-background">
          <AvatarImage src={player.avatar || "/placeholder.svg"} alt={player.name} />
          <AvatarFallback>
            {player.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold">{player.name}</p>
            {player.isCurrentUser && (
              <Badge variant="secondary" className="text-xs">
                You
              </Badge>
            )}
          </div>
          {showLocation && player.location && (
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {player.location}
            </p>
          )}
          {player.specialty && <p className="text-sm text-blue-600 dark:text-blue-400">{player.specialty}</p>}
          {player.status && <p className="text-xs text-green-600">{player.status}</p>}
          {player.message && <p className="text-xs text-muted-foreground italic">"{player.message}"</p>}
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-lg">{player.score}%</p>
        <p className="text-sm text-muted-foreground">{player.points?.toLocaleString()} pts</p>
        {player.streak && (
          <Badge variant="outline" className="text-xs mt-1">
            <Flame className="h-3 w-3 mr-1" />
            {player.streak} days
          </Badge>
        )}
        {player.avgSpeed && <p className="text-xs text-muted-foreground">Avg: {player.avgSpeed}</p>}
      </div>
    </motion.div>
  )

  return (
    <div className="flex flex-col gap-8 min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Dynamic Hero Section */}
      <div className="relative backdrop-blur-sm bg-background/80 rounded-3xl p-8 shadow-2xl border border-border/50">
        <div className="flex items-center gap-6 mb-6">
          <Avatar className="h-20 w-20 ring-4 ring-blue-500/20">
            <AvatarImage src="/indian-male-student-3.png" alt="Rajesh Kumar" />
            <AvatarFallback>RK</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">Rajesh Kumar</h1>
              <Badge variant="secondary" className="text-sm">
                #{userStats.rank}
              </Badge>
            </div>
            <p className="text-muted-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Mumbai, Maharashtra • Current Rank: Top {userStats.percentile}%
            </p>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-lg font-semibold text-blue-600">{userStats.points.toLocaleString()} points</span>
              <Badge variant="outline" className="text-green-600">
                +{userStats.todayPoints} today
              </Badge>
              <Badge variant="outline" className="text-orange-600">
                <Flame className="h-3 w-3 mr-1" />
                {userStats.streak} streak
              </Badge>
            </div>
          </div>
        </div>

        {/* Next Milestone */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-blue-700 dark:text-blue-300">Next Milestone: Top 500</span>
            <span className="text-sm text-muted-foreground">{userStats.nextMilestone.needed} ranks to climb!</span>
          </div>
          <Progress value={userStats.nextMilestone.progress} className="h-3" />
          <p className="text-sm text-muted-foreground mt-1">
            {userStats.nextMilestone.progress}% complete - You're doing great! 🚀
          </p>
        </div>
      </div>

      {/* Today's Performance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="backdrop-blur-sm bg-background/80 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Climbed Today</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+{userStats.todayClimbed}</div>
            <p className="text-xs text-muted-foreground">positions up</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-background/80 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Score</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{userStats.todayScore}%</div>
            <p className="text-xs text-muted-foreground">accuracy rate</p>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-background/80 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Questions Solved</CardTitle>
            <Zap className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{userStats.todayQuestions}</div>
            <p className="text-xs text-muted-foreground">today</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Leaderboard Tabs */}
      <Card className="backdrop-blur-sm bg-background/80 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            Competitive Rankings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="global" className="text-xs">
                Global
              </TabsTrigger>
              <TabsTrigger value="city" className="text-xs">
                Mumbai
              </TabsTrigger>
              <TabsTrigger value="friends" className="text-xs">
                Friends
              </TabsTrigger>
              <TabsTrigger value="subject" className="text-xs">
                Physics
              </TabsTrigger>
              <TabsTrigger value="daily" className="text-xs">
                ⚡ Daily
              </TabsTrigger>
            </TabsList>

            <TabsContent value="global" className="space-y-6">
              {/* Top 3 Podium */}
              <div className="relative">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">🏆 TOP NEET PERFORMERS - ALL INDIA</h3>
                  <p className="text-muted-foreground">Congratulations to our NEET Champions!</p>
                </div>

                <div className="flex justify-center items-end gap-4 mb-8">
                  {/* Second Place */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-center"
                  >
                    <div className="bg-gradient-to-b from-gray-200 to-gray-300 rounded-t-lg p-4 h-24 flex flex-col justify-end">
                      <Avatar className="h-16 w-16 mx-auto mb-2 ring-4 ring-gray-400">
                        <AvatarImage src={globalLeaderboard[1].avatar || "/placeholder.svg"} />
                        <AvatarFallback>PS</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-b-lg">
                      <p className="font-bold text-sm">{globalLeaderboard[1].name}</p>
                      <p className="text-xs text-muted-foreground">{globalLeaderboard[1].location}</p>
                      <p className="text-lg font-bold text-gray-600">{globalLeaderboard[1].score}%</p>
                      <Badge variant="secondary" className="text-xs">
                        {globalLeaderboard[1].streak} days
                      </Badge>
                    </div>
                  </motion.div>

                  {/* First Place */}
                  <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <div className="bg-gradient-to-b from-amber-300 to-amber-500 rounded-t-lg p-4 h-32 flex flex-col justify-end relative">
                      <Crown className="h-8 w-8 text-amber-600 absolute -top-4 left-1/2 transform -translate-x-1/2" />
                      <Avatar className="h-20 w-20 mx-auto mb-2 ring-4 ring-amber-400">
                        <AvatarImage src={globalLeaderboard[0].avatar || "/placeholder.svg"} />
                        <AvatarFallback>AP</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-b-lg">
                      <p className="font-bold">{globalLeaderboard[0].name}</p>
                      <p className="text-sm text-muted-foreground">{globalLeaderboard[0].location}</p>
                      <p className="text-xl font-bold text-amber-600">{globalLeaderboard[0].score}%</p>
                      <Badge className="bg-amber-500 text-white text-xs">{globalLeaderboard[0].streak} days</Badge>
                    </div>
                  </motion.div>

                  {/* Third Place */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center"
                  >
                    <div className="bg-gradient-to-b from-amber-600 to-amber-700 rounded-t-lg p-4 h-20 flex flex-col justify-end">
                      <Avatar className="h-14 w-14 mx-auto mb-2 ring-4 ring-amber-600">
                        <AvatarImage src={globalLeaderboard[2].avatar || "/placeholder.svg"} />
                        <AvatarFallback>MK</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="bg-amber-100 dark:bg-amber-950/10 p-3 rounded-b-lg">
                      <p className="font-bold text-sm">{globalLeaderboard[2].name}</p>
                      <p className="text-xs text-muted-foreground">{globalLeaderboard[2].location}</p>
                      <p className="text-lg font-bold text-amber-700">{globalLeaderboard[2].score}%</p>
                      <Badge variant="outline" className="text-xs">
                        {globalLeaderboard[2].streak} days
                      </Badge>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Rest of Rankings */}
              <div className="space-y-3">
                <h4 className="font-semibold text-lg mb-4">🏅 ALL INDIA RANKINGS</h4>
                {globalLeaderboard.slice(3).map((player) => renderLeaderboardItem(player))}

                {/* User's Position */}
                <div className="border-t-2 border-dashed border-muted-foreground/30 pt-4">
                  {renderLeaderboardItem({
                    rank: userStats.rank,
                    name: "YOU - Rajesh",
                    location: "Mumbai",
                    score: 82.0,
                    avatar: "/indian-male-student-3.png",
                    streak: userStats.streak,
                    badge: "🏠",
                    points: userStats.points,
                    change: userStats.todayClimbed,
                    specialty: "Determined",
                    isCurrentUser: true,
                  })}
                </div>

                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    Load More Rankings
                  </Button>
                  <Button variant="outline" size="sm">
                    View My Zone (±50)
                  </Button>
                  <Button variant="outline" size="sm">
                    Jump to Rank
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="city" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">🏙️ Mumbai Leaderboard</h3>
                <div className="text-sm text-muted-foreground">Total Participants: 12,847 • Your Position: #34</div>
              </div>

              <div className="space-y-3">{cityLeaderboard.map((player) => renderLeaderboardItem(player))}</div>

              <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 mt-4">
                <p className="font-semibold text-blue-700 dark:text-blue-300">
                  🎯 Goal: Break into Top 25 Mumbai ranks!
                </p>
                <p className="text-sm text-muted-foreground">You need +6 more positions (perfectly achievable!)</p>
              </div>
            </TabsContent>

            <TabsContent value="friends" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">👥 Friends & Study Groups</h3>
                <Button size="sm" className="gap-2">
                  <UserPlus className="h-4 w-4" />
                  Invite Friends
                </Button>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg p-4 mb-4">
                <h4 className="font-semibold mb-2">Mumbai NEET Warriors (8/10 active)</h4>
                <div className="space-y-3">
                  {friendsLeaderboard.map((player) => (
                    <div
                      key={player.rank}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        player.isCurrentUser ? "bg-blue-100 dark:bg-blue-900/20" : "bg-white/50 dark:bg-gray-800/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-bold">#{player.rank}</div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={player.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {player.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{player.name}</span>
                            {player.isCurrentUser && (
                              <Badge variant="secondary" className="text-xs">
                                You
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-green-600">{player.status}</p>
                          <p className="text-xs text-muted-foreground italic">"{player.message}"</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{player.score}%</p>
                        <p className="text-xs text-muted-foreground">{renderRankChange(player.change)}</p>
                        <Badge variant="outline" className="text-xs">
                          Challenge: {player.challenge}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-4">
                <h4 className="font-semibold mb-2">📚 Group Challenge: Complete 100 questions today!</h4>
                <Progress value={67} className="mb-2" />
                <p className="text-sm text-muted-foreground">Progress: 67/100 questions completed</p>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Create Study Group
                </Button>
                <Button variant="outline" size="sm">
                  View All Groups
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="subject" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">⚛️ Physics Leaderboard</h3>
                <div className="text-sm text-muted-foreground">Your Physics Rank: #1,247 (Top 18%)</div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    rank: 1,
                    name: "Rohit Sharma",
                    location: "Delhi",
                    score: 97.8,
                    specialty: "Physics Master",
                    avgSpeed: "45s",
                    solved: 1847,
                  },
                  {
                    rank: 2,
                    name: "Kiran Kumar",
                    location: "Chennai",
                    score: 96.5,
                    specialty: "Speed Demon",
                    avgSpeed: "38s",
                    solved: 1934,
                  },
                  {
                    rank: 1247,
                    name: "YOU - Rajesh",
                    location: "Mumbai",
                    score: 76.0,
                    specialty: "Improving",
                    avgSpeed: "78s",
                    solved: 892,
                    isCurrentUser: true,
                  },
                ].map((player) => (
                  <div
                    key={player.rank}
                    className={`p-4 rounded-lg ${
                      player.isCurrentUser ? "bg-blue-50 dark:bg-blue-950/20 border-2 border-blue-200" : "bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-bold">#{player.rank}</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{player.name}</span>
                            {player.isCurrentUser && <Badge variant="secondary">You</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground">{player.location}</p>
                          <p className="text-sm text-blue-600">Specialty: {player.specialty}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{player.score}%</p>
                        <p className="text-sm text-muted-foreground">Avg Speed: {player.avgSpeed}</p>
                        <p className="text-sm text-muted-foreground">Problems Solved: {player.solved}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-4">
                <p className="font-semibold text-orange-700 dark:text-orange-300">
                  🎯 Focus Area: Numerical problem solving
                </p>
                <p className="text-sm text-muted-foreground">Tip: Practice more mechanics to climb 200 ranks!</p>
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="bg-blue-600">
                  View Chemistry Rankings
                </Button>
                <Button variant="outline" size="sm">
                  View Biology Rankings
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="daily" className="space-y-4">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">⚡ TODAY'S DAILY CHALLENGE</h3>
                    <p className="text-lg font-semibold text-purple-600">"{dailyChallenge.title}"</p>
                    <p className="text-muted-foreground">{dailyChallenge.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">
                      Participants: {dailyChallenge.participants.toLocaleString()}
                    </p>
                    <p className="text-sm font-semibold text-orange-600">
                      Time Remaining: {dailyChallenge.timeRemaining}
                    </p>
                  </div>
                </div>

                {/* Winners */}
                <div className="space-y-3 mb-4">
                  {dailyChallenge.winners.map((winner, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        index === 0 ? "bg-amber-100 dark:bg-amber-900/20" : "bg-white/50 dark:bg-gray-800/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-bold">{index === 0 ? "🏆 WINNER" : `#${index + 2}`}</div>
                        <div>
                          <p className="font-semibold">{winner.name}</p>
                          <p className="text-sm text-muted-foreground">{winner.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">✅ {winner.score}</p>
                        <p className="text-sm text-muted-foreground">Completed in: {winner.time}</p>
                        <Badge className="bg-green-500 text-white text-xs">+{winner.points} pts</Badge>
                      </div>
                    </div>
                  ))}

                  {/* User's Performance */}
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg border-2 border-blue-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-bold">#156</div>
                        <div>
                          <p className="font-semibold">YOU - Rajesh</p>
                          <p className="text-sm text-muted-foreground">Mumbai</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-600">
                          ✅ {dailyChallenge.userProgress.completed}/{dailyChallenge.userProgress.total}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Time taken: {dailyChallenge.userProgress.timeSpent}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          +{dailyChallenge.userProgress.points} pts
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-blue-600 mt-2">Status: Still improving! 💪</p>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4">
                  <p className="font-semibold text-green-700 dark:text-green-300">
                    🎁 Tomorrow's Challenge: "Chemistry Speed Run"
                  </p>
                  <p className="text-sm text-muted-foreground">Reward Pool: 10,000 bonus points to distribute!</p>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button className="gap-2">
                    <Calendar className="h-4 w-4" />
                    Join Tomorrow's Challenge
                  </Button>
                  <Button variant="outline" size="sm">
                    View Past Challenges
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Achievements & Badges */}
      <Card className="backdrop-blur-sm bg-background/80 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-500" />
            Your Achievements & Badges
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl text-center transition-all hover:scale-105 ${
                  achievement.earned
                    ? "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-2 border-green-200"
                    : "bg-muted/50 border-2 border-dashed border-muted-foreground/30"
                }`}
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <h4 className="font-semibold text-sm">{achievement.name}</h4>
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
                {achievement.earned && <Badge className="bg-green-500 text-white text-xs mt-2">✅ Earned</Badge>}
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-lg p-4">
            <p className="font-semibold text-amber-700 dark:text-amber-300 mb-2">
              🎯 Next Badge: Top 500 Club (487 ranks to go!)
            </p>
            <Progress value={78} className="mb-2" />
            <p className="text-sm text-muted-foreground">Progress: 78% complete</p>
          </div>
        </CardContent>
      </Card>

      {/* Motivation Zone */}
      <AnimatePresence>
        {showMotivation && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }}>
            <Card className="backdrop-blur-sm bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    Motivation Zone
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setShowMotivation(false)}>
                    ×
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4">
                  <p className="text-blue-700 dark:text-blue-300 font-semibold mb-2">
                    🎉 "Great job climbing 12 positions today, Rajesh! Your consistency is paying off. Keep pushing!"
                  </p>
                </div>

                <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4">
                  <h4 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                    💪 Success Story of the Day:
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    "PRIYA from Pune climbed from #2000 to #156 in 3 months by focusing on weak areas daily. You can
                    too!"
                  </p>
                </div>

                <div className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">💡 Pro Tip:</h4>
                  <p className="text-sm text-muted-foreground">
                    Students who practice 2+ hours daily climb an average of 50 ranks per week!
                  </p>
                </div>

                <div className="bg-orange-50 dark:bg-orange-950/20 rounded-lg p-4">
                  <p className="text-sm text-orange-700 dark:text-orange-300">
                    🔥 Your 23-day streak puts you in top 25% for consistency. Maintain it to reach top 500!
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Read More Success Stories
                  </Button>
                  <Button variant="outline" size="sm">
                    Get Personalized Tips
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Rank Prediction */}
      <Card className="backdrop-blur-sm bg-background/80 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-500" />
            AI Rank Prediction
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Next Week</p>
              <p className="text-xl font-bold text-blue-600">#920-950</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Next Month</p>
              <p className="text-xl font-bold text-green-600">#650-700</p>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
              <p className="text-sm text-muted-foreground">NEET 2026</p>
              <p className="text-xl font-bold text-purple-600">#400-500</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-lg p-4">
            <h4 className="font-semibold text-amber-700 dark:text-amber-300 mb-3">🎯 TO REACH TOP 500:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Improve Physics score by 8% (Focus: Mechanics)</li>
              <li>• Maintain current Biology performance (88%)</li>
              <li>• Increase daily practice by 15 minutes</li>
            </ul>
            <p className="text-sm font-semibold text-green-600 mt-3">
              Timeline: Achievable in 8-10 weeks with consistency
            </p>
          </div>

          <div className="flex gap-2">
            <Button className="gap-2">
              <Target className="h-4 w-4" />
              Set This Goal
            </Button>
            <Button variant="outline" size="sm">
              Create Action Plan
            </Button>
            <Button variant="outline" size="sm">
              Track Progress
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Ongoing Competitions */}
      <Card className="backdrop-blur-sm bg-background/80 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-green-500" />
            Ongoing Competitions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-red-50 dark:from-blue-950/20 dark:to-red-950/20 rounded-lg p-4">
            <h4 className="font-semibold mb-2">🏆 Weekly Battle: Mumbai vs Delhi</h4>
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="text-center">
                <p className="text-blue-600 font-bold">Mumbai</p>
                <p className="text-sm">15,847 participants</p>
              </div>
              <div className="text-center">
                <p className="text-red-600 font-bold">Delhi</p>
                <p className="text-sm">18,234 participants</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-2">Current Winner: Delhi (+234 avg points)</p>
            <p className="text-sm text-blue-600">Your Contribution: +45 points for Mumbai</p>
            <div className="flex gap-2 mt-3">
              <Button size="sm" className="bg-blue-600">
                Support Mumbai
              </Button>
              <Button variant="outline" size="sm">
                Invite Friends
              </Button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg p-4">
            <h4 className="font-semibold mb-2">⚡ Subject Championship: Biology Masters</h4>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Duration: 7 days remaining</span>
              <Badge className="bg-green-500 text-white">Your Position: #89</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">Current Leader: KAVYA REDDY (96.8%)</p>
            <p className="text-sm text-green-600 mb-3">Prize: Direct mentorship with NEET topper</p>
            <div className="flex gap-2">
              <Button size="sm" className="bg-green-600">
                Join Championship
              </Button>
              <Button variant="outline" size="sm">
                Practice Biology
              </Button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg p-4">
            <h4 className="font-semibold mb-2">🎯 Monthly Goal: Cross 1 Million Collective Questions</h4>
            <Progress value={84.7} className="mb-2" />
            <p className="text-sm text-muted-foreground mb-2">Progress: 847,592 / 1,000,000</p>
            <p className="text-sm text-purple-600 mb-3">Community Reward: Free mock test series for all!</p>
            <div className="flex gap-2">
              <Button size="sm" className="bg-purple-600">
                View Progress
              </Button>
              <Button variant="outline" size="sm">
                Contribute More
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Floating Action Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="relative group">
          <Button
            size="lg"
            className="rounded-full h-14 w-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg"
          >
            <Plus className="h-6 w-6" />
          </Button>

          <div className="absolute bottom-16 right-0 bg-background border rounded-lg shadow-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
            <div className="flex flex-col gap-2 min-w-48">
              <Button variant="ghost" size="sm" className="justify-start gap-2">
                <MessageCircle className="h-4 w-4" />
                Challenge Friend
              </Button>
              <Button variant="ghost" size="sm" className="justify-start gap-2">
                <Share2 className="h-4 w-4" />
                Share Achievement
              </Button>
              <Button variant="ghost" size="sm" className="justify-start gap-2">
                <Target className="h-4 w-4" />
                Set New Goal
              </Button>
              <Button variant="ghost" size="sm" className="justify-start gap-2">
                <Zap className="h-4 w-4" />
                Practice Weak Area
              </Button>
              <Button variant="ghost" size="sm" className="justify-start gap-2">
                <Trophy className="h-4 w-4" />
                View Full Stats
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
