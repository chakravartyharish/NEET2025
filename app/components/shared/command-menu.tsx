"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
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

const commands = [
  {
    group: "Navigation",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
      { name: "Question Papers", href: "/papers", icon: FileText },
      { name: "Practice Hub", href: "/practice", icon: Dumbbell },
      { name: "Performance", href: "/performance", icon: TrendingUp },
      { name: "Bookmarks", href: "/bookmarks", icon: Bookmark },
      { name: "Study Plan", href: "/plan", icon: Calendar },
    ],
  },
  {
    group: "AI Tools",
    items: [
      { name: "AI Tutor", href: "/ai-tutor", icon: Bot },
      { name: "Quick Practice", href: "/quick-practice", icon: Zap },
      { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    ],
  },
  {
    group: "Account",
    items: [
      { name: "Profile", href: "/profile", icon: User },
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
]

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false)
    command()
  }, [])

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {commands.map((group) => (
          <React.Fragment key={group.group}>
            <CommandGroup heading={group.group}>
              {group.items.map((item) => (
                <CommandItem key={item.name} onSelect={() => runCommand(() => router.push(item.href))}>
                  <item.icon className="mr-2 h-4 w-4" />
                  <span>{item.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
          </React.Fragment>
        ))}
      </CommandList>
    </CommandDialog>
  )
}
