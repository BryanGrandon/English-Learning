export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  type: 'multiple-choice' | 'true-false'
  question: string
  options: QuizOption[]
  correctAnswer: string
  explanation?: string
}

export interface Quiz {
  lessonKey: string
  title: string
  description?: string
  questions: QuizQuestion[]
}
