"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Crown, Video, BookOpen, Target, AlertTriangle } from "lucide-react"
import { useApp } from "@/context/app-context"

export function PremiumBanner() {
  const { user, setUpgradeModalOpen } = useApp()

  const handleUpgradeClick = () => {
    console.log("Premium banner upgrade clicked!")
    setUpgradeModalOpen(true)
  }

  if (user?.isPremium) {
    return null // Don't show banner for premium users
  }

  return (
    <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10 mb-6">
      <CardHeader className="text-center pb-4">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-orange-500">
          <Crown className="h-6 w-6 text-white" />
        </div>
        <CardTitle className="text-xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
          Unlock Premium Content
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-muted-foreground mb-6">
          Get access to video explanations, expert tips, common mistakes, and related practice questions.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="flex flex-col items-center gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <Video className="h-5 w-5 text-blue-500" />
            <span className="text-xs font-medium">Video Explanations</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
            <Target className="h-5 w-5 text-green-500" />
            <span className="text-xs font-medium">Practice Roadmap</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
            <BookOpen className="h-5 w-5 text-purple-500" />
            <span className="text-xs font-medium">Detailed Analysis</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <span className="text-xs font-medium">Error Analysis</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={handleUpgradeClick}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold"
            size="lg"
          >
            <Crown className="mr-2 h-4 w-4" />
            Upgrade to Premium
          </Button>
          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
