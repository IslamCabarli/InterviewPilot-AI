import { api } from '../lib/axios'

function filenameForAudio(mimeType: string): string {
  const base = mimeType.toLowerCase().split(';')[0].trim()
  if (base.includes('mp4') || base.includes('m4a')) return 'recording.mp4'
  if (base.includes('ogg') || base.includes('opus')) return 'recording.ogg'
  if (base.includes('wav')) return 'recording.wav'
  if (base.includes('mpeg')) return 'recording.mp3'
  return 'recording.webm'
}

export const transcribeAudio = async (
  audioBlob: Blob,
  language?: 'az' | 'en' | 'ru',
  signal?: AbortSignal,
): Promise<string> => {
  const formData = new FormData()
  formData.append('audio', audioBlob, filenameForAudio(audioBlob.type))
  if (language) {
    formData.append('language', language)
  }

  const res = await api.post<{ text: string }>('/speech/transcribe', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    signal,
  })

  return res.data.text
}

export const synthesizeSpeech = async (
  text: string,
  language: 'az' | 'en' | 'ru' = 'en',
  voice: 'female' | 'male' = 'female',
  signal?: AbortSignal,
): Promise<string> => {
  const res = await api.post('/speech/synthesize', {
    text,
    language,
    voice,
  }, {
    responseType: 'blob',
    signal,
  })

  return URL.createObjectURL(res.data)
}