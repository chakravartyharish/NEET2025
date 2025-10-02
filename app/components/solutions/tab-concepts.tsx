import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BrainCircuit, BookOpen, GraduationCap } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface ConceptCardProps {
  title: string
  description: React.ReactNode
  icon?: React.ReactNode
}

const ConceptCard = ({ title, description, icon }: ConceptCardProps) => (
  <Card className="bg-muted/30 transition-all duration-300 hover:border-primary/50 hover:bg-muted/50">
    <CardHeader className="flex flex-row items-center gap-3 pb-2">
      {icon || <BookOpen className="h-5 w-5 text-primary" />}
      <CardTitle className="text-base font-medium text-primary">{title}</CardTitle>
    </CardHeader>
    <CardContent className="text-sm text-muted-foreground">{description}</CardContent>
  </Card>
)

interface ReferenceItem {
  title: string
  source: string
  link?: string
}

interface TabConceptsProps {
  introduction: string
  concepts: {
    title: string
    description: React.ReactNode
    icon?: React.ReactNode
  }[]
  importance: string
  references?: ReferenceItem[]
}

export function TabConcepts({ introduction, concepts, importance, references }: TabConceptsProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-primary" />
            <CardTitle>Concept Overview</CardTitle>
          </div>
          <CardDescription>Essential theory behind this problem</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90">{introduction}</p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Key Concepts</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {concepts.map((concept, i) => (
            <ConceptCard key={i} title={concept.title} description={concept.description} icon={concept.icon} />
          ))}
        </div>
      </div>

      <Card className="border-primary/30 bg-primary/5 dark:bg-primary/10">
        <CardHeader>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <CardTitle className="text-base font-medium text-primary">Exam Importance</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-foreground/90">{importance}</CardContent>
      </Card>

      {references && references.length > 0 && (
        <div className="space-y-4">
          <Separator />
          <h3 className="text-sm font-medium text-muted-foreground">Further Reading</h3>
          <ul className="space-y-2 text-sm">
            {references.map((ref, i) => (
              <li key={i} className="text-muted-foreground">
                {ref.title} -{" "}
                {ref.link ? (
                  <a href={ref.link} className="text-primary hover:underline">
                    {ref.source}
                  </a>
                ) : (
                  ref.source
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
