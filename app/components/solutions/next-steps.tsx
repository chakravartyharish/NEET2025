import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function NextSteps() {
  return (
    <Card className="mt-8 border-border bg-card text-white">
      <CardHeader className="text-center">
        <CardTitle className="text-foreground">Ready for the next challenge?</CardTitle>
        <CardDescription>Master more problems and boost your NEET preparation.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Button className="group w-full bg-blue-600 text-white hover:bg-blue-700 sm:w-auto">
          More From This Chapter
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
        <Button variant="secondary" className="w-full sm:w-auto">
          Full Chapter Test
        </Button>
      </CardContent>
    </Card>
  )
}
