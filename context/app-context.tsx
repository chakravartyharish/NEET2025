"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { mockApi } from "@/lib/mock-api"
import type { User } from "@/lib/types"
import { toast } from "sonner"

interface AppContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => Promise<void>
  updateUser: (data: Partial<User>) => Promise<void>
  refreshUser: () => Promise<void>
  upgradeModalOpen: boolean
  setUpgradeModalOpen: (open: boolean) => void
  getRemainingFreeQuestions: (subject: "physics" | "chemistry" | "biology") => number
  incrementFreeQuestionUsage: (subject: "physics" | "chemistry" | "biology") => Promise<void>
  checkAccess: (isPremium: boolean) => boolean
  canAccessQuestion: (year: string, subject: string, questionId: number) => boolean
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const FREE_QUESTIONS_LIMIT = 5

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false)

  useEffect(() => {
    loadUser()
  }, [])

  const loadUser = async () => {
    try {
      const currentUser = await mockApi.getCurrentUser()
      setUser(currentUser)
    } catch (error) {
      console.error("Failed to load user:", error)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const loggedInUser = await mockApi.signIn(email, password)
      setUser(loggedInUser)
      toast.success("Welcome back!")
    } catch (error) {
      toast.error("Invalid credentials")
      throw error
    }
  }

  const signUp = async (email: string, password: string, name: string) => {
    try {
      const newUser = await mockApi.signUp(email, password, name)
      setUser(newUser)
      toast.success("Account created successfully!")
    } catch (error) {
      toast.error("Failed to create account")
      throw error
    }
  }

  const signOut = async () => {
    try {
      await mockApi.signOut()
      setUser(null)
      toast.success("Signed out successfully")
    } catch (error) {
      toast.error("Failed to sign out")
    }
  }

  const updateUser = async (data: Partial<User>) => {
    if (!user) return
    try {
      const updatedUser = await mockApi.updateUser(user.id, data)
      setUser(updatedUser)
      toast.success("Profile updated")
    } catch (error) {
      toast.error("Failed to update profile")
      throw error
    }
  }

  const refreshUser = async () => {
    await loadUser()
  }

  const getRemainingFreeQuestions = (subject: "physics" | "chemistry" | "biology"): number => {
    if (!user) return 0
    if (user.subscription === "premium") return Number.POSITIVE_INFINITY
    const used = user.freeQuestionsUsed[subject] || 0
    return Math.max(0, FREE_QUESTIONS_LIMIT - used)
  }

  const incrementFreeQuestionUsage = async (subject: "physics" | "chemistry" | "biology") => {
    if (!user || user.subscription === "premium") return

    const currentUsage = user.freeQuestionsUsed[subject] || 0
    await updateUser({
      freeQuestionsUsed: {
        ...user.freeQuestionsUsed,
        [subject]: currentUsage + 1,
      },
    })
  }

  const checkAccess = (isPremium: boolean): boolean => {
    if (!user) return false
    if (!isPremium) return true
    return user.subscription === "premium"
  }

  const canAccessQuestion = (year: string, subject: string, questionId: number): boolean => {
    if (!user) return false

    // Premium users can access everything
    if (user.subscription === "premium") return true

    // Free users can only access 2024 papers
    if (year !== "2024") return false

    // Free users can only access questions 1-5
    if (questionId > 5) return false

    return true
  }

  const value: AppContextType = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    updateUser,
    refreshUser,
    upgradeModalOpen,
    setUpgradeModalOpen,
    getRemainingFreeQuestions,
    incrementFreeQuestionUsage,
    checkAccess,
    canAccessQuestion,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
