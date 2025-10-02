export interface User {
  name: string
  email: string
  isPremium: boolean
}

export interface Question {
  id: number
  question: string
  options: string[]
  answer: string
  solution: string
}
