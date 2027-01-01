import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { resetPasswordRequest } from '../api/auth'
import AuthLayout from '../components/AuthLayout'
import { Button, Input } from '../components/ui'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { getApiErrorMessage } from '../lib/errors'
import { toast } from '../lib/toast'
import { createResetPasswordSchema } from '../lib/validation'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { locale, t } = usePublicTranslations()
  const copy = t.auth.resetPassword
  const token = params.get('token') ?? ''
  const [email, setEmail] = useState(params.get('email') ?? '')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string
    password?: string
    password_confirmation?: string
  }>({})

  const mutation = useMutation({
    mutationFn: resetPasswordRequest,
    onSuccess: () => {
      toast.success(copy.successToast)
      navigate('/login')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = createResetPasswordSchema(locale).safeParse({
      email,
      password,
      password_confirmation: passwordConfirmation,
    })

    if (!parsed.success) {
      const next: typeof fieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof typeof fieldErrors
        if (!next[key]) next[key] = issue.message
      }
      setFieldErrors(next)
      return
    }

    setFieldErrors({})
    mutation.mutate({
      token,
      email: parsed.data.email,
      password: parsed.data.password,
      password_confirmation: parsed.data.password_confirmation,
    })
  }

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <>
          <Link to="/login" className="font-medium text-accent hover:underline">
            {copy.backToLogin}
          </Link>
        </>
      }
    >
      {!token ? (
        <p role="alert" className="text-sm text-danger">
          {copy.missingToken}
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label={copy.emailLabel}
            type="email"
            required
            autoComplete="email"
            error={fieldErrors.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label={copy.newPasswordLabel}
            type="password"
            required
            autoComplete="new-password"
            hint={copy.passwordHint}
            error={fieldErrors.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            label={copy.confirmNewPasswordLabel}
            type="password"
            required
            autoComplete="new-password"
            error={fieldErrors.password_confirmation}
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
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
