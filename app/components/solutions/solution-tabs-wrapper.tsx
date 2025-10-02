"use client"

import { useState, type ReactNode } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown, type LucideIcon } from "lucide-react"

export type TabConfig = {
  value: string
  label: string
  Icon: LucideIcon
  isPremium?: boolean
  component: ReactNode
}

type SolutionTabsWrapperProps = {
  tabsConfig: TabConfig[]
  defaultTab: string
}

export function SolutionTabsWrapper({ tabsConfig, defaultTab }: SolutionTabsWrapperProps) {
  const [activeTab, setActiveTab] = useState(defaultTab)
  const activeTabConfig = tabsConfig.find((tab) => tab.value === activeTab)

  return (
    <div className="w-full">
      {/* Desktop Tabs */}
      <div className="hidden sm:block">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList
            className="grid w-full"
            style={{ gridTemplateColumns: `repeat(${tabsConfig.length}, minmax(0, 1fr))` }}
          >
            {tabsConfig.map(({ value, label, Icon, isPremium }) => (
              <TabsTrigger key={value} value={value} className={isPremium ? "text-yellow-400" : ""}>
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Mobile Dropdown */}
      <div className="sm:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between bg-transparent">
              <span className="flex items-center">
                {activeTabConfig?.Icon && <activeTabConfig.Icon className="mr-2 h-4 w-4" />}
                {activeTabConfig?.label}
              </span>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[--radix-dropdown-menu-trigger-width]">
            {tabsConfig.map(({ value, label, Icon, isPremium }) => (
              <DropdownMenuItem
                key={value}
                onSelect={() => setActiveTab(value)}
                className={isPremium ? "text-yellow-400 focus:text-yellow-400" : ""}
              >
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Content */}
      <div className="mt-6">{activeTabConfig?.component}</div>
    </div>
  )
}
