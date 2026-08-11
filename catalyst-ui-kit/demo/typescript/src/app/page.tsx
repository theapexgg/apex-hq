import { Stat } from '@/app/stat'
import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { PageHeader, SectionHeader, StatCard, Surface } from '@/components/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import {
  getDashboardStats,
  getHqNotifications,
  getOnlineTrend,
  getPlayers,
  getPunishments,
  getRecentActivity,
  getServers,
  getTickets,
  getTodos,
} from '@/data'
import { getLiveNetworkSnapshot } from '@/lib/live'
import { formatMoney } from '@/lib/tebex'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard',
}

export const revalidate = 30

export default async function Dashboard() {
  let [stats, trend, players, activity, servers, live, punishments, tickets, todos, notifications] =
    await Promise.all([
      getDashboardStats(),
      getOnlineTrend(),
      getPlayers(),
      getRecentActivity(),
      getServers(),
      getLiveNetworkSnapshot(),
      getPunishments(),
      getTickets(),
      getTodos(),
      getHqNotifications(),
    ])

  let onlineNow = players.filter((p) => p.status === 'online' || p.status === 'afk')
  let maxTrend = Math.max(...trend.map((t) => t.players), 1)
  let liveOnline = live.minecraft.playersOnline
  let liveMax = live.minecraft.playersMax
  let peakDisplay = Math.max(stats.peakPlayers, liveOnline)
  let activePunishments = punishments.filter((p) => p.active).length
  let openTickets = tickets.filter((t) => t.status === 'open' || t.status === 'waiting').length
  let todosToday = todos.filter((t) => t.bucket === 'today' && !t.done).length
  let unreadNotifs = notifications.filter((n) => !n.read)

  return (
    <>
      <PageHeader
        eyebrow="Network"
        title="Headquarters"
        description={`Live pulse for ${live.minecraft.host}${
          live.minecraft.online ? ' · proxy online' : ' · proxy offline'
        }.`}
        actions={
          <>
            <Badge color={live.minecraft.online ? 'lime' : 'pink'}>
              MC {live.minecraft.online ? 'online' : 'offline'}
            </Badge>
            <Badge color={live.discord.ok ? 'sky' : 'zinc'}>
              Discord {live.discord.ok ? `${live.discord.onlineCount} online` : 'offline'}
            </Badge>
            <Badge color={live.store.configured && !live.store.error ? 'amber' : 'zinc'}>
              Store {live.store.configured ? (live.store.error ? 'error' : 'connected') : 'needs key'}
            </Badge>
            <Button href="/announcements">New announcement</Button>
          </>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Players online"
          value={liveOnline.toLocaleString()}
          hint={`of ${liveMax.toLocaleString()} · live`}
          accent
        />
        <StatCard label="Open tickets" value={String(openTickets)} hint="Discord + website appeals" />
        <StatCard label="Active punishments" value={String(activePunishments)} hint="bans · mutes · warns" />
        <StatCard label="Todos today" value={String(todosToday)} hint="staff checklist" />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          title="Registered"
          value={stats.playersRegistered.toLocaleString()}
          change={stats.playersRegisteredChange}
          hint="mock until player DB"
        />
        <Stat title="Peak sample" value={peakDisplay.toLocaleString()} hint={stats.peakPlayersRecordedAt} />
        <Stat
          title="Store today"
          value={
            live.store.configured
              ? formatMoney(live.store.revenueToday, live.store.currency)
              : stats.storeRevenueToday
          }
          hint={
            live.store.configured
              ? live.store.error || `${live.store.paymentCount} recent payments`
              : 'Set TEBEX_SECRET'
          }
        />
        <Stat
          title="Discord members"
          value={live.discord.memberCount.toLocaleString()}
          hint={
            live.discord.ok
              ? `${live.discord.onlineCount.toLocaleString()} online`
              : live.discord.error ?? 'unavailable'
          }
        />
      </div>

      {live.minecraft.motd && (
        <div className="apex-surface mt-8 rounded-xl px-4 py-3 text-sm">
          <span className="font-head text-xs uppercase tracking-[0.14em] text-[var(--apex-gold)]">
            MOTD
          </span>
          <span className="ml-3 text-[var(--apex-text-muted)]">{live.minecraft.motd}</span>
        </div>
      )}

      <div className="mt-10 grid gap-8 xl:grid-cols-3">
        <div className="space-y-8 xl:col-span-2">
          <section className="apex-section">
            <SectionHeader
              title="Online trend (24h)"
              actions={<Badge color="zinc">sample · live {liveOnline}</Badge>}
            />
            <div className="apex-panel flex h-52 items-end gap-2 rounded-xl p-5">
              {trend.map((point) => (
                <div key={point.hour} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-[var(--apex-gold)] to-[var(--apex-gold-bright)] opacity-90"
                    style={{ height: `${Math.max(8, (point.players / maxTrend) * 100)}%` }}
                    title={`${point.players} players`}
                  />
                  <span className="text-[10px] text-[var(--apex-text-faint)]">{point.hour.slice(0, 2)}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="apex-section">
            <SectionHeader
              title={live.minecraft.playerSample.length > 0 ? 'Live player sample' : 'Directory sample'}
            />
            <Surface padded={false} className="overflow-hidden">
              <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
                <TableHead>
                  <TableRow>
                    <TableHeader>Player</TableHeader>
                    <TableHeader>Rank</TableHeader>
                    <TableHeader>Team</TableHeader>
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
                      <TableCell className="text-[var(--apex-text-muted)]">{player.team ?? '—'}</TableCell>
                      <TableCell>
                        <Badge color="lime">{player.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Surface>
          </section>
        </div>

        <div className="space-y-5">
          <div className="apex-panel rounded-xl p-5">
            <div className="font-head text-sm uppercase tracking-[0.12em] text-[var(--apex-gold)]">
              Ops pulse
            </div>
            <div className="mt-4 space-y-2.5">
              <PulseRow label="Minecraft" value={`${liveOnline}/${liveMax}`} color={live.minecraft.online ? 'lime' : 'pink'} />
              <PulseRow label="Staff on duty" value={String(stats.staffOnDuty)} color="lime" />
              <PulseRow label="Open tickets" value={String(openTickets)} color="amber" />
              <PulseRow label="Active punishments" value={String(activePunishments)} color="pink" />
              <PulseRow label="Todos today" value={String(todosToday)} color="sky" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Button href="/tickets" outline className="w-full">
                Tickets
              </Button>
              <Button href="/punishments" outline className="w-full">
                Punishments
              </Button>
              <Button href="/board" outline className="w-full">
                Kanban
              </Button>
              <Button href="/todo" outline className="w-full">
                Todo
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--apex-line-strong)] bg-gradient-to-br from-[var(--apex-gold-dim)] to-[#2a2010] p-5 text-[var(--apex-gold-bright)]">
            <div className="font-head text-xs uppercase tracking-[0.14em] opacity-80">
              Discord · {live.discord.guildName ?? 'APEX'}
            </div>
            <div className="mt-2 font-display text-4xl tracking-wide">
              {live.discord.memberCount.toLocaleString()}
            </div>
            <div className="mt-1 text-sm opacity-70">
              {live.discord.onlineCount.toLocaleString()} online · discord.gg/{live.discord.inviteCode}
            </div>
            <Button href={live.discord.inviteUrl} target="_blank" className="mt-5 w-full" color="dark/zinc">
              Open Discord
            </Button>
          </div>

          <Surface>
            <SectionHeader title="Notifications" />
            <ul className="mt-4 space-y-2.5">
              {unreadNotifs.length === 0 ? (
                <li className="text-sm text-[var(--apex-text-muted)]">All caught up.</li>
              ) : (
                unreadNotifs.slice(0, 5).map((n) => (
                  <li key={n.id} className="apex-panel rounded-lg px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <Badge color={n.kind === 'tebex' ? 'amber' : n.kind === 'mod' ? 'pink' : 'sky'}>
                        {n.kind}
                      </Badge>
                      <span className="text-xs text-[var(--apex-text-faint)]">{n.createdAt}</span>
                    </div>
                    <div className="mt-1 text-sm font-medium">{n.title}</div>
                    <div className="text-xs text-[var(--apex-text-muted)]">{n.body}</div>
                  </li>
                ))
              )}
            </ul>
            <Button href="/store" plain className="mt-3">
              Store & Tebex feed →
            </Button>
          </Surface>

          <Surface>
            <SectionHeader title="Server nodes" />
            <ul className="mt-3 divide-y divide-[var(--apex-line)]">
              <li className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="text-sm/6 font-medium">{live.minecraft.host}</div>
                  <div className="text-xs/5 text-[var(--apex-text-muted)]">
                    {live.minecraft.version}
                    {live.minecraft.software ? ` · ${live.minecraft.software}` : ''}
                  </div>
                </div>
                <Badge color={live.minecraft.online ? 'lime' : 'pink'}>
                  {live.minecraft.online ? 'online' : 'offline'}
                </Badge>
              </li>
              {servers.slice(1, 4).map((server) => (
                <li key={server.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <div className="text-sm/6 font-medium">{server.name}</div>
                    <div className="text-xs/5 text-[var(--apex-text-muted)]">backend sample</div>
                  </div>
                  <Badge color="zinc">{server.status}</Badge>
                </li>
              ))}
            </ul>
            <Button href="/servers" plain className="mt-2">
              All servers →
            </Button>
          </Surface>

          <Surface>
            <SectionHeader title="Live activity" />
            <ul className="mt-3 space-y-3">
              <li className="flex gap-3 text-sm/6">
                <span className="w-14 shrink-0 text-[var(--apex-text-faint)]">now</span>
                <span>
                  {live.minecraft.host}: {liveOnline}/{liveMax}
                </span>
              </li>
              {activity.slice(0, 5).map((item) => (
                <li key={item.id} className="flex gap-3 text-sm/6">
                  <span className="w-14 shrink-0 text-[var(--apex-text-faint)]">{item.time}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </Surface>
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
    <div className="flex items-center justify-between rounded-lg border border-[var(--apex-line)] bg-[var(--apex-cream)] px-3 py-2.5">
      <span className="text-sm/6 text-[var(--apex-text-muted)]">{label}</span>
      <Badge color={color}>{value}</Badge>
    </div>
  )
}
