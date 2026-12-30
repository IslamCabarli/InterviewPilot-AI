import { api } from '../lib/axios'

export interface Answer {
  id: number
  question_id: number
  content: string
  score: number | null
  ai_feedback: string | null
}

export interface Question {
  id: number
  interview_id: number
  content: string
  order: number
  answer: Answer | null
}

export type InterviewLanguage = 'az' | 'en' | 'ru'

export interface Interview {
  id: number
  type: string
  difficulty: string
  language?: InterviewLanguage
  status: 'in_progress' | 'completed' | 'cancelled'
  questions: Question[]
}

export interface ScoreBreakdown {
  technical: number
  communication: number
  confidence: number
  problem_solving: number
  best_practices: number
}

export interface QuestionFeedbackItem {
  order: number
  question: string
  answer: string
  score: number
  feedback: string
  ideal_answer: string
}

export interface Report {
  id: number
  interview_id: number
  summary: string
  weak_points: string[]
  strong_points: string[]
  recommended_topics: string[]
  question_feedback?: QuestionFeedbackItem[]
}

export interface InterviewWithScore extends Interview {
  overall_score: number | null
  score_breakdown: {
    technical: number
    communication: number
    confidence: number
    problem_solving: number
    best_practices: number
  } | null
}

export const startInterview = async (
  type: string,
  difficulty: string,
  useCv = false,
  language: InterviewLanguage = 'en',
) => {
  const res = await api.post<{ interview: Interview; question: Question }>('/interviews', {
    type,
    difficulty,
    language,
    use_cv: useCv,
  })
  return res.data
}

export const submitAnswer = async (interviewId: number, questionId: number, content: string) => {
  const res = await api.post<{ question: Question }>(`/interviews/${interviewId}/answer`, {
    question_id: questionId,
    content,
  })
  return res.data
}

export const resumeInterview = async (interviewId: number) => {
  const res = await api.post<{ question: Question }>(`/interviews/${interviewId}/resume`)
  return res.data
}



export const getInterview = async (interviewId: number) => {
  const res = await api.get<{ interview: Interview }>(`/interviews/${interviewId}`)
  return res.data.interview
}

export const getActiveInterview = async () => {
  const res = await api.get<{ interview: Interview | null }>('/interviews/active')
  return res.data.interview
}

export const completeInterview = async (interviewId: number) => {
  const res = await api.post<{ interview: Interview; report: Report }>(
    `/interviews/${interviewId}/complete`
  )
  return res.data
}

export const getInterviewReport = async (interviewId: number) => {
  const res = await api.get<{ interview: InterviewWithScore; report: Report }>(
    `/interviews/${interviewId}/report`
  )
  return res.data
}