import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowRight } from "lucide-react"

export function ContinueLearning() {
  return (
    <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
      <CardHeader>
        <CardTitle className="text-2xl">Continue where you left off</CardTitle>
        <CardDescription className="text-primary-foreground/80">
          You were attempting the NEET 2024 Physics paper.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm">Progress</span>
          <span className="text-sm font-bold">21 / 45 Questions</span>
        </div>
        <Progress value={46} className="w-full [&>div]:bg-primary-foreground" />
        <Button variant="secondary" className="mt-6 w-full sm:w-auto">
          Resume Test <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}
