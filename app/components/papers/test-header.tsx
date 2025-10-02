import { Badge } from "@/components/ui/badge"

export function TestHeader({ year, subject }: { year: string; subject: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-bold capitalize">
        NEET {year} - {subject}
      </h1>
      <div className="flex items-center gap-2 mt-1">
        <Badge variant="outline">Official Paper</Badge>
        <Badge variant="outline">45 Questions</Badge>
        <Badge variant="outline">60 Minutes</Badge>
      </div>
    </div>
  )
}
