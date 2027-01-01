import { beforeEach, describe, expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import { completeInterview, resumeInterview, submitAnswer } from '../../api/interview'
import { useBillingStatus } from '../../billing/queries'
import { renderWithProviders, screen, waitFor } from '../../test/render'
import InterviewSession from './InterviewSession'
import type { SessionSeed } from './types'

vi.mock('../../api/interview', () => ({
  completeInterview: vi.fn(),
  resumeInterview: vi.fn(),
  submitAnswer: vi.fn(),
}))

vi.mock('../../api/speech', () => ({
  transcribeAudio: vi.fn(),
}))

vi.mock('../../billing/queries', () => ({
  useBillingStatus: vi.fn(),
}))

vi.mock('../../lib/echo', () => ({
  createEcho: () => ({
    private: () => ({ listen: vi.fn() }),
    leaveChannel: vi.fn(),
    disconnect: vi.fn(),
  }),
}))

const mockStopSpeaking = vi.fn()
vi.mock('../../hooks/useSpeech', () => ({
  useSpeech: () => ({
    enabled: true,
    speed: 1,
    handsFree: false,
    isSpeaking: false,
    speak: vi.fn(),
    enqueue: vi.fn(),
    stop: mockStopSpeaking,
    toggle: vi.fn(),
    cycleSpeed: vi.fn(),
    toggleHandsFree: vi.fn(),
  }),
}))

vi.mock('../../hooks/useAudioRecorder', () => ({
  useAudioRecorder: () => ({
    isRecording: false,
    stream: null,
    startRecording: vi.fn(),
    stopRecording: vi.fn(),
  }),
}))

const seed: SessionSeed = {
  interviewId: 42,
  type: 'backend',
  difficulty: 'medium',
  language: 'az',
  currentQuestionId: 101,
  messages: [{ role: 'ai', content: 'REST API nədir?' }],
  speakInitial: false,
  needsResume: false,
}

describe('InterviewSession', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    HTMLElement.prototype.scrollIntoView = vi.fn()
    HTMLDialogElement.prototype.showModal = function () {
      this.setAttribute('open', '')
    }
    HTMLDialogElement.prototype.close = function () {
      this.removeAttribute('open')
    }
    vi.mocked(useBillingStatus).mockReturnValue({
      data: {
        plan: 'pro',
        limits: { name: 'Pro', interviews_per_month: 20, voice: true, cv: true, full_report: true },
        usage: { interviews_used: 0, interviews_limit: 20 },
        subscription: null,
      },
    } as ReturnType<typeof useBillingStatus>)
    vi.mocked(resumeInterview).mockResolvedValue({
      question: { id: 101, interview_id: 42, content: 'REST API nədir?', order: 1, answer: null },
    })
  })

  it('locks messaging, voice input, and modal dismissal after pressing finish and get report', async () => {
    const user = userEvent.setup()
    let resolveComplete!: (value: Awaited<ReturnType<typeof completeInterview>>) => void
    vi.mocked(completeInterview).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveComplete = resolve
        }),
    )

    renderWithProviders(<InterviewSession seed={seed} />)

    const textarea = screen.getByLabelText('Cavabın')
    const micButton = screen.getByRole('button', { name: 'Mikrofonla danış' })
    const sendButton = screen.getByRole('button', { name: 'Göndər' })

    await user.type(textarea, 'Test cavab')
    expect(sendButton).toBeEnabled()
    expect(micButton).toBeEnabled()

    await user.click(screen.getByRole('button', { name: /Müsahibəni bitir/ }))
    await user.click(screen.getByRole('button', { name: 'Bitir və hesabat al' }))

    await waitFor(() => expect(completeInterview).toHaveBeenCalledWith(42))

    expect(mockStopSpeaking).toHaveBeenCalled()
    expect(textarea).toBeDisabled()
    expect(micButton).toBeDisabled()
    expect(sendButton).toBeDisabled()
    expect(screen.getByRole('tab', { name: 'Mətn' })).toBeDisabled()
    expect(screen.getByRole('tab', { name: 'Kod' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Bağla' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Davam et' })).toBeDisabled()
    expect(submitAnswer).not.toHaveBeenCalled()

    resolveComplete({
      interview: { id: 42, type: 'backend', difficulty: 'medium', status: 'completed', questions: [] },
      report: {} as Awaited<ReturnType<typeof completeInterview>>['report'],
    })
  })

  it('re-enables composer if completing the interview fails', async () => {
    const user = userEvent.setup()
    vi.mocked(completeInterview).mockRejectedValue(new Error('network error'))

    renderWithProviders(<InterviewSession seed={seed} />)

    await user.click(screen.getByRole('button', { name: /Müsahibəni bitir/ }))
    await user.click(screen.getByRole('button', { name: 'Bitir və hesabat al' }))

    await waitFor(() => expect(completeInterview).toHaveBeenCalledWith(42))

    await waitFor(() => {
      expect(screen.getByLabelText('Cavabın')).toBeEnabled()
      expect(screen.getByRole('button', { name: 'Mikrofonla danış' })).toBeEnabled()
      expect(screen.getByRole('button', { name: 'Bağla' })).toBeEnabled()
    })
  })
})
