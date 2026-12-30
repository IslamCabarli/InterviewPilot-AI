import type { InterviewLanguage } from '../../api/interview'

export interface ChatMessage {
  role: 'ai' | 'user'
  content: string
}

export interface SessionSeed {
  interviewId: number
  type: string
  difficulty: string
  language?: InterviewLanguage
  currentQuestionId: number | null
  messages: ChatMessage[]
  speakInitial: boolean
  needsResume?: boolean
}