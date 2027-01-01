import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import { api } from './axios'

declare global {
  interface Window {
    Pusher: typeof Pusher
  }
}

window.Pusher = Pusher

export const createEcho = () => {
  const key = import.meta.env.VITE_REVERB_APP_KEY
  if (!key) {
    return null
  }

  try {
    return new Echo({
      broadcaster: 'reverb',
      key,
      wsHost: import.meta.env.VITE_REVERB_HOST,
      wsPort: Number(import.meta.env.VITE_REVERB_PORT),
      wssPort: Number(import.meta.env.VITE_REVERB_PORT),
      forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'http') === 'https',
      enabledTransports: ['ws', 'wss'],
      authorizer: (channel) => ({
        authorize: (socketId, callback) => {
          api
            .post('/broadcasting/auth', {
              socket_id: socketId,
              channel_name: channel.name,
            })
            .then((response) => callback(null, response.data))
            .catch((error: unknown) => callback(error as Error, null))
        },
      }),
    })
  } catch {
    return null
  }
}