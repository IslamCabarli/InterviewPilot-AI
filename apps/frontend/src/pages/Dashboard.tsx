import { useQuery } from '@tanstack/react-query'
import { Mic } from 'lucide-react'
import { Link } from 'react-router'
import { lazy, Suspense } from 'react'
import { getDashboardStats, getRecentInterviews  } from '../api/dashboard'
import RecentInterviews from '../components/dashboard/RecentInterviews'
import { getGamificationStats } from '../api/gamification'
import { getActiveInterview } from '../api/interview'
import { useAuth } from '../auth/useAuth'
import BadgesCard from '../components/dashboard/BadgesCard'
import { LevelProgress, LevelProgressSkeleton } from '../components/dashboard/LevelProgress'
import ResumeBanner from '../components/dashboard/ResumeBanner'
import SectionError from '../components/dashboard/SectionError'
import { BadgesSkeleton, ChartsSkeleton, RecentSkeleton, StatsSkeleton } from '../components/dashboard/skeletons'
import StatCard from '../components/dashboard/StatCard'
import { PageContainer, PageHeader } from '../components/shell/Page'
import { Card, EmptyState } from '../components/ui'
import { buttonStyles } from '../components/ui/buttonStyles'
import { useAppTranslations } from '../i18n/useAppTranslations'
const WeeklyProgressChart = lazy(() => import('../components/dashboard/WeeklyProgressChart'))
const SkillRadarChart = lazy(() => import('../components/dashboard/SkillRadarChart'))

export default function Dashboard() {
  const { user } = useAuth()
  const { t } = useAppTranslations()

  const stats = useQuery({ queryKey: ['dashboard-stats'], queryFn: getDashboardStats })
  const gamification = useQuery({ queryKey: ['gamification-stats'], queryFn: getGamificationStats })
  const active = useQuery({ queryKey: ['active-interview'], queryFn: getActiveInterview })
  const recent = useQuery({ queryKey: ['recent-interviews'], queryFn: getRecentInterviews })

  const firstName = user?.name?.trim().split(/\s+/)[0]
  const hasData = (stats.data?.completedInterviews ?? 0) > 0
  const streak = stats.data?.weeklyStreak ?? 0

  const levelProgress = gamification.data ? (
    <LevelProgress
      level={gamification.data.level}
      xpIntoLevel={gamification.data.xpIntoLevel}
      xpForNextLevel={gamification.data.xpForNextLevel}
    />
  ) : gamification.isPending ? (
    <LevelProgressSkeleton />
  ) : null

  return (
    <PageContainer>
      <PageHeader
        title={t.dashboard.greeting(firstName)}
        description={streak > 0 ? t.dashboard.streakSubtitle(streak) : t.dashboard.defaultSubtitle}
        actions={levelProgress}
      />

      <div className="mt-8 space-y-6">
        {active.data && <ResumeBanner interview={active.data} />}

        {stats.isPending ? (
          <>
            <StatsSkeleton />
            <ChartsSkeleton />
          </>
        ) : stats.isError ? (
          <SectionError
            message={t.dashboard.statsError}
            onRetry={() => void stats.refetch()}
            retrying={stats.isFetching}
          />
        ) : (
          <>
            <section aria-label={t.dashboard.statsAriaLabel} className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatCard label={t.dashboard.todayPractice} value={stats.data.todayPractice} />
              <StatCard label={t.dashboard.averageScore} value={stats.data.averageScore} unit="/100" />
              <StatCard label={t.dashboard.completed} value={stats.data.completedInterviews} />
              <StatCard label={t.dashboard.streak} value={stats.data.weeklyStreak} unit={t.dashboard.dayUnit} />
            </section>

            {hasData ? (
              <Suspense fallback={<ChartsSkeleton />}>
                <div className="grid gap-4 lg:grid-cols-2">
                  <WeeklyProgressChart data={stats.data.weeklyProgress} />
                  <SkillRadarChart data={stats.data.skillRadar} />
                </div>
              </Suspense>
            ) : (
              <Card>
                <EmptyState
                  icon={Mic}
                  title={t.dashboard.emptyTitle}
                  description={t.dashboard.emptyDescription}
                  action={
                    <Link to="/interview" className={buttonStyles()}>
                      {t.dashboard.emptyCta}
                    </Link>
                  }
                />
              </Card>
            )}
            {hasData &&
              (recent.isPending ? (
                <RecentSkeleton />
              ) : recent.isError ? (
                <SectionError
                  message={t.dashboard.recentError}
                  onRetry={() => void recent.refetch()}
                  retrying={recent.isFetching}
                />
              ) : (
                <RecentInterviews interviews={recent.data} />
              ))}
          </>
        )}

        {gamification.isPending ? (
          <BadgesSkeleton />
        ) : gamification.isError ? (
          <SectionError
            message={t.dashboard.badgesError}
            onRetry={() => void gamification.refetch()}
            retrying={gamification.isFetching}
          />
        ) : (
          <BadgesCard badges={gamification.data.badges} />
        )}
      </div>
    </PageContainer>
  )
}