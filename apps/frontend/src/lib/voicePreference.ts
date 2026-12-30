import { create } from 'zustand'

const STORAGE_KEY = 'voice-output'
const SPEED_STORAGE_KEY = 'voice-speed'

export const VOICE_SPEEDS = [1, 1.15, 1.25] as const
export type VoiceSpeed = (typeof VOICE_SPEEDS)[number]

function readEnabled(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

function readSpeed(): VoiceSpeed {
  try {
    const raw = Number(localStorage.getItem(SPEED_STORAGE_KEY))
    if (VOICE_SPEEDS.includes(raw as VoiceSpeed)) {
      return raw as VoiceSpeed
    }
  } catch {
    /* ignore */
  }
  return 1
}

interface VoicePreferenceState {
  enabled: boolean
  speed: VoiceSpeed
  setEnabled: (enabled: boolean) => void
  setSpeed: (speed: VoiceSpeed) => void
  cycleSpeed: () => void
}

export const useVoicePreference = create<VoicePreferenceState>((set, get) => ({
  enabled: readEnabled(),
  speed: readSpeed(),
  setEnabled: (enabled) => {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
    } catch {
      /* seçim yadda saxlanmadı, sessiya ərzində işləyir */
    }
    set({ enabled })
  },
  setSpeed: (speed) => {
    try {
      localStorage.setItem(SPEED_STORAGE_KEY, String(speed))
    } catch {
      /* ignore */
    }
    set({ speed })
  },
  cycleSpeed: () => {
    const current = get().speed
    const index = VOICE_SPEEDS.indexOf(current)
    const next = VOICE_SPEEDS[(index + 1) % VOICE_SPEEDS.length]
    get().setSpeed(next)
  },
}))