"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

const pathNameMap: Record<string, string> = {
  dashboard: "Dashboard",
  papers: "Question Papers",
  practice: "Practice Hub",
  performance: "Performance Analytics",
  bookmarks: "Bookmarks",
  profile: "Profile & Settings",
  plan: "Study Plan",
  review: "Solution Review",
  "ai-tutor": "AI Tutor",
  "quick-practice": "Quick Practice",
  leaderboard: "Leaderboard",
  settings: "Settings",
}

export function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)

  // Don't show breadcrumbs on home or dashboard
  if (segments.length === 0 || segments[0] === "dashboard") {
    return null
  }

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      <Link href="/dashboard" className="flex items-center hover:text-foreground transition-colors">
        <Home className="h-4 w-4" />
        <span className="ml-1">Home</span>
      </Link>

      {segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/")
        const isLast = index === segments.length - 1
        const name = pathNameMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1)

        return (
          <div key={segment} className="flex items-center">
            <ChevronRight className="h-4 w-4 mx-1" />
            {isLast ? (
              <span className="font-medium text-foreground">{name}</span>
            ) : (
              <Link href={href} className="hover:text-foreground transition-colors">
                {name}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}
