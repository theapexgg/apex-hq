import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import { Field, FieldGroup, Fieldset, Label } from '@/components/fieldset'
import { Heading, Subheading } from '@/components/heading'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { Textarea } from '@/components/textarea'
import { getPunishments } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Moderation' }

export default async function ModerationPage() {
  let punishments = await getPunishments()
  let active = punishments.filter((p) => p.active)

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Moderation</Heading>
          <Text className="mt-2">Bans, mutes, warns, kicks — issue punishments and audit the ledger.</Text>
        </div>
        <Button outline>Appeal queue</Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-4">
        <CardStat label="Active" value={String(active.length)} />
        <CardStat label="Bans" value={String(active.filter((p) => p.type === 'ban' || p.type === 'tempban').length)} />
        <CardStat label="Mutes" value={String(active.filter((p) => p.type === 'mute').length)} />
        <CardStat label="Warns" value={String(active.filter((p) => p.type === 'warn').length)} />
      </div>

      <div className="mt-10 grid gap-10 xl:grid-cols-5">
        <div className="xl:col-span-2">
          <Subheading>Issue punishment</Subheading>
          <Divider className="my-4" soft />
          <form className="space-y-6">
            <Fieldset>
              <FieldGroup>
                <Field>
                  <Label>Player</Label>
                  <Input name="player" placeholder="Username" />
                </Field>
                <Field>
                  <Label>Type</Label>
                  <Select name="type">
                    <option value="warn">Warn</option>
                    <option value="kick">Kick</option>
                    <option value="mute">Mute</option>
                    <option value="tempban">Temp ban</option>
                    <option value="ban">Permanent ban</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Duration</Label>
                  <Select name="duration">
                    <option value="1h">1 hour</option>
                    <option value="1d">1 day</option>
                    <option value="7d">7 days</option>
                    <option value="30d">30 days</option>
                    <option value="perm">Permanent</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Reason</Label>
                  <Textarea name="reason" rows={4} placeholder="Evidence / rule broken…" />
                </Field>
              </FieldGroup>
            </Fieldset>
            <Button type="submit" color="dark/zinc">
              Apply punishment
            </Button>
          </form>
        </div>

        <div className="xl:col-span-3">
          <Subheading>Ledger</Subheading>
          <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
            <TableHead>
              <TableRow>
                <TableHeader>Player</TableHeader>
                <TableHeader>Type</TableHeader>
                <TableHeader>Reason</TableHeader>
                <TableHeader>Staff</TableHeader>
                <TableHeader>When</TableHeader>
                <TableHeader>Active</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {punishments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.player}</TableCell>
                  <TableCell>
                    <Badge
                      color={
                        p.type === 'ban' || p.type === 'tempban'
                          ? 'pink'
                          : p.type === 'mute'
                            ? 'orange'
                            : p.type === 'kick'
                              ? 'amber'
                              : 'zinc'
                      }
                    >
                      {p.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs">{p.reason}</TableCell>
                  <TableCell className="text-zinc-500">{p.staff}</TableCell>
                  <TableCell className="text-zinc-500">{p.createdAt}</TableCell>
                  <TableCell>
                    <Badge color={p.active ? 'lime' : 'zinc'}>{p.active ? 'yes' : 'no'}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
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
