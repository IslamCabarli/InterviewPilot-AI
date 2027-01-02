import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useLogin } from '../auth/queries'
import AuthLayout from '../components/AuthLayout'
import GoogleAuthButton from '../components/GoogleAuthButton'
import { Button, Input } from '../components/ui'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { trackEvent } from '../lib/analytics'
import { getAuthErrorMessage } from '../lib/errors'
import { createLoginSchema, type LoginInput } from '../lib/validation'

const OAUTH_ERROR_COPY = {
  az: 'Google ilə giriş tamamlana bilmədi. Zəhmət olmasa yenidən cəhd edin.',
  en: 'Could not complete Google sign-in. Please try again.',
  ru: 'Не удалось завершить вход через Google. Пожалуйста, попробуйте снова.',
} as const

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const loginMutation = useLogin()
  const { locale, t } = usePublicTranslations()
  const copy = t.auth.login
  const oauthError = searchParams.get('oauth_error')

  const schema = useMemo(() => createLoginSchema(locale), [locale])
  const resolver = useMemo(() => zodResolver(schema), [schema])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver })

  const onSubmit = (data: LoginInput) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        trackEvent('login', { method: 'email' })
        navigate('/dashboard')
      },
    })
  }

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <>
          {copy.noAccount}{' '}
          <Link to="/register" className="font-medium text-accent hover:underline">
            {copy.registerLink}
          </Link>
        </>
      }
    >
      {oauthError && (
        <p role="alert" className="mb-4 rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-xs text-danger">
          {OAUTH_ERROR_COPY[locale]}
        </p>
      )}

      <GoogleAuthButton mode="login" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Input
          label={copy.emailLabel}
          type="email"
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label={copy.passwordLabel}
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs font-medium text-accent hover:underline">
            {copy.forgotPassword}
          </Link>
        </div>

        {loginMutation.isError && (
          <p role="alert" className="text-sm text-danger">
            {getAuthErrorMessage(loginMutation.error, copy.invalidCredentials)}
          </p>
        )}

        <Button type="submit" loading={loginMutation.isPending} className="w-full">
          {copy.submit}
        </Button>
      </form>
    </AuthLayout>
  )
}