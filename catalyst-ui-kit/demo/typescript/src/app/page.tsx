import { Stat } from '@/app/stat'
import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Select } from '@/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import {
  getDashboardStats,
  getOnlineTrend,
  getPlayers,
  getRecentActivity,
  getServers,
  getSprints,
} from '@/data'
import { getLiveNetworkSnapshot } from '@/lib/live'
import { formatMoney } from '@/lib/tebex'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard',
}

export const revalidate = 30

export default async function Dashboard() {
  let [stats, trend, players, activity, servers, sprints, live] = await Promise.all([
    getDashboardStats(),
    getOnlineTrend(),
    getPlayers(),
    getRecentActivity(),
    getServers(),
    getSprints(),
    getLiveNetworkSnapshot(),
  ])

  let onlineNow = players.filter((p) => p.status === 'online' || p.status === 'afk')
  let liveSprint = sprints.find((s) => s.status === 'live')
  let maxTrend = Math.max(...trend.map((t) => t.players))
  let liveOnline = live.minecraft.playersOnline
  let liveMax = live.minecraft.playersMax
  let peakDisplay = Math.max(stats.peakPlayers, liveOnline)

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Headquarters</Heading>
          <Text className="mt-2">
            Live network pulse for {live.minecraft.host}
            {live.minecraft.online ? ' · proxy online' : ' · proxy offline'}.
          </Text>
        </div>
        <div className="flex flex-wrap gap-3">
          <Badge color={live.minecraft.online ? 'lime' : 'pink'}>
            MC {live.minecraft.online ? 'online' : 'offline'}
          </Badge>
          <Badge color={live.discord.ok ? 'sky' : 'zinc'}>
            Discord {live.discord.ok ? `${live.discord.onlineCount} online` : 'offline'}
          </Badge>
          <Badge color={live.store.configured && !live.store.error ? 'amber' : 'zinc'}>
            Store {live.store.configured ? (live.store.error ? 'error' : 'connected') : 'needs key'}
          </Badge>
          <Select name="period" className="w-40">
            <option value="today">Today</option>
            <option value="week">This week</option>
            <option value="month">This month</option>
            <option value="season">Season 2</option>
          </Select>
          <Button href="/announcements">New announcement</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Players online"
          value={liveOnline.toLocaleString()}
          hint={`of ${liveMax.toLocaleString()} · live via mcstatus.io`}
          accent
        />
        <Stat
          title="Globally registered"
          value={stats.playersRegistered.toLocaleString()}
          change={stats.playersRegisteredChange}
          hint="mock until player DB is wired"
        />
        <Stat
          title="Highest recorded"
          value={peakDisplay.toLocaleString()}
          hint={
            liveOnline >= stats.peakPlayers
              ? 'includes current live sample'
              : stats.peakPlayersRecordedAt
          }
        />
        <Stat
          title="Avg playtime"
          value={stats.averagePlaytime}
          change={stats.averagePlaytimeChange}
          hint="per registered player (mock)"
        />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Most playtime"
          value={stats.mostPlaytimePlayer.username}
          hint={`${stats.mostPlaytimePlayer.hours.toLocaleString()} hours (mock)`}
        />
        <Stat
          title="New players today"
          value={stats.newPlayersToday.toLocaleString()}
          change={stats.newPlayersTodayChange}
          hint="first joins (mock)"
        />
        <Stat
          title="Discord members"
          value={live.discord.memberCount.toLocaleString()}
          hint={
            live.discord.ok
              ? `${live.discord.onlineCount.toLocaleString()} online · ${live.discord.guildName}`
              : live.discord.error ?? 'unavailable'
          }
        />
        <Stat
          title="Discord online"
          value={live.discord.onlineCount.toLocaleString()}
          hint={`${live.discord.boosts} boosts · Tier ${live.discord.premiumTier}`}
        />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Weekly players"
          value={stats.weeklyPlayers.toLocaleString()}
          change={stats.weeklyPlayersChange}
          hint="unique (7d · mock)"
        />
        <Stat
          title="Monthly players"
          value={stats.monthlyPlayers.toLocaleString()}
          change={stats.monthlyPlayersChange}
          hint="unique (30d · mock)"
        />
        <Stat
          title="Store revenue today"
          value={live.store.configured ? formatMoney(live.store.revenueToday, live.store.currency) : stats.storeRevenueToday}
          hint={
            live.store.configured
              ? live.store.error
                ? live.store.error
                : `${live.store.paymentCount} recent payments · ${live.store.currency ?? 'EUR'}`
              : 'Set TEBEX_SECRET for live totals'
          }
        />
        <Stat
          title="Unique voters today"
          value={stats.uniqueVotersToday.toLocaleString()}
          hint="across all sites (mock)"
        />
      </div>

      {live.minecraft.motd && (
        <div className="mt-8 rounded-xl bg-zinc-950/2.5 px-4 py-3 text-sm dark:bg-white/2.5">
          <span className="text-zinc-500">MOTD · </span>
          {live.minecraft.motd}
        </div>
      )}

      <div className="mt-10 grid gap-8 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <div className="flex items-end justify-between gap-4">
            <Subheading>Online trend (24h · sample)</Subheading>
            <Badge color="zinc">mock curve · live count is {liveOnline}</Badge>
          </div>
          <div className="mt-4 flex h-48 items-end gap-2 rounded-xl bg-zinc-950/2.5 p-4 dark:bg-white/2.5">
            {trend.map((point) => (
              <div key={point.hour} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t bg-zinc-950 dark:bg-white"
                  style={{ height: `${Math.max(8, (point.players / maxTrend) * 100)}%` }}
                  title={`${point.players} players`}
                />
                <span className="text-[10px] text-zinc-500">{point.hour.slice(0, 2)}</span>
              </div>
            ))}
          </div>

          <Subheading className="mt-10">
            {live.minecraft.playerSample.length > 0 ? 'Live player sample' : 'Directory sample (mock)'}
          </Subheading>
          <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
            <TableHead>
              <TableRow>
                <TableHeader>Player</TableHeader>
                <TableHeader>Rank</TableHeader>
                <TableHeader>Team</TableHeader>
                <TableHeader>Playtime</TableHeader>
                <TableHeader>K/D</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {(live.minecraft.playerSample.length > 0
                ? live.minecraft.playerSample.map((p, i) => ({
                    id: `live-${i}`,
                    username: p.name,
                    rank: '—',
                    team: undefined as string | undefined,
                    playtimeHours: 0,
                    kills: 0,
                    deaths: 1,
                    status: 'online' as const,
                    live: true,
                  }))
                : onlineNow.map((p) => ({ ...p, live: false }))
              ).map((player) => (
                <TableRow
                  key={player.id}
                  href={player.live ? undefined : `/players/${player.id}`}
                  title={player.username}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={`https://mc-heads.net/avatar/${player.username}/32`}
                        className="size-6"
                        alt=""
                      />
                      <span className="font-medium">{player.username}</span>
                    </div>
                  </TableCell>
                  <TableCell>{player.rank}</TableCell>
                  <TableCell className="text-zinc-500">{player.team ?? '—'}</TableCell>
                  <TableCell>
                    {player.live ? '—' : `${player.playtimeHours.toLocaleString()}h`}
                  </TableCell>
                  <TableCell>
                    {player.live ? '—' : (player.kills / Math.max(player.deaths, 1)).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge color="lime">{player.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-8">
          <div>
            <Subheading>Live integrations</Subheading>
            <div className="mt-4 space-y-3">
              <PulseRow
                label="Minecraft"
                value={`${liveOnline}/${liveMax}`}
                color={live.minecraft.online ? 'lime' : 'pink'}
              />
              <PulseRow
                label="Discord online"
                value={String(live.discord.onlineCount)}
                color={live.discord.ok ? 'sky' : 'zinc'}
              />
              <PulseRow label="Staff on duty" value={String(stats.staffOnDuty)} color="lime" />
              <PulseRow label="Open tickets" value={String(stats.ticketsOpen)} color="amber" />
              <PulseRow label="Active bans" value={String(stats.bansActive)} color="pink" />
            </div>
          </div>

          <div className="rounded-xl bg-zinc-950 p-5 text-white dark:bg-white dark:text-zinc-950">
            <div className="text-sm/6 font-medium opacity-70">Discord · {live.discord.guildName ?? 'APEX'}</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight">
              {live.discord.memberCount.toLocaleString()}
            </div>
            <div className="mt-1 text-sm opacity-70">
              {live.discord.onlineCount.toLocaleString()} online · discord.gg/{live.discord.inviteCode}
            </div>
            <Button href={live.discord.inviteUrl} target="_blank" className="mt-5 w-full" color="white">
              Open Discord
            </Button>
          </div>

          {liveSprint && (
            <div className="rounded-xl border border-zinc-950/10 p-5 dark:border-white/10">
              <div className="text-sm/6 font-medium text-zinc-500">Live weekly sprint</div>
              <div className="mt-2 text-xl font-semibold">{liveSprint.name}</div>
              <div className="mt-1 text-sm text-zinc-500">
                Prize {liveSprint.prize} · ends {liveSprint.endsAt}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-950/10 pt-4 dark:border-white/10">
                <div>
                  <div className="text-xs text-zinc-500">Leader</div>
                  <div className="font-medium">{liveSprint.leader}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-zinc-500">Kills</div>
                  <div className="text-2xl font-semibold">{liveSprint.leaderKills}</div>
                </div>
              </div>
              <Button href="/seasons" className="mt-5 w-full" outline>
                Manage sprints
              </Button>
            </div>
          )}

          <div>
            <Subheading>Server nodes</Subheading>
            <ul className="mt-4 divide-y divide-zinc-950/5 dark:divide-white/5">
              <li className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="text-sm/6 font-medium">{live.minecraft.host}</div>
                  <div className="text-xs/5 text-zinc-500">
                    {live.minecraft.version}
                    {live.minecraft.software ? ` · ${live.minecraft.software}` : ''}
                  </div>
                </div>
                <Badge color={live.minecraft.online ? 'lime' : 'pink'}>
                  {live.minecraft.online ? 'online' : 'offline'}
                </Badge>
              </li>
              {servers.slice(1, 5).map((server) => (
                <li key={server.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <div className="text-sm/6 font-medium">{server.name}</div>
                    <div className="text-xs/5 text-zinc-500">backend sample · not queried yet</div>
                  </div>
                  <Badge color="zinc">{server.status}</Badge>
                </li>
              ))}
            </ul>
            <Button href="/servers" plain className="mt-2">
              All servers →
            </Button>
          </div>

          <div>
            <Subheading>Live activity</Subheading>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-3 text-sm/6">
                <span className="w-14 shrink-0 text-zinc-500">now</span>
                <span>
                  {live.minecraft.host}: {liveOnline}/{liveMax} players ({live.minecraft.source})
                </span>
              </li>
              <li className="flex gap-3 text-sm/6">
                <span className="w-14 shrink-0 text-zinc-500">now</span>
                <span>
                  Discord: {live.discord.memberCount} members · {live.discord.onlineCount} online
                </span>
              </li>
              {activity.slice(0, 6).map((item) => (
                <li key={item.id} className="flex gap-3 text-sm/6">
                  <span className="w-14 shrink-0 text-zinc-500">{item.time}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

function PulseRow({
  label,
  value,
  color,
}: {
  label: string
  value: string
  color: 'lime' | 'amber' | 'pink' | 'orange' | 'sky' | 'zinc'
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-zinc-950/2.5 px-3 py-2.5 dark:bg-white/2.5">
      <span className="text-sm/6 text-zinc-600 dark:text-zinc-400">{label}</span>
      <Badge color={color}>{value}</Badge>
    </div>
  )
}
