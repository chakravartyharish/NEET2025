import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

const activities = [
  { subject: "Physics", year: 2023, score: "320/720", time: "2 days ago" },
  { subject: "Chemistry", year: 2023, score: "450/720", time: "4 days ago" },
  { subject: "Botany", year: 2022, score: "280/720", time: "1 week ago" },
  { subject: "Zoology", year: 2022, score: "510/720", time: "1 week ago" },
]

export function RecentActivity() {
  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-center">
            <Avatar className="h-9 w-9">
              <AvatarImage src={`/placeholder.svg?width=36&height=36&query=${activity.subject}`} alt="Avatar" />
              <AvatarFallback>{activity.subject.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="ml-4 space-y-1">
              <p className="text-sm font-medium leading-none">
                NEET {activity.year} - {activity.subject}
              </p>
              <p className="text-sm text-muted-foreground">Completed {activity.time}</p>
            </div>
            <div className="ml-auto font-medium">{activity.score}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
