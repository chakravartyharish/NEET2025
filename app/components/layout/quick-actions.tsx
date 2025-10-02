"use client"
import { Plus, FileText, Zap, Bot, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"

export function QuickActions() {
  const router = useRouter()

  const actions = [
    {
      name: "Start Practice",
      description: "Begin a quick practice session",
      icon: Zap,
      action: () => router.push("/quick-practice"),
    },
    {
      name: "Take Test",
      description: "Start a full question paper",
      icon: FileText,
      action: () => router.push("/papers"),
    },
    {
      name: "AI Tutor",
      description: "Get help from AI tutor",
      icon: Bot,
      action: () => router.push("/ai-tutor"),
    },
    {
      name: "Study Plan",
      description: "View your study schedule",
      icon: Calendar,
      action: () => router.push("/plan"),
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="lg" className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
            <Plus className="h-6 w-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {actions.map((action) => (
            <DropdownMenuItem key={action.name} onClick={action.action} className="flex items-start gap-3 p-3">
              <action.icon className="h-4 w-4 mt-0.5 text-muted-foreground" />
              <div className="flex flex-col">
                <span className="font-medium">{action.name}</span>
                <span className="text-xs text-muted-foreground">{action.description}</span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
