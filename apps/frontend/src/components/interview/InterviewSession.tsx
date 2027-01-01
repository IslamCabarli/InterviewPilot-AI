import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Code2, Radio, Send, Volume2, VolumeX } from 'lucide-react'
import { useNavigate } from 'react-router'
import { completeInterview, resumeInterview, submitAnswer } from '../../api/interview'
import { transcribeAudio } from '../../api/speech'
import { useBillingStatus } from '../../billing/queries'
import { useAudioRecorder } from '../../hooks/useAudioRecorder'
import { useSpeech } from '../../hooks/useSpeech'
import { useAppTranslations } from '../../i18n/useAppTranslations'
import { createEcho } from '../../lib/echo'
import { getApiErrorMessage } from '../../lib/errors'
import { toast } from '../../lib/toast'
import AvatarOrb, { type AvatarState } from '../AvatarOrb'
import ChatBubble from '../ChatBubble'
import MicButton from '../MicButton'
import PageTransition from '../PageTransition'
import TypingIndicator from '../TypingIndicator'
import { Badge, Button, Modal, Textarea } from '../ui'
import { getDifficultyLabel, getTypeLabel } from './options'
import type { ChatMessage, SessionSeed } from './types'
import Waveform from './Waveform'

function extractCompleteSentences(buffer: string): { sentences: string[]; remainder: string } {
  const sentences: string[] = []
  let rest = buffer

  while (true) {
    const match = rest.match(/^(.*?[.!?])(?:\s+|$)|^(.*?)\n+/)
    if (!match) break

    const candidate = (match[1] ?? match[2] ?? '').trim()
    const consumedLength = match[0].length
    const isLineBreak = match[2] !== undefined

    // Avoid splitting very short fragments like "1." or "e.g." unless it's a line break or !/?
    if (!isLineBreak && candidate.length < 18 && !/[!?]$/.test(candidate)) {
      const nextChunk = rest.slice(consumedLength)
      const secondMatch = nextChunk.match(/^(.*?[.!?])(?:\s+|$)|^(.*?)\n+/)
      if (!secondMatch) break
      const combined = `${candidate} ${(secondMatch[1] ?? secondMatch[2] ?? '').trim()}`.trim()
      if (combined) sentences.push(combined)
      rest = nextChunk.slice(secondMatch[0].length)
      continue
    }

    if (candidate) sentences.push(candidate)
    rest = rest.slice(consumedLength)
  }

  return { sentences, remainder: rest }
}

const CODE_LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'php', label: 'PHP' },
  { value: 'python', label: 'Python' },
  { value: 'sql', label: 'SQL' },
  { value: 'go', label: 'Go' },
  { value: 'java', label: 'Java' },
  { value: 'bash', label: 'Bash' },
] as const

