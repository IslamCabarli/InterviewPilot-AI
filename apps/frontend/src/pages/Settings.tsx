import { useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useDeleteAccount, useLogoutAll, useResendVerification } from '../auth/queries'
import { useAuth } from '../auth/useAuth'
import { PageContainer, PageHeader } from '../components/shell/Page'
import { Badge, Button, Card, Eyebrow, Input, Modal, Switch, ThemeToggle } from '../components/ui'
import { getApiErrorMessage } from '../lib/errors'
import { GITHUB_URL } from '../lib/links'
import { toast } from '../lib/toast'
import { useVoicePreference } from '../lib/voicePreference'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <Eyebrow className="mb-3">{title}</Eyebrow>
      <Card className="divide-y divide-border p-0">{children}</Card>
    </section>
  )
}

function Row({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-6 px-5 py-4">
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        {description && <p className="mt-0.5 text-xs text-text-secondary">{description}</p>}
      </div>
      <div className="min-w-0 shrink-0">{children}</div>
    </div>
  )
}

export default function Settings() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const voiceEnabled = useVoicePreference((state) => state.enabled)
  const setVoiceEnabled = useVoicePreference((state) => state.setEnabled)

  const resendVerification = useResendVerification()
  const logoutAll = useLogoutAll()
  const deleteAccount = useDeleteAccount()

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')

  const handleResendVerification = () => {
    resendVerification.mutate(undefined, {
      onSuccess: (res) => toast.success(res.message),
      onError: (err) => toast.error(getApiErrorMessage(err, 'Təsdiq emaili göndərilə bilmədi.')),
    })
  }

  const handleLogoutAll = () => {
    logoutAll.mutate(undefined, {
      onSettled: () => navigate('/login'),
    })
  }

  const handleDeleteAccount = (e: React.FormEvent) => {
    e.preventDefault()
    if (!deletePassword) return
    deleteAccount.mutate(deletePassword, {
      onSuccess: () => {
        setDeleteOpen(false)
        toast.success('Hesabınız silindi.')
        navigate('/')
      },
      onError: (err) => toast.error(getApiErrorMessage(err, 'Hesab silinə bilmədi.')),
    })
  }

  return (
    <PageContainer size="sm">
      <PageHeader title="Tənzimləmələr" description="Görünüş, səs və hesab təhlükəsizliyi seçimlərini idarə et." />

      <div className="mt-8 space-y-8">
        <Section title="Görünüş">
          <Row title="Tema" description="İşıqlı, tünd və ya sistem seçiminə uyğun.">
            <ThemeToggle />
          </Row>
        </Section>

        <Section title="Səs">
          <Row title="AI səsi" description="İnterviewer suallarını səslə oxusun.">
            <Switch aria-label="AI səsi" checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
          </Row>
        </Section>

        <Section title="Hesab">
          <Row title="Ad">
            <span className="block max-w-48 truncate text-sm text-text-secondary">{user?.name}</span>
          </Row>
          <Row title="Email">
            <span className="block max-w-48 truncate text-sm text-text-secondary">{user?.email}</span>
          </Row>
          <Row
            title="Email təsdiqi"
            description={
              user?.email_verified_at ? 'Email ünvanınız təsdiqlənib.' : 'Hesab təhlükəsizliyi üçün emailinizi təsdiqləyin.'
            }
          >
            {user?.email_verified_at ? (
              <Badge tone="positive">Təsdiqlənib</Badge>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                loading={resendVerification.isPending}
                onClick={handleResendVerification}
              >
                Təsdiq linki göndər
              </Button>
            )}
          </Row>
          <Row title="Aktiv sessiyalar" description="Bütün cihazlardan və API token-lərindən çıxış et.">
            <Button variant="secondary" size="sm" loading={logoutAll.isPending} onClick={handleLogoutAll}>
              Hamısından çıxış
            </Button>
          </Row>
          <Row title="Hesabı sil" description="Hesabın, CV faylın və bütün müsahibə tarixçən daimi silinəcək.">
            <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
              Hesabı sil
            </Button>
          </Row>
        </Section>

        <Section title="Haqqında">
          <Row title="InterviewPilot AI" description="Açıq mənbə · MIT lisenziyası">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </Row>
        </Section>
      </div>

      <Modal
        open={deleteOpen}
        onClose={() => {
          setDeleteOpen(false)
          setDeletePassword('')
        }}
        title="Hesabı daimi sil"
      >
        <form onSubmit={handleDeleteAccount} className="space-y-4">
          <p className="text-sm text-text-secondary">
            Bu əməliyyat geri qaytarıla bilməz. Davam etmək üçün şifrəni daxil et.
          </p>
          <Input
            label="Cari şifrə"
            type="password"
            required
            autoComplete="current-password"
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setDeleteOpen(false)
                setDeletePassword('')
              }}
            >
              Ləğv et
            </Button>
            <Button type="submit" variant="danger" loading={deleteAccount.isPending}>
              Bəli, hesabı sil
            </Button>
          </div>
        </form>
      </Modal>
    </PageContainer>
  )
}