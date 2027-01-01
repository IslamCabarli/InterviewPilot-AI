import { useCallback, useEffect, useRef, useState } from 'react'
import type { InterviewLanguage } from '../api/interview'
import { synthesizeSpeech } from '../api/speech'
import { useVoicePreference } from '../lib/voicePreference'

export function useSpeech(options?: { language?: InterviewLanguage; onIdle?: () => void }) {
  const enabled = useVoicePreference((state) => state.enabled)
  const speed = useVoicePreference((state) => state.speed)
  const handsFree = useVoicePreference((state) => state.handsFree)
  const setEnabled = useVoicePreference((state) => state.setEnabled)
  const cycleSpeed = useVoicePreference((state) => state.cycleSpeed)
  const toggleHandsFree = useVoicePreference((state) => state.toggleHandsFree)

  const [isSpeaking, setIsSpeaking] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const activeUrlRef = useRef<string | null>(null)
  const sessionRef = useRef(0)
  const abortControllerRef = useRef<AbortController | null>(null)
  const resolvePlayRef = useRef<(() => void) | null>(null)
  const queueRef = useRef<Promise<string | null>[]>([])
  const drainingRef = useRef(false)
  const language = options?.language ?? 'en'
  const onIdle = options?.onIdle
  const languageRef = useRef<InterviewLanguage>(language)
  const onIdleRef = useRef(onIdle)

  useEffect(() => {
    languageRef.current = language
    onIdleRef.current = onIdle
  }, [language, onIdle])

  const releaseActiveUrl = useCallback(() => {
    if (activeUrlRef.current) {
      URL.revokeObjectURL(activeUrlRef.current)
      activeUrlRef.current = null
    }
  }, [])

  const teardown = useCallback(() => {
    sessionRef.current += 1
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    queueRef.current = []
    drainingRef.current = false
    const pendingResolve = resolvePlayRef.current
    resolvePlayRef.current = null
    if (audioRef.current) {
      audioRef.current.onended = null
      audioRef.current.onerror = null
      audioRef.current.pause()
      audioRef.current.removeAttribute('src')
    }
    releaseActiveUrl()
    pendingResolve?.()
  }, [releaseActiveUrl])

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
    }
    return audioRef.current
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed
    }
  }, [speed])

  const playUrl = useCallback(
    (url: string, sessionId: number): Promise<void> => {
      return new Promise((resolve) => {
        if (sessionId !== sessionRef.current) {
          URL.revokeObjectURL(url)
          resolve()
          return
        }

        const audio = getAudio()
        releaseActiveUrl()
        activeUrlRef.current = url
        audio.src = url
        audio.playbackRate = useVoicePreference.getState().speed

        let settled = false
        const settle = () => {
          if (settled) return
          settled = true
          if (resolvePlayRef.current === settle) {
            resolvePlayRef.current = null
          }
          resolve()
        }

        const finish = () => {
          if (sessionId !== sessionRef.current) {
            URL.revokeObjectURL(url)
            settle()
            return
          }
          audio.onended = null
          audio.onerror = null
          if (activeUrlRef.current === url) {
            releaseActiveUrl()
          } else {
            URL.revokeObjectURL(url)
          }
          settle()
        }

        resolvePlayRef.current = settle
        audio.onended = finish
        audio.onerror = finish

        setIsSpeaking(true)
        audio.play().catch(() => {
          // Brauzer avtomatik oxutmanı blokladı və ya xəta baş verdi: səssiz davam edirik
          finish()
        })
      })
    },
    [getAudio, releaseActiveUrl],
  )

  const drainQueue = useCallback(
    async (sessionId: number) => {
      if (drainingRef.current) return
      drainingRef.current = true
      let playedAny = false

      try {
        while (queueRef.current.length > 0 && sessionId === sessionRef.current) {
          const nextPromise = queueRef.current.shift()
          if (!nextPromise) continue

          const url = await nextPromise
          if (sessionId !== sessionRef.current) {
            if (url) URL.revokeObjectURL(url)
            break
          }

          if (!url) continue
          playedAny = true
          await playUrl(url, sessionId)
        }
      } finally {
        if (sessionId === sessionRef.current) {
          drainingRef.current = false
          setIsSpeaking(false)
          if (playedAny) {
            onIdleRef.current?.()
          }
        }
      }
    },
    [playUrl],
  )

  const enqueue = useCallback(
    (text: string) => {
      const cleaned = text.trim()
      if (!useVoicePreference.getState().enabled || !cleaned) return

      const sessionId = sessionRef.current
      if (!abortControllerRef.current || abortControllerRef.current.signal.aborted) {
        abortControllerRef.current = new AbortController()
      }
      const { signal } = abortControllerRef.current
      const voiceGender = useVoicePreference.getState().voiceGender
      const fetchPromise = synthesizeSpeech(cleaned, languageRef.current, voiceGender, signal)
        .then((url) => {
          if (sessionId !== sessionRef.current) {
            URL.revokeObjectURL(url)
            return null
          }
          return url
        })
        .catch(() => null)

      queueRef.current.push(fetchPromise)
      void drainQueue(sessionId)
    },
    [drainQueue],
  )

  const speak = useCallback(
    (text: string) => {
      const cleaned = text.trim()
      if (!useVoicePreference.getState().enabled || !cleaned) return

      teardown()
      const sentences = cleaned
        .split(/(?<=[.!?])\s+|\n+/)
        .map((s) => s.trim())
        .filter(Boolean)

      for (const sentence of sentences) {
        enqueue(sentence)
      }
    },
    [enqueue, teardown],
  )

  const stop = useCallback(() => {
    teardown()
    setIsSpeaking(false)
  }, [teardown])

  const toggle = useCallback(() => {
    const next = !useVoicePreference.getState().enabled
    setEnabled(next)
    if (!next) stop()
  }, [setEnabled, stop])

  useEffect(() => {
    return () => teardown()
  }, [teardown])

  return {
    enabled,
    speed,
    handsFree,
    isSpeaking,
    speak,
    enqueue,
    stop,
    toggle,
    cycleSpeed,
    toggleHandsFree,
  }
}