import { useCallback, useEffect, useRef, useState } from 'react'

function stopTracks(stream: MediaStream | null | undefined) {
  stream?.getTracks().forEach((track) => track.stop())
}

function pickSupportedAudioMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ]
  return candidates.find((type) => MediaRecorder.isTypeSupported(type))
}

export interface StartRecordingOptions {
  onSilence?: () => void
  silenceMs?: number
}

export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const vadCleanupRef = useRef<(() => void) | null>(null)
  const mountedRef = useRef(true)
  const attemptRef = useRef(0)
  const stopPromiseRef = useRef<Promise<Blob> | null>(null)

  const stopVad = useCallback(() => {
    vadCleanupRef.current?.()
    vadCleanupRef.current = null
  }, [])

  const cleanupActiveRecorder = useCallback(() => {
    stopVad()
    const existing = recorderRef.current
    if (!existing) return

    existing.ondataavailable = null
    existing.onstop = null
    if (existing.state !== 'inactive') {
      try {
        existing.stop()
      } catch {
        /* ignore already-stopped recorder */
      }
    }
    stopTracks(existing.stream)
    recorderRef.current = null
    stopPromiseRef.current = null
  }, [stopVad])

  const startRecording = useCallback(
    async (options?: StartRecordingOptions) => {
      cleanupActiveRecorder()
      const attemptId = ++attemptRef.current

      const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true })

      // Komponent unmount olubsa və ya yeni startRecording çağırılıbsa mikrofonu dərhal bağla
      if (!mountedRef.current || attemptId !== attemptRef.current) {
        stopTracks(mediaStream)
        return
      }

      const mimeType = pickSupportedAudioMimeType()
      const recorder = mimeType
        ? new MediaRecorder(mediaStream, { mimeType })
        : new MediaRecorder(mediaStream)
      chunksRef.current = []

      recorder.ondataavailable = (event) => {
        if (recorderRef.current === recorder && event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      recorder.start(250)
      recorderRef.current = recorder
      setStream(mediaStream)
      setIsRecording(true)

      if (options?.onSilence && typeof AudioContext !== 'undefined') {
        try {
          const audioCtx = new AudioContext()
          void audioCtx.resume().catch(() => {})
          const source = audioCtx.createMediaStreamSource(mediaStream)
          const analyser = audioCtx.createAnalyser()
          analyser.fftSize = 1024
          source.connect(analyser)

          const data = new Uint8Array(analyser.fftSize)
          const silenceLimit = options.silenceMs ?? 2200
          let heardSpeech = false
          let silentSince: number | null = null
          let triggered = false

          const intervalId = window.setInterval(() => {
            if (triggered || recorderRef.current !== recorder) return
            analyser.getByteTimeDomainData(data)
            let sum = 0
            for (let i = 0; i < data.length; i += 1) {
              const v = (data[i] - 128) / 128
              sum += v * v
            }
            const rms = Math.sqrt(sum / data.length)

            if (rms > 0.02) {
              heardSpeech = true
              silentSince = null
            } else if (heardSpeech) {
              if (silentSince === null) {
                silentSince = Date.now()
              } else if (Date.now() - silentSince >= silenceLimit) {
                triggered = true
                options.onSilence?.()
              }
            }
          }, 150)

          vadCleanupRef.current = () => {
            window.clearInterval(intervalId)
            source.disconnect()
            void audioCtx.close().catch(() => {})
          }
        } catch {
          /* VAD dəstəklənməsə manual dayandırma işləyir */
        }
      }
    },
    [cleanupActiveRecorder],
  )

  const stopRecording = useCallback((): Promise<Blob> => {
    if (stopPromiseRef.current) {
      return stopPromiseRef.current
    }

    stopVad()
    const recorder = recorderRef.current
    if (!recorder) {
      return Promise.reject(new Error('Aktiv səs yazısı yoxdur'))
    }

    const finalize = (): Blob => {
      const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
      stopTracks(recorder.stream)
      if (recorderRef.current === recorder) {
        recorderRef.current = null
      }
      stopPromiseRef.current = null
      if (mountedRef.current) {
        setStream(null)
        setIsRecording(false)
      }
      return blob
    }

    if (recorder.state === 'inactive') {
      return Promise.resolve(finalize())
    }

    const promise = new Promise<Blob>((resolve) => {
      recorder.onstop = () => {
        resolve(finalize())
      }

      if (recorder.state === 'recording') {
        try {
          recorder.requestData()
        } catch {
          /* ignore if unsupported */
        }
      }

      try {
        recorder.stop()
      } catch {
        resolve(finalize())
      }
    })

    stopPromiseRef.current = promise
    return promise
  }, [stopVad])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      attemptRef.current += 1
      cleanupActiveRecorder()
    }
  }, [cleanupActiveRecorder])

  return { isRecording, stream, startRecording, stopRecording }
}