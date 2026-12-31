import { useReducedMotion } from 'framer-motion'
import { Target } from 'lucide-react'
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts'
import type { SkillRadarPoint } from '../../api/dashboard'
import { useAppTranslations } from '../../i18n/useAppTranslations'
import ScoreBar from '../ScoreBar'
import { Card, EmptyState, Eyebrow } from '../ui'
import { chartColors } from './chartTheme'

const MIN_RADAR_AXES = 3

function toPercent(point: SkillRadarPoint): number {
  const max = point.max && point.max > 0 ? point.max : 100
  return Math.round(Math.min(point.value / max, 1) * 100)
}

export default function SkillRadarChart({ data }: { data: SkillRadarPoint[] }) {
  const reduceMotion = useReducedMotion()
  const { t } = useAppTranslations()

  const localizedData = data.map((point) => ({
    ...point,
    skill: t.dashboard.skillLabels[point.skill] ?? point.skill,
  }))
  const chartData = localizedData.map((point) => ({ skill: point.skill, percent: toPercent(point) }))
  const summary = localizedData
    .map((point) => `${point.skill} ${point.value}${point.max ? ` / ${point.max}` : ''}`)
    .join(', ')

  return (
    <Card>
      <Eyebrow>{t.dashboard.skillRadarTitle}</Eyebrow>

      {localizedData.length === 0 ? (
        <EmptyState
          icon={Target}
          title={t.dashboard.skillRadarEmptyTitle}
          description={t.dashboard.skillRadarEmptyDescription}
          className="py-14"
        />
      ) : localizedData.length < MIN_RADAR_AXES ? (
        <div className="mt-5 space-y-4">
          {localizedData.map((point) => (
            <ScoreBar key={point.skill} label={point.skill} value={point.value} max={point.max ?? 100} />
          ))}
        </div>
      ) : (
        <>
          <div
            role="img"
            aria-label={`${t.dashboard.skillRadarAriaPrefix}: ${summary}`}
            className="mt-4 h-56"
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={chartData} outerRadius="70%">
                <PolarGrid stroke={chartColors.border} />
                <PolarAngleAxis dataKey="skill" tick={{ fill: chartColors.muted, fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name={t.dashboard.skillRadarSeriesName}
                  dataKey="percent"
                  stroke={chartColors.accent}
                  fill={chartColors.accent}
                  fillOpacity={0.15}
                  strokeWidth={2}
                  isAnimationActive={!reduceMotion}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-center text-xs text-text-secondary">
            {t.dashboard.skillRadarFootnote}
          </p>
        </>
      )}
    </Card>
  )
}