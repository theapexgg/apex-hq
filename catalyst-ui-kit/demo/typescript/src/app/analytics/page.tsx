import { Stat } from '@/app/stat'
import { Badge } from '@/components/badge'
import { Heading, Subheading } from '@/components/heading'
import { Select } from '@/components/select'
import { Text } from '@/components/text'
import { getDashboardStats, getOnlineTrend, getVoteSites } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Analytics' }

export default async function AnalyticsPage() {
  let [stats, trend, votes] = await Promise.all([getDashboardStats(), getOnlineTrend(), getVoteSites()])
  let maxTrend = Math.max(...trend.map((t) => t.players))
  let voteTotal = votes.reduce((a, v) => a + v.votesMonth, 0)

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Analytics</Heading>
          <Text className="mt-2">Retention, growth, vote funnel, and playtime distribution — mock wire for now.</Text>
        </div>
        <Select name="range" className="w-44">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Season 2</option>
          <option>All time</option>
        </Select>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Weekly unique" value={stats.weeklyPlayers.toLocaleString()} change={stats.weeklyPlayersChange} hint="players" />
        <Stat title="Monthly unique" value={stats.monthlyPlayers.toLocaleString()} change={stats.monthlyPlayersChange} hint="players" />
        <Stat title="New today" value={stats.newPlayersToday.toLocaleString()} change={stats.newPlayersTodayChange} hint="first joins" />
        <Stat title="Avg daily" value={stats.averageDailyPlayers.toLocaleString()} change={stats.averageDailyPlayersChange} hint="players" />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Avg playtime" value={stats.averagePlaytime} change={stats.averagePlaytimeChange} />
        <Stat title="Avg session" value={stats.averageSessionLength} change={stats.averageSessionLengthChange} />
        <Stat title="Peak record" value={stats.peakPlayers.toLocaleString()} hint={stats.peakPlayersRecordedAt} />
        <Stat title="Votes / month" value={voteTotal.toLocaleString()} hint="all listings" />
      </div>

      <Subheading className="mt-12">Concurrency heatmap (today)</Subheading>
      <div className="mt-4 flex h-56 items-end gap-2 rounded-xl bg-zinc-950/2.5 p-4 dark:bg-white/2.5">
        {trend.map((point) => (
          <div key={point.hour} className="flex flex-1 flex-col items-center gap-2">
            <div className="text-[10px] text-zinc-500">{point.players}</div>
            <div
              className="w-full rounded-t bg-zinc-950 dark:bg-white"
              style={{ height: `${Math.max(8, (point.players / maxTrend) * 100)}%` }}
            />
            <span className="text-[10px] text-zinc-500">{point.hour}</span>
          </div>
        ))}
      </div>

      <Subheading className="mt-12">Cohort cheat-sheet</Subheading>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Insight title="D1 retention" value="38%" note="Players returning next day" tone="lime" />
        <Insight title="D7 retention" value="19%" note="Still active after a week" tone="sky" />
        <Insight title="Pay conversion" value="4.2%" note="Registered → paid" tone="amber" />
      </div>
    </>
  )
}

function Insight({
  title,
  value,
  note,
  tone,
}: {
  title: string
  value: string
  note: string
  tone: 'lime' | 'sky' | 'amber'
}) {
  return (
    <div className="rounded-xl bg-zinc-950/2.5 p-5 dark:bg-white/2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm/6 text-zinc-500">{title}</div>
        <Badge color={tone}>mock</Badge>
      </div>
      <div className="mt-3 text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-2 text-sm text-zinc-500">{note}</div>
    </div>
  )
}
