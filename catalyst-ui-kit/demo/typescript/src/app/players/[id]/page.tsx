import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { DescriptionDetails, DescriptionList, DescriptionTerm } from '@/components/description-list'
import { Divider } from '@/components/divider'
import { Heading, Subheading } from '@/components/heading'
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
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar src={`https://mc-heads.net/avatar/${player.username}/64`} className="size-16" square alt="" />
          <div>
            <Heading>{player.username}</Heading>
            <Text className="mt-1 font-mono text-sm">{player.uuid}</Text>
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
          <Button outline href="/moderation">
            Punish
          </Button>
          <Button outline>Message</Button>
          <Button>Grant rank</Button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Playtime" value={`${player.playtimeHours.toLocaleString()}h`} />
        <Metric label="Kills" value={player.kills.toLocaleString()} />
        <Metric label="Deaths" value={player.deaths.toLocaleString()} />
        <Metric label="K/D" value={(player.kills / Math.max(player.deaths, 1)).toFixed(2)} />
      </div>

      <Divider className="my-10" soft />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Subheading>Profile</Subheading>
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
        </div>

        <div>
          <Subheading>Moderation history</Subheading>
          {punishments.length === 0 ? (
            <Text className="mt-4">No punishments on record. Clean slate.</Text>
          ) : (
            <ul className="mt-4 space-y-3">
              {punishments.map((p) => (
                <li key={p.id} className="rounded-lg bg-zinc-950/2.5 p-4 dark:bg-white/2.5">
                  <div className="flex items-center justify-between gap-3">
                    <Badge color={p.type === 'ban' || p.type === 'tempban' ? 'pink' : p.type === 'mute' ? 'orange' : 'amber'}>
                      {p.type}
                    </Badge>
                    <span className="text-xs text-zinc-500">{p.createdAt}</span>
                  </div>
                  <div className="mt-2 text-sm/6">{p.reason}</div>
                  <div className="mt-1 text-xs text-zinc-500">by {p.staff}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-zinc-950/2.5 px-4 py-4 dark:bg-white/2.5">
      <div className="text-sm/6 text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  )
}
