import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { getTeams } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Teams' }

export default async function TeamsPage() {
  let teams = await getTeams()

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Teams</Heading>
          <Text className="mt-2">Formerly Clans — roster health, freeze flags, and kill leaderboards.</Text>
        </div>
        <div className="flex gap-3">
          <Button outline>Merge tools</Button>
          <Button>Create team</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <CardStat label="Active teams" value={String(teams.filter((t) => t.status === 'active').length)} />
        <CardStat label="Frozen" value={String(teams.filter((t) => t.status === 'frozen').length)} />
        <CardStat label="Total members" value={String(teams.reduce((a, t) => a + t.members, 0))} />
      </div>

      <Subheading className="mt-10">All teams</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Team</TableHeader>
            <TableHeader>Tag</TableHeader>
            <TableHeader>Leader</TableHeader>
            <TableHeader>Members</TableHeader>
            <TableHeader>Kills</TableHeader>
            <TableHeader>Wins</TableHeader>
            <TableHeader>Created</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader></TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {teams.map((team) => (
            <TableRow key={team.id}>
              <TableCell className="font-medium">{team.name}</TableCell>
              <TableCell>
                <Badge color="zinc">[{team.tag}]</Badge>
              </TableCell>
              <TableCell>{team.leader}</TableCell>
              <TableCell>{team.members}</TableCell>
              <TableCell>{team.kills.toLocaleString()}</TableCell>
              <TableCell>{team.wins.toLocaleString()}</TableCell>
              <TableCell className="text-zinc-500">{team.createdAt}</TableCell>
              <TableCell>
                <Badge color={team.status === 'active' ? 'lime' : team.status === 'frozen' ? 'amber' : 'zinc'}>
                  {team.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Button plain>Manage</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-zinc-950/2.5 px-4 py-3 dark:bg-white/2.5">
      <div className="text-sm/6 text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  )
}
