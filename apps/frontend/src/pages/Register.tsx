import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import { Link, useNavigate } from 'react-router'
import { useRegister } from '../auth/queries'
import AuthLayout from '../components/AuthLayout'
import GoogleAuthButton from '../components/GoogleAuthButton'
import { Button, Input } from '../components/ui'
import { usePublicTranslations } from '../i18n/usePublicTranslations'
import { trackEvent } from '../lib/analytics'
import { getAuthErrorMessage } from '../lib/errors'
import { createRegisterSchema, type RegisterInput } from '../lib/validation'

export default function Register() {
  const navigate = useNavigate()
  const registerMutation = useRegister()
  const { locale, t } = usePublicTranslations()
  const copy = t.auth.register

  const schema = useMemo(() => createRegisterSchema(locale), [locale])
  const resolver = useMemo(() => zodResolver(schema), [schema])

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver })

  const onSubmit = (data: RegisterInput) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        trackEvent('sign_up', { method: 'email' })
        navigate('/dashboard')
      },
      onError: (error) => {
        if (
          isAxiosError(error) &&
          error.response?.status === 422 &&
          error.response.data?.errors?.email
        ) {
          setError('email', { message: copy.emailTaken })
        }
      },
    })
  }

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        <>
          {copy.hasAccount}{' '}
          <Link to="/login" className="font-medium text-accent hover:underline">
            {copy.loginLink}
          </Link>
        </>
      }
    >
      <GoogleAuthButton mode="register" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Input
          label={copy.nameLabel}
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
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
          autoComplete="new-password"
          hint={copy.passwordHint}
          error={errors.password?.message}
          {...register('password')}
        />
        <Input
          label={copy.confirmPasswordLabel}
          type="password"
          autoComplete="new-password"
          error={errors.password_confirmation?.message}
          {...register('password_confirmation')}
        />

        {registerMutation.isError && !errors.email && (
          <p role="alert" className="text-sm text-danger">
            {getAuthErrorMessage(registerMutation.error, copy.failedFallback)}
          </p>
        )}

        <Button type="submit" loading={registerMutation.isPending} className="w-full">
          {copy.submit}
        </Button>
      </form>
    </AuthLayout>
  )
}