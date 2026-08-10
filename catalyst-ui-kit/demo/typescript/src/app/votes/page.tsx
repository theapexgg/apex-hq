import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import { Field, FieldGroup, Fieldset, Label } from '@/components/fieldset'
import { Heading, Subheading } from '@/components/heading'
import { Input } from '@/components/input'
import { Switch, SwitchField } from '@/components/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { getVoteSites } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Vote Links' }

export default async function VotesPage() {
  let sites = await getVoteSites()
  let votesToday = sites.reduce((a, s) => a + s.votesToday, 0)
  let votesWeek = sites.reduce((a, s) => a + s.votesWeek, 0)

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Vote Links</Heading>
          <Text className="mt-2">Manage listing URLs, rewards, cooldowns, and vote funnel health.</Text>
        </div>
        <Button>Add vote site</Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <CardStat label="Votes today" value={votesToday.toLocaleString()} />
        <CardStat label="Votes this week" value={votesWeek.toLocaleString()} />
        <CardStat label="Enabled sites" value={String(sites.filter((s) => s.enabled).length)} />
      </div>

      <Subheading className="mt-10">Sites</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Site</TableHeader>
            <TableHeader>Reward</TableHeader>
            <TableHeader>Cooldown</TableHeader>
            <TableHeader>Today</TableHeader>
            <TableHeader>Week</TableHeader>
            <TableHeader>Month</TableHeader>
            <TableHeader>Enabled</TableHeader>
            <TableHeader></TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {sites.map((site) => (
            <TableRow key={site.id}>
              <TableCell>
                <div className="font-medium">{site.name}</div>
                <div className="max-w-xs truncate text-xs text-zinc-500">{site.url}</div>
              </TableCell>
              <TableCell>{site.reward}</TableCell>
              <TableCell>{site.cooldownHours}h</TableCell>
              <TableCell>{site.votesToday.toLocaleString()}</TableCell>
              <TableCell>{site.votesWeek.toLocaleString()}</TableCell>
              <TableCell>{site.votesMonth.toLocaleString()}</TableCell>
              <TableCell>
                <Badge color={site.enabled ? 'lime' : 'zinc'}>{site.enabled ? 'on' : 'off'}</Badge>
              </TableCell>
              <TableCell>
                <Button plain href={site.url} target="_blank">
                  Open
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Divider className="my-10" soft />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Subheading>Quick add</Subheading>
          <form className="mt-4 space-y-6">
            <Fieldset>
              <FieldGroup>
                <Field>
                  <Label>Display name</Label>
                  <Input name="name" placeholder="Minecraft-MP" />
                </Field>
                <Field>
                  <Label>Vote URL</Label>
                  <Input name="url" placeholder="https://…" />
                </Field>
                <Field>
                  <Label>Reward text</Label>
                  <Input name="reward" placeholder="1x Vote Key + 500 coins" />
                </Field>
                <Field>
                  <Label>Cooldown (hours)</Label>
                  <Input name="cooldown" type="number" defaultValue={24} />
                </Field>
                <SwitchField>
                  <Label>Enabled on /vote</Label>
                  <Switch name="enabled" defaultChecked />
                </SwitchField>
              </FieldGroup>
            </Fieldset>
            <Button type="submit">Save site</Button>
          </form>
        </div>
        <div>
          <Subheading>Player-facing /vote copy</Subheading>
          <Text className="mt-2">Shown in-game and on theapex.gg/vote.</Text>
          <div className="mt-4 rounded-xl bg-zinc-950 p-5 font-mono text-sm text-white dark:bg-white dark:text-zinc-950">
            <div>Vote for APEX and claim rewards:</div>
            <div className="mt-3 space-y-1 opacity-80">
              {sites
                .filter((s) => s.enabled)
                .map((s) => (
                  <div key={s.id}>
                    • {s.name} — {s.reward}
                  </div>
                ))}
            </div>
            <div className="mt-4 opacity-60">Cooldown cooldown · /vote claim</div>
          </div>
        </div>
      </div>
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
