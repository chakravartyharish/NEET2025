"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Home,
  BarChart3,
  FileText,
  Dumbbell,
  TrendingUp,
  Bookmark,
  Calendar,
  Bot,
  Zap,
  Trophy,
  User,
  Settings,
} from "lucide-react"
import { useApp } from "@/context/app-context"

const navigation = [
  {
    name: "Home",
    href: "/home",
    icon: Home,
    section: "main",
  },
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
    section: "main",
  },
  {
    name: "Question Papers",
    href: "/papers",
    icon: FileText,
    section: "main",
  },
  {
    name: "Practice Hub",
    href: "/practice",
    icon: Dumbbell,
    section: "main",
  },
  {
    name: "Performance",
    href: "/performance",
    icon: TrendingUp,
    section: "main",
  },
  {
    name: "Bookmarks",
    href: "/bookmarks",
    icon: Bookmark,
    section: "main",
  },
  {
    name: "Study Plan",
    href: "/plan",
    icon: Calendar,
    section: "main",
  },
  {
    name: "AI Tutor",
    href: "/ai-tutor",
    icon: Bot,
    section: "ai",
  },
  {
    name: "Quick Practice",
    href: "/quick-practice",
    icon: Zap,
    section: "ai",
  },
  {
    name: "Leaderboard",
    href: "/leaderboard",
    icon: Trophy,
    section: "ai",
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
    section: "account",
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
    section: "account",
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user } = useApp()

  if (!user) return null

  const mainItems = navigation.filter((item) => item.section === "main")
  const aiItems = navigation.filter((item) => item.section === "ai")
  const accountItems = navigation.filter((item) => item.section === "account")

  return (
    <div className="hidden lg:flex h-full w-64 flex-col border-r bg-background">
      {/* Logo */}
      <div className="flex h-14 items-center border-b px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">NeetPrep</span>
            <span className="text-xs text-muted-foreground">Learn Smart</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-2">
        {/* Main Section */}
        <div className="space-y-0.5">
          <div className="px-2 py-1">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">MAIN</h2>
          </div>
          {mainItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/home" && pathname.startsWith(item.href))

            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn("w-full justify-start h-8 px-2", isActive && "bg-secondary text-secondary-foreground")}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            )
          })}
        </div>

        <Separator className="my-2" />

        {/* AI Tools Section */}
        <div className="space-y-0.5">
          <div className="px-2 py-1">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AI TOOLS</h2>
          </div>
          {aiItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/home" && pathname.startsWith(item.href))

            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn("w-full justify-start h-8 px-2", isActive && "bg-secondary text-secondary-foreground")}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            )
          })}
        </div>

        <Separator className="my-2" />

        {/* Account Section */}
        <div className="space-y-0.5">
          <div className="px-2 py-1">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">ACCOUNT</h2>
          </div>
          {accountItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/home" && pathname.startsWith(item.href))

            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn("w-full justify-start h-8 px-2", isActive && "bg-secondary text-secondary-foreground")}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* User Info */}
      <div className="border-t p-2">
        <div className="flex items-center gap-2 rounded-lg p-2 text-sm">
          <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.isPremium ? "Premium" : "Free"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
