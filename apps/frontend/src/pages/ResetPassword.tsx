import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { resetPasswordRequest } from '../api/auth'
import AuthLayout from '../components/AuthLayout'
import { Button, Input } from '../components/ui'
import { getApiErrorMessage } from '../lib/errors'
import { toast } from '../lib/toast'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const token = params.get('token') ?? ''
  const [email, setEmail] = useState(params.get('email') ?? '')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')

  const mutation = useMutation({
    mutationFn: resetPasswordRequest,
    onSuccess: () => {
      toast.success('Şifrəniz uğurla yeniləndi. İndi daxil ola bilərsiniz.')
      navigate('/login')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    mutation.mutate({
      token,
      email: email.trim(),
      password,
      password_confirmation: passwordConfirmation,
    })
  }

  return (
    <AuthLayout
      title="Yeni şifrə təyin et"
      subtitle="Hesabın üçün ən azı 8 simvoldan ibarət yeni şifrə seç."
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
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Yeni şifrə"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            label="Yeni şifrə (təkrar)"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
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
