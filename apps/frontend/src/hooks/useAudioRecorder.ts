import { useCallback, useEffect, useRef, useState } from 'react'

function stopTracks(stream: MediaStream | null | undefined) {
  stream?.getTracks().forEach((track) => track.stop())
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

  const stopVad = useCallback(() => {
    vadCleanupRef.current?.()
    vadCleanupRef.current = null
  }, [])

  const startRecording = useCallback(
    async (options?: StartRecordingOptions) => {
      stopVad()
      const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(mediaStream)
      chunksRef.current = []

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }

      recorder.start(250)
      recorderRef.current = recorder
      setStream(mediaStream)
      setIsRecording(true)

      if (options?.onSilence && typeof AudioContext !== 'undefined') {
        try {
          const audioCtx = new AudioContext()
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
    [stopVad],
  )

  const stopRecording = useCallback((): Promise<Blob> => {
    stopVad()
    return new Promise((resolve, reject) => {
      const recorder = recorderRef.current
      if (!recorder) {
        reject(new Error('Aktiv səs yazısı yoxdur'))
        return
      }

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        stopTracks(recorder.stream)
        recorderRef.current = null
        setStream(null)
        setIsRecording(false)
        resolve(blob)
      }

      recorder.stop()
    })
  }, [stopVad])

  useEffect(() => {
    return () => {
      stopVad()
      const recorder = recorderRef.current
      if (!recorder) return

      recorder.onstop = null
      if (recorder.state !== 'inactive') recorder.stop()
      stopTracks(recorder.stream)
      recorderRef.current = null
    }
  }, [stopVad])

  return { isRecording, stream, startRecording, stopRecording }
}