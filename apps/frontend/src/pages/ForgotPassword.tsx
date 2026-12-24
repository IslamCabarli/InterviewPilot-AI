import { useState } from 'react'
import { Link } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { forgotPasswordRequest } from '../api/auth'
import AuthLayout from '../components/AuthLayout'
import { Button, Input } from '../components/ui'
import { getApiErrorMessage } from '../lib/errors'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sentMessage, setSentMessage] = useState<string | null>(null)

  const mutation = useMutation({
    mutationFn: forgotPasswordRequest,
    onSuccess: (res) => {
      setSentMessage(res.message)
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    mutation.mutate(email.trim())
  }

  return (
    <AuthLayout
      title="Şifrəni bərpa et"
      subtitle="Email ünvanını daxil et, bərpa linki göndərək."
      footer={
        <>
          Şifrəni xatırlayırsan?{' '}
          <Link to="/login" className="font-medium text-accent hover:underline">
            Daxil ol
          </Link>
        </>
      }
    >
      {sentMessage ? (
        <div role="status" className="space-y-4 rounded-md border border-border bg-surface-muted p-4 text-sm">
          <p>{sentMessage}</p>
          <Link to="/login" className="inline-block font-medium text-accent hover:underline">
            Giriş səhifəsinə qayıt
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            required
            autoComplete="email"
            placeholder="ad@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {mutation.isError && (
            <p role="alert" className="text-sm text-danger">
              {getApiErrorMessage(mutation.error, 'Bərpa linki göndərilə bilmədi.')}
            </p>
          )}

          <Button type="submit" loading={mutation.isPending} className="w-full">
            Bərpa linki göndər
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}
