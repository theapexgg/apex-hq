import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { getSeasons, getSprints } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Seasons & Sprints' }

export default async function SeasonsPage() {
  let [seasons, sprints] = await Promise.all([getSeasons(), getSprints()])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Seasons & Sprints</Heading>
          <Text className="mt-2">Season windows, prize pools, and the $150 weekly sprint ladder.</Text>
        </div>
        <div className="flex gap-3">
          <Button outline>New sprint</Button>
          <Button>Configure Season 3</Button>
        </div>
      </div>

      <Subheading className="mt-10">Seasons</Subheading>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {seasons.map((season) => (
          <div key={season.id} className="rounded-xl bg-zinc-950/2.5 p-5 dark:bg-white/2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-lg font-semibold">{season.name}</div>
              <Badge
                color={season.status === 'active' ? 'lime' : season.status === 'upcoming' ? 'sky' : 'zinc'}
              >
                {season.status}
              </Badge>
            </div>
            <div className="mt-4 space-y-2 text-sm/6 text-zinc-600 dark:text-zinc-400">
              <div>
                {season.startsAt} → {season.endsAt}
              </div>
              <div>Prize pool {season.prizePool}</div>
              <div>{season.participants.toLocaleString()} participants</div>
            </div>
            <Button className="mt-5" plain>
              Manage →
            </Button>
          </div>
        ))}
      </div>

      <Subheading className="mt-12">Weekly sprints</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Sprint</TableHeader>
            <TableHeader>Prize</TableHeader>
            <TableHeader>Window</TableHeader>
            <TableHeader>Leader</TableHeader>
            <TableHeader>Kills</TableHeader>
            <TableHeader>Status</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {sprints.map((sprint) => (
            <TableRow key={sprint.id}>
              <TableCell className="font-medium">{sprint.name}</TableCell>
              <TableCell>{sprint.prize}</TableCell>
              <TableCell className="text-zinc-500">
                {sprint.startsAt} → {sprint.endsAt}
              </TableCell>
              <TableCell>{sprint.leader}</TableCell>
              <TableCell>{sprint.leaderKills.toLocaleString()}</TableCell>
              <TableCell>
                <Badge color={sprint.status === 'live' ? 'lime' : sprint.status === 'upcoming' ? 'sky' : 'zinc'}>
                  {sprint.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
