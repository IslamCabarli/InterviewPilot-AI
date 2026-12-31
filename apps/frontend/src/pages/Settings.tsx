import { useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useDeleteAccount, useLogoutAll, useResendVerification } from '../auth/queries'
import { useAuth } from '../auth/useAuth'
import { PageContainer, PageHeader } from '../components/shell/Page'
import {
  Badge,
  Button,
  Card,
  Eyebrow,
  Input,
  LanguageSwitcher,
  Modal,
  Switch,
  ThemeToggle,
} from '../components/ui'
import { useAppTranslations } from '../i18n/useAppTranslations'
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
  const { t } = useAppTranslations()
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
      onError: (err) => toast.error(getApiErrorMessage(err, t.settings.toastVerificationError)),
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
        toast.success(t.settings.toastAccountDeleted)
        navigate('/')
      },
      onError: (err) => toast.error(getApiErrorMessage(err, t.settings.toastAccountDeleteError)),
    })
  }

  return (
    <PageContainer size="sm">
      <PageHeader title={t.settings.title} description={t.settings.description} />

      <div className="mt-8 space-y-8">
        <Section title={t.settings.appearance}>
          <Row title={t.settings.languageRowTitle} description={t.settings.languageRowDescription}>
            <LanguageSwitcher />
          </Row>
          <Row title={t.settings.themeRowTitle} description={t.settings.themeRowDescription}>
            <ThemeToggle />
          </Row>
        </Section>

        <Section title={t.settings.voiceSection}>
          <Row title={t.settings.aiVoiceTitle} description={t.settings.aiVoiceDescription}>
            <Switch
              aria-label={t.settings.aiVoiceTitle}
              checked={voiceEnabled}
              onCheckedChange={setVoiceEnabled}
            />
          </Row>
        </Section>

        <Section title={t.settings.accountSection}>
          <Row title={t.settings.name}>
            <span className="block max-w-48 truncate text-sm text-text-secondary">{user?.name}</span>
          </Row>
          <Row title={t.settings.email}>
            <span className="block max-w-48 truncate text-sm text-text-secondary">{user?.email}</span>
          </Row>
          <Row
            title={t.settings.emailVerification}
            description={
              user?.email_verified_at ? t.settings.emailVerifiedDesc : t.settings.emailUnverifiedDesc
            }
          >
            {user?.email_verified_at ? (
              <Badge tone="positive">{t.settings.verifiedBadge}</Badge>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                loading={resendVerification.isPending}
                onClick={handleResendVerification}
              >
                {t.settings.resendVerification}
              </Button>
            )}
          </Row>
          <Row title={t.settings.activeSessions} description={t.settings.activeSessionsDesc}>
            <Button variant="secondary" size="sm" loading={logoutAll.isPending} onClick={handleLogoutAll}>
              {t.settings.logoutAll}
            </Button>
          </Row>
          <Row title={t.settings.deleteAccount} description={t.settings.deleteAccountDesc}>
            <Button variant="danger" size="sm" onClick={() => setDeleteOpen(true)}>
              {t.settings.deleteAccount}
            </Button>
          </Row>
        </Section>

        <Section title={t.settings.aboutSection}>
          <Row title="InterviewPilot AI" description={t.settings.aboutDesc}>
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
        title={t.settings.deleteModalTitle}
      >
        <form onSubmit={handleDeleteAccount} className="space-y-4">
          <p className="text-sm text-text-secondary">{t.settings.deleteModalBody}</p>
          <Input
            label={t.settings.currentPassword}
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
              {t.common.cancel}
            </Button>
            <Button type="submit" variant="danger" loading={deleteAccount.isPending}>
              {t.settings.confirmDelete}
            </Button>
          </div>
        </form>
      </Modal>
    </PageContainer>
  )
}