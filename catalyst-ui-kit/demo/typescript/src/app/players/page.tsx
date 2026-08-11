import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Input, InputGroup } from '@/components/input'
import { FilterBar, PageHeader, SectionHeader, StatCard, Surface } from '@/components/page-header'
import { Select } from '@/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getPlayers } from '@/data'
import { MagnifyingGlassIcon } from '@heroicons/react/16/solid'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Players' }

export default async function PlayersPage() {
  let players = await getPlayers()

  return (
    <>
      <PageHeader
        eyebrow="Directory"
        title="Players"
        description="Search accounts, playtime leaders, and live presence across the network."
        actions={
          <>
            <Button outline>Export CSV</Button>
            <Button>Lookup UUID</Button>
          </>
        }
      />

      <FilterBar className="mt-8">
        <div className="w-full max-w-sm">
          <InputGroup>
            <MagnifyingGlassIcon data-slot="icon" />
            <Input name="search" placeholder="Search username or UUID&hellip;" />
          </InputGroup>
        </div>
        <Select name="status" className="w-40">
          <option value="all">All statuses</option>
          <option value="online">Online</option>
          <option value="offline">Offline</option>
          <option value="afk">AFK</option>
        </Select>
        <Select name="rank" className="w-40">
          <option value="all">All ranks</option>
          <option value="apex+">Apex+</option>
          <option value="apex">Apex</option>
          <option value="elite">Elite</option>
          <option value="mvp">MVP</option>
          <option value="vip">VIP</option>
          <option value="default">Default</option>
        </Select>
        <Select name="sort" className="w-44">
          <option value="playtime">Sort: playtime</option>
          <option value="kills">Sort: kills</option>
          <option value="joined">Sort: joined</option>
          <option value="last_seen">Sort: last seen</option>
        </Select>
      </FilterBar>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Loaded players" value={String(players.length)} accent />
        <StatCard label="Online in view" value={String(players.filter((p) => p.status === 'online').length)} />
        <StatCard
          label="Total playtime (view)"
          value={`${Math.round(players.reduce((a, p) => a + p.playtimeHours, 0)).toLocaleString()}h`}
        />
      </div>

      <section className="apex-section mt-10">
        <SectionHeader title="Directory" />
        <Surface padded={false} className="overflow-hidden">
          <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
            <TableHead>
              <TableRow>
                <TableHeader>Player</TableHeader>
                <TableHeader>Rank</TableHeader>
                <TableHeader>Team</TableHeader>
                <TableHeader>Playtime</TableHeader>
                <TableHeader>Kills</TableHeader>
                <TableHeader>Wins</TableHeader>
                <TableHeader>First joined</TableHeader>
                <TableHeader>Last seen</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {players.map((player) => (
                <TableRow key={player.id} href={`/players/${player.id}`} title={player.username}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar src={`https://mc-heads.net/avatar/${player.username}/32`} className="size-6" alt="" />
                      <div>
                        <div className="font-medium">{player.username}</div>
                        <div className="text-xs text-[var(--apex-text-faint)]">{player.country}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{player.rank}</TableCell>
                  <TableCell className="text-[var(--apex-text-muted)]">{player.team ?? '—'}</TableCell>
                  <TableCell>{player.playtimeHours.toLocaleString()}h</TableCell>
                  <TableCell>{player.kills.toLocaleString()}</TableCell>
                  <TableCell>{player.wins.toLocaleString()}</TableCell>
                  <TableCell className="text-[var(--apex-text-muted)]">{player.firstJoined}</TableCell>
                  <TableCell className="text-[var(--apex-text-muted)]">{player.lastSeen}</TableCell>
                  <TableCell>
                    <Badge color={player.status === 'online' ? 'lime' : player.status === 'afk' ? 'amber' : 'zinc'}>
                      {player.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Surface>
      </section>
    </>
  )
}
