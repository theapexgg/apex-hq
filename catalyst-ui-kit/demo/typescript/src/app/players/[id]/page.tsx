import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { DescriptionDetails, DescriptionList, DescriptionTerm } from '@/components/description-list'
import { SectionHeader, StatCard, Surface } from '@/components/page-header'
import { Text } from '@/components/text'
import { getPlayer, getPunishments } from '@/data'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  let player = await getPlayer(params.id)
  return { title: player?.username ?? 'Player' }
}

export default async function PlayerDetailPage({ params }: { params: { id: string } }) {
  let player = await getPlayer(params.id)
  if (!player) notFound()

  let punishments = (await getPunishments()).filter(
    (p) => p.player.toLowerCase() === player.username.toLowerCase()
  )

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--apex-line)] pb-6">
        <div className="flex items-center gap-4">
          <div className="rounded-xl border border-[var(--apex-line)] bg-[var(--apex-bg-panel)] p-1.5">
            <Avatar src={`https://mc-heads.net/avatar/${player.username}/64`} className="size-16" square alt="" />
          </div>
          <div>
            <div className="font-head text-xs uppercase tracking-[0.18em] text-[var(--apex-gold)]">Player</div>
            <h1 className="mt-1 font-head text-2xl uppercase tracking-wide text-[var(--apex-text)] sm:text-xl">
              {player.username}
            </h1>
            <Text className="mt-1 font-mono text-sm text-[var(--apex-text-muted)]">{player.uuid}</Text>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge color="zinc">{player.rank}</Badge>
              <Badge color={player.status === 'online' ? 'lime' : player.status === 'afk' ? 'amber' : 'zinc'}>
                {player.status}
              </Badge>
              {player.team && <Badge color="sky">{player.team}</Badge>}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button outline href="/punishments">
            Punish
          </Button>
          <Button outline>Message</Button>
          <Button>Grant rank</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Playtime" value={`${player.playtimeHours.toLocaleString()}h`} accent />
        <StatCard label="Kills" value={player.kills.toLocaleString()} />
        <StatCard label="Deaths" value={player.deaths.toLocaleString()} />
        <StatCard label="K/D" value={(player.kills / Math.max(player.deaths, 1)).toFixed(2)} />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Surface>
          <SectionHeader title="Profile" />
          <DescriptionList className="mt-4">
            <DescriptionTerm>Country</DescriptionTerm>
            <DescriptionDetails>{player.country}</DescriptionDetails>
            <DescriptionTerm>First joined</DescriptionTerm>
            <DescriptionDetails>{player.firstJoined}</DescriptionDetails>
            <DescriptionTerm>Last seen</DescriptionTerm>
            <DescriptionDetails>{player.lastSeen}</DescriptionDetails>
            <DescriptionTerm>Wins</DescriptionTerm>
            <DescriptionDetails>{player.wins.toLocaleString()}</DescriptionDetails>
            <DescriptionTerm>Team</DescriptionTerm>
            <DescriptionDetails>{player.team ?? 'Unaffiliated'}</DescriptionDetails>
          </DescriptionList>
        </Surface>

        <Surface>
          <SectionHeader title="Moderation history" />
          {punishments.length === 0 ? (
            <Text className="mt-4 text-[var(--apex-text-muted)]">No punishments on record. Clean slate.</Text>
          ) : (
            <ul className="mt-4 space-y-3">
              {punishments.map((p) => (
                <li key={p.id} className="apex-panel rounded-lg p-4">
                  <div className="flex items-center justify-between gap-3">
                    <Badge color={p.type === 'ban' || p.type === 'tempban' ? 'pink' : p.type === 'mute' ? 'orange' : 'amber'}>
                      {p.type}
                    </Badge>
                    <span className="text-xs text-[var(--apex-text-faint)]">{p.createdAt}</span>
                  </div>
                  <div className="mt-2 text-sm/6 text-[var(--apex-text)]">{p.reason}</div>
                  <div className="mt-1 text-xs text-[var(--apex-text-muted)]">by {p.staff}</div>
                </li>
              ))}
            </ul>
          )}
        </Surface>
      </div>
    </>
  )
}
