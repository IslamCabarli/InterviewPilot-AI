import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { resetPasswordRequest } from '../api/auth'
import AuthLayout from '../components/AuthLayout'
import { Button, Input } from '../components/ui'
import { getApiErrorMessage } from '../lib/errors'
import { toast } from '../lib/toast'
import { resetPasswordSchema } from '../lib/validation'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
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
      toast.success('Şifrəniz uğurla yeniləndi. İndi daxil ola bilərsiniz.')
      navigate('/login')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = resetPasswordSchema.safeParse({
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
      title="Yeni şifrə təyin et"
      subtitle="Hesabın üçün güclü yeni şifrə seç."
      footer={
        <>
          <Link to="/login" className="font-medium text-accent hover:underline">
            Giriş səhifəsinə qayıt
          </Link>
        </>
      }
    >
      {!token ? (
        <p role="alert" className="text-sm text-danger">
          Şifrə bərpa token-i tapılmadı. Zəhmət olmasa yeni bərpa linki tələb et.
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Email"
            type="email"
            required
            autoComplete="email"
            error={fieldErrors.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Yeni şifrə"
            type="password"
            required
            autoComplete="new-password"
            hint="Ən azı 8 simvol, böyük və kiçik hərf, rəqəm və xüsusi simvol"
            error={fieldErrors.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            label="Yeni şifrə (təkrar)"
            type="password"
            required
            autoComplete="new-password"
            error={fieldErrors.password_confirmation}
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
          />

          {mutation.isError && (
            <p role="alert" className="text-sm text-danger">
              {getApiErrorMessage(mutation.error, 'Şifrə yenilənə bilmədi.')}
            </p>
          )}

          <Button type="submit" loading={mutation.isPending} className="w-full">
            Şifrəni yenilə
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}
