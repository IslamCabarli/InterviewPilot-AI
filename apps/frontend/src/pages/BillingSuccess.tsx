import { useEffect, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { Link } from 'react-router'
import { useBillingStatus } from '../billing/queries'
import { PageContainer } from '../components/shell/Page'
import { Card } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { useAppTranslations } from '../i18n/useAppTranslations'

const SLOW_AFTER_MS = 30_000

export default function BillingSuccess() {
  const { t } = useAppTranslations()
  const { data } = useBillingStatus({ pollUntilPaid: true })
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    // Polar success_url-ə customer_session_token əlavə edir. Ünvan çubuğunda və
    // brauzer tarixçəsində qalmasın deyə dərhal təmizləyirik.
    window.history.replaceState(null, '', window.location.pathname)

    const id = window.setTimeout(() => setSlow(true), SLOW_AFTER_MS)
    return () => window.clearTimeout(id)
  }, [])

  const isPro = data?.plan === 'pro'

  return (
    <PageContainer size="sm">
      <Card className="mt-8 text-center">
        {isPro ? (
          <>
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-positive/10 text-positive">
              <Check className="h-6 w-6" aria-hidden />
            </span>
            <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight">
              {t.billing.successTitle}
            </h1>
            <p className="mt-2 text-sm text-text-secondary">{t.billing.successDescription}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/interview" className={buttonStyles()}>
                {t.billing.successStartInterview}
              </Link>
              <Link to="/billing" className={buttonStyles({ variant: 'secondary' })}>
                {t.billing.successViewBilling}
              </Link>
            </div>
          </>
        ) : (
          <div role="status">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-text-secondary" aria-hidden />
            <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight">
              {t.billing.confirmingTitle}
            </h1>
            <p className="mt-2 text-sm text-text-secondary">
              {slow ? t.billing.confirmingSlow : t.billing.confirmingFast}
            </p>
          </div>
        )}
      </Card>
    </PageContainer>
  )
}