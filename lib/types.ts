export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          subscription_type: "free" | "premium"
          subscription_expires_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_type?: "free" | "premium"
          subscription_expires_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_type?: "free" | "premium"
          subscription_expires_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      subjects: {
        Row: {
          id: string
          name: string
          code: string
          color: string
          icon: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          code: string
          color: string
          icon: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          code?: string
          color?: string
          icon?: string
          created_at?: string
        }
      }
      years: {
        Row: {
          id: string
          year: number
          exam_date: string
          total_questions: number
          duration_minutes: number
          created_at: string
        }
        Insert: {
          id?: string
          year: number
          exam_date: string
          total_questions: number
          duration_minutes: number
          created_at?: string
        }
        Update: {
          id?: string
          year?: number
          exam_date?: string
          total_questions?: number
          duration_minutes?: number
          created_at?: string
        }
      }
      questions: {
        Row: {
          id: string
          year_id: string
          subject_id: string
          question_number: number
          question_text: string
          question_image_url: string | null
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          correct_answer: "A" | "B" | "C" | "D"
          explanation: string
          difficulty_level: "easy" | "medium" | "hard"
          topics: string[]
          created_at: string
        }
        Insert: {
          id?: string
          year_id: string
          subject_id: string
          question_number: number
          question_text: string
          question_image_url?: string | null
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          correct_answer: "A" | "B" | "C" | "D"
          explanation: string
          difficulty_level: "easy" | "medium" | "hard"
          topics: string[]
          created_at?: string
        }
        Update: {
          id?: string
          year_id?: string
          subject_id?: string
          question_number?: number
          question_text?: string
          question_image_url?: string | null
          option_a?: string
          option_b?: string
          option_c?: string
          option_d?: string
          correct_answer?: "A" | "B" | "C" | "D"
          explanation?: string
          difficulty_level?: "easy" | "medium" | "hard"
          topics?: string[]
          created_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          question_id: string
          selected_answer: "A" | "B" | "C" | "D" | null
          is_correct: boolean | null
          time_spent_seconds: number
          attempts: number
          last_attempted_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question_id: string
          selected_answer?: "A" | "B" | "C" | "D" | null
          is_correct?: boolean | null
          time_spent_seconds: number
          attempts?: number
          last_attempted_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          question_id?: string
          selected_answer?: "A" | "B" | "C" | "D" | null
          is_correct?: boolean | null
          time_spent_seconds?: number
          attempts?: number
          last_attempted_at?: string
          created_at?: string
        }
      }
      bookmarks: {
        Row: {
          id: string
          user_id: string
          question_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          question_id?: string
          created_at?: string
        }
      }
      test_sessions: {
        Row: {
          id: string
          user_id: string
          year_id: string
          subject_ids: string[]
          started_at: string
          completed_at: string | null
          total_questions: number
          correct_answers: number
          time_spent_seconds: number
          score_percentage: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          year_id: string
          subject_ids: string[]
          started_at?: string
          completed_at?: string | null
          total_questions: number
          correct_answers?: number
          time_spent_seconds?: number
          score_percentage?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          year_id?: string
          subject_ids?: string[]
          started_at?: string
          completed_at?: string | null
          total_questions?: number
          correct_answers?: number
          time_spent_seconds?: number
          score_percentage?: number
          created_at?: string
        }
      }
      papers: {
        Row: {
          id: string
          year: string
          subject: string
          title: string
          total_questions: number
          duration: number
          difficulty: "easy" | "medium" | "hard"
          created_at: string
        }
        Insert: {
          id?: string
          year: string
          subject: string
          title: string
          total_questions: number
          duration: number
          difficulty: "easy" | "medium" | "hard"
          created_at?: string
        }
        Update: {
          id?: string
          year?: string
          subject?: string
          title?: string
          total_questions?: number
          duration?: number
          difficulty?: "easy" | "medium" | "hard"
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: number
          title: string
          description: string
          type: "info" | "success" | "warning" | "error"
          read: boolean
          created_at: string
        }
        Insert: {
          id?: number
          title: string
          description: string
          type?: "info" | "success" | "warning" | "error"
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: number
          title?: string
          description?: string
          type?: "info" | "success" | "warning" | "error"
          read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  subscription: "free" | "premium"
  isPremium?: boolean
  streak: number
  totalQuestions: number
  correctAnswers: number
  freeQuestionsUsed: {
    physics: number
    chemistry: number
    biology: number
  }
  bookmarks: string[]
  progress: Progress[]
  createdAt: string
}

export interface Subject {
  id: string
  name: string
  icon: string
  color: string
}

export interface Year {
  year: string
  papers: Paper[]
}

export interface Question {
  id: string
  year: string
  subject: string
  questionNumber: number
  questionText: string
  options: string[]
  correctAnswer: number
  difficulty: "easy" | "medium" | "hard"
  solution: Solution
}

export interface Solution {
  stepByStep: string[]
  explanation: string
  keyPoints: string[]
  relatedConcepts: string[]
}

export interface Paper {
  id: string
  year: string
  subjects: string[]
  totalQuestions: number
  duration: number
  maxMarks: number
}

export interface Progress {
  questionId: string
  year: string
  subject: string
  isCorrect: boolean
  timeSpent: number
  completedAt: string
}

export interface Bookmark {
  id: string
  user_id: string
  question_id: string
  created_at: string
  question?: Question
  notes?: string
}

export interface Notification {
  id: number
  title: string
  description: string
}
