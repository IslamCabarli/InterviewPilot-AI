import { useState } from 'react'
import { Link } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { forgotPasswordRequest } from '../api/auth'
import AuthLayout from '../components/AuthLayout'
import { Button, Input } from '../components/ui'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { getApiErrorMessage } from '../lib/errors'

export default function ForgotPassword() {
  const { t } = usePublicTranslations()
  const copy = t.auth.forgotPassword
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
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <>
          {copy.rememberPassword}{' '}
          <Link to="/login" className="font-medium text-accent hover:underline">
            {copy.loginLink}
          </Link>
        </>
      }
    >
      {sentMessage ? (
        <div
          role="status"
          className="space-y-4 rounded-md border border-border bg-surface-muted p-4 text-sm"
        >
          <p>{sentMessage}</p>
          <Link to="/login" className="inline-block font-medium text-accent hover:underline">
            {copy.backToLogin}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label={copy.emailLabel}
            type="email"
            required
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {mutation.isError && (
            <p role="alert" className="text-sm text-danger">
              {getApiErrorMessage(mutation.error, copy.failedFallback)}
            </p>
          )}

          <Button type="submit" loading={mutation.isPending} className="w-full">
            {copy.submit}
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}