export default function InterviewSession({ seed }: { seed: SessionSeed }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { t } = useAppTranslations()

  const [messages, setMessages] = useState<ChatMessage[]>(seed.messages)
  const [currentQuestionId, setCurrentQuestionId] = useState<number | null>(seed.currentQuestionId)
  const [input, setInput] = useState('')
  const [composerMode, setComposerMode] = useState<'text' | 'code'>('text')
  const [codeLang, setCodeLang] = useState<string>('javascript')
  const [codeValue, setCodeValue] = useState('')
  const [streamingText, setStreamingText] = useState('')
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const streamSpeechRef = useRef({ buffer: '', streamedAny: false })
  const resumedRef = useRef(false)
  const initialSpokenRef = useRef(false)
  const mountedRef = useRef(true)
  const transcribeAbortRef = useRef<AbortController | null>(null)
  const currentQuestionIdRef = useRef<number | null>(currentQuestionId)
  const messagesLengthRef = useRef(messages.length)
  const { data: billing } = useBillingStatus()
  const canUseVoice = billing?.limits.voice ?? false
  const canUseVoiceRef = useRef(canUseVoice)
  useEffect(() => {
    canUseVoiceRef.current = canUseVoice
  }, [canUseVoice])
  useEffect(() => {
    currentQuestionIdRef.current = currentQuestionId
  }, [currentQuestionId])
  useEffect(() => {
    messagesLengthRef.current = messages.length
  }, [messages.length])
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      transcribeAbortRef.current?.abort()
    }
  }, [])

  const { isRecording, stream, startRecording, stopRecording } = useAudioRecorder()
  const autoListenRef = useRef<() => void>(() => {})

  const {
    enabled: voiceEnabled,
    speed: voiceSpeed,
    handsFree,
    isSpeaking,
    speak,
    enqueue: enqueueSpeech,
    stop: stopSpeaking,
    toggle: toggleVoice,
    cycleSpeed: cycleVoiceSpeed,
    toggleHandsFree,
  } = useSpeech({
    language: seed.language ?? 'en',
    onIdle: () => {
      autoListenRef.current()
    },
  })

  const applyAiQuestion = (question: { id: number; content: string }) => {
    setCurrentQuestionId(question.id)
    setMessages((prev) => {
      const last = prev[prev.length - 1]
      if (last?.role === 'ai' && last.content === question.content) return prev
      return [...prev, { role: 'ai', content: question.content }]
    })
    setStreamingText('')

    const speechState = streamSpeechRef.current
    if (canUseVoiceRef.current) {
      if (!speechState.streamedAny) {
        speak(question.content)
      } else if (speechState.buffer.trim()) {
        enqueueSpeech(speechState.buffer)
      }
    }
    streamSpeechRef.current = { buffer: '', streamedAny: false }
  }

  const answerMutation = useMutation({
    mutationFn: ({
      questionId,
      content,
    }: {
      questionId: number
      content: string
      rollbackMode?: 'text' | 'code'
      rollbackNote?: string
      rollbackCode?: string
    }) => submitAnswer(seed.interviewId, questionId, content),
    onSuccess: ({ question }) => {
      applyAiQuestion(question)
    },
    onError: (error, { content, rollbackMode, rollbackNote, rollbackCode }) => {
      setStreamingText('')
      streamSpeechRef.current = { buffer: '', streamedAny: false }
      stopSpeaking()
      setMessages((prev) => {
        const last = prev[prev.length - 1]
        return last?.role === 'user' && last.content === content ? prev.slice(0, -1) : prev
      })
      if (rollbackMode === 'code') {
        if (rollbackCode) setCodeValue((current) => (current.trim() ? current : rollbackCode))
        if (rollbackNote) setInput((current) => (current.trim() ? current : rollbackNote))
      } else {
        setInput((current) => (current.trim() ? current : content))
      }
      toast.error(getApiErrorMessage(error, t.interview.toastSendError))
    },
  })

  const resumeMutation = useMutation({
    mutationFn: () => resumeInterview(seed.interviewId),
    onSuccess: ({ question }) => {
      applyAiQuestion(question)
    },
    onError: (error) => {
      setStreamingText('')
      streamSpeechRef.current = { buffer: '', streamedAny: false }
      stopSpeaking()
      toast.error(getApiErrorMessage(error, t.interview.toastResumeError))
    },
  })

  const [isFinishing, setIsFinishing] = useState(false)
  const isCompletingRef = useRef(false)

  const completeMutation = useMutation({
    mutationFn: () => completeInterview(seed.interviewId),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['active-interview'] })
      void queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] })
      void queryClient.invalidateQueries({ queryKey: ['gamification-stats'] })
      void queryClient.invalidateQueries({ queryKey: ['recent-interviews'] })
      navigate(`/interviews/${seed.interviewId}/report`)
    },
    onError: (error) => {
      isCompletingRef.current = false
      setIsFinishing(false)
      toast.error(getApiErrorMessage(error, t.interview.toastCompleteError))
    },
  })

  const isCompleting = isFinishing || completeMutation.isPending || completeMutation.isSuccess

  const handleCompleteInterview = () => {
    if (isCompletingRef.current) return
    isCompletingRef.current = true
    setIsFinishing(true)
    stopSpeaking()
    if (isRecording) {
      void stopRecording().catch(() => {})
    }
    completeMutation.mutate()
  }

  useEffect(() => {
    const echo = createEcho()
    if (!echo) return

    echo
      .private(`interview.${seed.interviewId}`)
      .listen('.AiResponseChunk', (data: { chunk: string; done: boolean }) => {
        if (!data.done) {
          setStreamingText((prev) => prev + data.chunk)
          if (!canUseVoiceRef.current) return
          const { sentences, remainder } = extractCompleteSentences(
            streamSpeechRef.current.buffer + data.chunk,
          )
          streamSpeechRef.current.buffer = remainder
          for (const sentence of sentences) {
            streamSpeechRef.current.streamedAny = true
            enqueueSpeech(sentence)
          }
        } else if (canUseVoiceRef.current && streamSpeechRef.current.buffer.trim()) {
          const tail = streamSpeechRef.current.buffer.trim()
          streamSpeechRef.current.buffer = ''
          streamSpeechRef.current.streamedAny = true
          enqueueSpeech(tail)
        }
      })

    return () => {
      echo.leave(`interview.${seed.interviewId}`)
      echo.disconnect()
    }
  }, [seed.interviewId, enqueueSpeech])

  useEffect(() => {
    if (seed.needsResume && !resumedRef.current) {
      resumedRef.current = true
      resumeMutation.mutate()
    }
  }, [seed.needsResume, resumeMutation])

  useEffect(() => {
    if (
      !seed.speakInitial ||
      !canUseVoice ||
      initialSpokenRef.current ||
      messagesLengthRef.current !== seed.messages.length
    ) {
      return
    }
    initialSpokenRef.current = true
    const last = seed.messages[seed.messages.length - 1]
    if (last?.role === 'ai') speak(last.content)
  }, [seed, speak, canUseVoice])

  const isThinking = answerMutation.isPending || resumeMutation.isPending

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: streamingText ? 'auto' : 'smooth',
      block: 'end',
    })
  }, [messages, streamingText, isThinking])

  const avatarState: AvatarState = isRecording
    ? 'listening'
    : isSpeaking
      ? 'speaking'
      : isThinking
        ? 'thinking'
        : 'idle'

  const answeredCount = messages.filter((message) => message.role === 'user').length
  const hasPayload = composerMode === 'code' ? codeValue.trim().length > 0 : input.trim().length > 0
  const canSend =
    hasPayload &&
    currentQuestionId !== null &&
    !isThinking &&
    !isRecording &&
    !isTranscribing &&
    !isCompleting

  const sendContent = (
    rawContent: string,
    rollback?: { rollbackMode: 'text' | 'code'; rollbackNote?: string; rollbackCode?: string },
  ) => {
    const content = rawContent.trim()
    const activeQuestionId = currentQuestionIdRef.current
    if (!content || activeQuestionId === null || isCompletingRef.current || !mountedRef.current) return

    streamSpeechRef.current = { buffer: '', streamedAny: false }
    stopSpeaking()
    setMessages((prev) => [...prev, { role: 'user', content }])
    setInput('')
    setCodeValue('')
    answerMutation.mutate({ questionId: activeQuestionId, content, ...rollback })
  }

  const handleSend = () => {
    if (!canSend) return
    if (composerMode === 'code') {
      const rawCode = codeValue
      const rawNote = input.trim()
      const fenced = `\`\`\`${codeLang}\n${rawCode.trimEnd()}\n\`\`\``
      sendContent(rawNote ? `${rawNote}\n\n${fenced}` : fenced, {
        rollbackMode: 'code',
        rollbackNote: rawNote,
        rollbackCode: rawCode,
      })
      return
    }
    sendContent(input, { rollbackMode: 'text' })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      handleSend()
    }
  }

  const handleCodeKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault()
      const el = event.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      const next = codeValue.slice(0, start) + '  ' + codeValue.slice(end)
      setCodeValue(next)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2
      })
      return
    }
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      handleSend()
    }
  }

  const finishRecordingAndTranscribe = async (autoSend = false) => {
    try {
      const audio = await stopRecording()
      if (!mountedRef.current || isCompletingRef.current) return
      if (audio.size < 1000) {
        toast.info(t.interview.toastSpeechUnrecognized)
        return
      }
      setIsTranscribing(true)
      transcribeAbortRef.current?.abort()
      const controller = new AbortController()
      transcribeAbortRef.current = controller
      const text = (await transcribeAudio(audio, seed.language ?? 'en', controller.signal)).trim()
      if (!mountedRef.current || isCompletingRef.current) return

      if (text) {
        if (autoSend && currentQuestionIdRef.current !== null) {
          sendContent(text, { rollbackMode: 'text' })
        } else {
          setInput((prev) => (prev.trim() ? `${prev.trim()} ${text}` : text))
        }
      } else {
        toast.info(t.interview.toastSpeechUnrecognized)
      }
    } catch (error) {
      if (mountedRef.current && !isCompletingRef.current) {
        toast.error(getApiErrorMessage(error, t.interview.toastTranscribeError))
      }
    } finally {
      if (mountedRef.current) {
        setIsTranscribing(false)
      }
    }
  }

  const finishRecordingRef = useRef(finishRecordingAndTranscribe)
  useEffect(() => {
    finishRecordingRef.current = finishRecordingAndTranscribe
  })

  const startHandsFreeRecording = async () => {
    if (!mountedRef.current || isCompletingRef.current) return
    try {
      stopSpeaking()
      await startRecording({
        silenceMs: 2200,
        onSilence: () => {
          void finishRecordingRef.current(true)
        },
      })
    } catch {
      if (mountedRef.current) {
        toast.error(t.interview.toastMicError)
      }
    }
  }

  useEffect(() => {
    autoListenRef.current = () => {
      if (
        canUseVoice &&
        voiceEnabled &&
        handsFree &&
        !isThinking &&
        !isRecording &&
        !isTranscribing &&
        !isCompleting &&
        currentQuestionId !== null &&
        composerMode === 'text'
      ) {
        void startHandsFreeRecording()
      }
    }
  })

  const handleMicClick = async () => {
    if (isCompletingRef.current || isCompleting) return
    if (isRecording) {
      await finishRecordingAndTranscribe(handsFree)
      return
    }

    if (handsFree) {
      await startHandsFreeRecording()
      return
    }

    try {
      stopSpeaking()
      await startRecording()
    } catch {
      toast.error(t.interview.toastMicError)
    }
  }

  return (
    <PageTransition className="h-full">
      <div className="flex h-full w-full flex-col px-4 sm:px-8 lg:px-12">

        <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border py-2.5 sm:flex-nowrap sm:gap-3 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="shrink-0">
              <AvatarOrb state={avatarState} size="sm" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-display text-base font-semibold tracking-tight sm:text-lg">
                {t.interview.sessionTitle(getTypeLabel(seed.type))}
              </h1>
              <div className="mt-0.5 sm:mt-1">
                <Badge>{getDifficultyLabel(seed.difficulty)}</Badge>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {canUseVoice && voiceEnabled && (
              <Button
                variant={handsFree ? 'primary' : 'ghost'}
                size="sm"
                className="gap-1 px-2 text-xs"
                onClick={toggleHandsFree}
                disabled={isCompleting}
                aria-label={t.interview.handsFreeAria}
                aria-pressed={handsFree}
                title={t.interview.handsFreeTitle}
              >
                <Radio className="h-3.5 w-3.5" aria-hidden />
                <span className="hidden sm:inline">{t.interview.handsFreeShort}</span>
              </Button>
            )}
            {canUseVoice && voiceEnabled && (
              <Button
                variant="ghost"
                size="sm"
                className="px-2 font-mono text-xs"
                onClick={cycleVoiceSpeed}
                disabled={isCompleting}
                aria-label={t.interview.speechSpeedAria}
                title={t.interview.speechSpeedTitle}
              >
                {voiceSpeed}x
              </Button>
            )}
            {canUseVoice && (
              <Button
                variant="ghost"
                size="sm"
                className="w-8 px-0"
                onClick={toggleVoice}
                disabled={isCompleting}
                aria-label={t.interview.aiVoiceToggleAria}
                aria-pressed={voiceEnabled}
                title={voiceEnabled ? t.interview.aiVoiceMuteTitle : t.interview.aiVoiceUnmuteTitle}
              >
                {voiceEnabled ? (
                  <Volume2 className="h-4 w-4" aria-hidden />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden />
                )}
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setConfirmOpen(true)}
              disabled={isThinking || isRecording || isTranscribing || isCompleting}
              loading={completeMutation.isPending}
            >
              {isCompleting ? (
                t.interview.evaluating
              ) : (
                <>
                  <span className="sm:hidden">{t.interview.finishShort}</span>
                  <span className="hidden sm:inline">{t.interview.finishFull}</span>
                </>
              )}
            </Button>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto py-4">
          <div
            role="log"
            aria-live="polite"
            aria-label={t.interview.conversationAria}
            className="flex flex-col gap-5 pb-4"
          >
            {messages.map((message, index) => (
              <ChatBubble key={index} role={message.role} content={message.content} />
            ))}

            {streamingText && (
              <div aria-hidden="true">
                <ChatBubble role="ai" content={streamingText} streaming />
              </div>
            )}

            {isThinking && !streamingText && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="shrink-0 border-t border-border py-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label={t.interview.answerModeAria}
              className="inline-flex rounded-md border border-border p-0.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={composerMode === 'text'}
                disabled={isCompleting}
                onClick={() => setComposerMode('text')}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  composerMode === 'text'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {t.interview.modeText}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={composerMode === 'code'}
                disabled={isCompleting}
                onClick={() => setComposerMode('code')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  composerMode === 'code'
                    ? 'bg-accent text-accent-foreground'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden />
                {t.interview.modeCode}
              </button>
            </div>

            {composerMode === 'code' && (
              <select
                aria-label={t.interview.codeLanguageAria}
                value={codeLang}
                disabled={isCompleting}
                onChange={(event) => setCodeLang(event.target.value)}
                className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-text-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                {CODE_LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          {composerMode === 'code' ? (
            <div className="space-y-2">
              <textarea
                aria-label={t.interview.codeEditorAria}
                rows={7}
                spellCheck={false}
                value={codeValue}
                disabled={isCompleting}
                onChange={(event) => setCodeValue(event.target.value)}
                onKeyDown={handleCodeKeyDown}
                placeholder={isCompleting ? t.interview.evaluating : t.interview.codePlaceholder}
                className="w-full resize-y rounded-md border border-border bg-[#0e0f12] p-3 font-mono text-xs leading-relaxed text-[#ececee] placeholder:text-[#656a73] focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  aria-label={t.interview.codeNoteAria}
                  value={input}
                  disabled={isCompleting}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder={t.interview.codeNotePlaceholder}
                  className="min-w-0 flex-1 rounded-md border border-border bg-surface px-3 py-2 text-xs text-text-primary placeholder:text-text-secondary focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                />
                <Button onClick={handleSend} disabled={!canSend} aria-label={t.interview.sendCode}>
                  <Send className="h-4 w-4" aria-hidden />
                  <span>{t.interview.sendCode}</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-end gap-2">
              {canUseVoice && (
                <MicButton
                  isRecording={isRecording}
                  isProcessing={isTranscribing}
                  disabled={isCompleting || isThinking}
                  onClick={handleMicClick}
                />
              )}

              <div className="min-w-0 flex-1">
                {isRecording ? (
                  <div className="flex h-[58px] items-center gap-4 rounded-md border border-danger/40 bg-surface px-4">
                    <Waveform stream={stream} />
                    <span className="shrink-0 font-mono text-xs text-text-secondary">
                      {handsFree ? t.interview.listeningAuto : t.interview.listening}
                    </span>
                  </div>
                ) : (
                  <Textarea
                    aria-label={t.interview.answerAria}
                    rows={2}
                    value={input}
                    disabled={isTranscribing || isCompleting}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={
                      isCompleting
                        ? t.interview.evaluating
                        : isTranscribing
                          ? t.interview.transcribingPlaceholder
                          : canUseVoice
                            ? t.interview.textVoicePlaceholder
                            : t.interview.textOnlyPlaceholder
                    }
                  />
                )}
              </div>

              <Button
                onClick={handleSend}
                disabled={!canSend}
                aria-label={t.interview.send}
                className="w-10 px-0 sm:w-auto sm:px-4"
              >
                <Send className="h-4 w-4" aria-hidden />
                <span className="hidden sm:inline">{t.interview.send}</span>
              </Button>
            </div>
          )}

          <p className="mt-2 hidden text-xs text-text-secondary sm:block">
            {composerMode === 'code' ? t.interview.codeShortcutHint : t.interview.textShortcutHint}
          </p>
        </div>

        <Modal
          open={confirmOpen}
          onClose={() => {
            if (!isCompleting) setConfirmOpen(false)
          }}
          dismissible={!isCompleting}
          title={t.interview.finishModalTitle}
        >
          <p className="text-sm leading-relaxed text-text-secondary">
            {answeredCount === 0 ? t.interview.finishModalNoAnswers : t.interview.finishModalDefault}
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Button
              variant="ghost"
              onClick={() => setConfirmOpen(false)}
              disabled={isCompleting}
            >
              {t.common.continue}
            </Button>
            <Button
              onClick={handleCompleteInterview}
              disabled={isCompleting}
              loading={completeMutation.isPending}
            >
              {t.interview.finishModalConfirm}
            </Button>
          </div>
        </Modal>
      </div>
    </PageTransition>
  )
}