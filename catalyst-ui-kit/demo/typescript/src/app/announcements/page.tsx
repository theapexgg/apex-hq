import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import { Field, FieldGroup, Fieldset, Label } from '@/components/fieldset'
import { Heading, Subheading } from '@/components/heading'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Text } from '@/components/text'
import { Textarea } from '@/components/textarea'
import { getAnnouncements } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Announcements' }

export default async function AnnouncementsPage() {
  let announcements = await getAnnouncements()

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Announcements</Heading>
          <Text className="mt-2">Push messages to website, in-game, Discord — or all channels at once.</Text>
        </div>
        <Button>Publish now</Button>
      </div>

      <div className="mt-10 grid gap-10 xl:grid-cols-5">
        <div className="xl:col-span-2">
          <Subheading>Compose</Subheading>
          <Divider className="my-4" soft />
          <form className="space-y-6">
            <Fieldset>
              <FieldGroup>
                <Field>
                  <Label>Title</Label>
                  <Input name="title" placeholder="Season 3 reminder…" />
                </Field>
                <Field>
                  <Label>Body</Label>
                  <Textarea name="body" rows={6} placeholder="Write the announcement…" />
                </Field>
                <Field>
                  <Label>Channel</Label>
                  <Select name="channel">
                    <option value="all">All channels</option>
                    <option value="website">Website only</option>
                    <option value="ingame">In-game only</option>
                    <option value="discord">Discord only</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Priority</Label>
                  <Select name="priority">
                    <option value="normal">Normal</option>
                    <option value="low">Low</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </Select>
                </Field>
                <Field>
                  <Label>Schedule (optional)</Label>
                  <Input type="datetime-local" name="publishAt" />
                </Field>
              </FieldGroup>
            </Fieldset>
            <div className="flex gap-3">
              <Button type="submit">Publish</Button>
              <Button type="button" outline>
                Save draft
              </Button>
            </div>
          </form>
        </div>

        <div className="xl:col-span-3">
          <Subheading>Queue & history</Subheading>
          <ul className="mt-4 space-y-4">
            {announcements.map((item) => (
              <li key={item.id} className="rounded-xl bg-zinc-950/2.5 p-5 dark:bg-white/2.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      color={
                        item.status === 'live'
                          ? 'lime'
                          : item.status === 'scheduled'
                            ? 'sky'
                            : item.status === 'draft'
                              ? 'zinc'
                              : 'pink'
                      }
                    >
                      {item.status}
                    </Badge>
                    <Badge color={item.priority === 'critical' ? 'pink' : item.priority === 'high' ? 'orange' : 'zinc'}>
                      {item.priority}
                    </Badge>
                    <Badge color="zinc">{item.channel}</Badge>
                  </div>
                  <span className="text-xs text-zinc-500">{item.createdAt}</span>
                </div>
                <div className="mt-3 text-lg/7 font-semibold">{item.title}</div>
                <Text className="mt-2">{item.body}</Text>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500">
                    by {item.author}
                    {item.publishAt ? ` · publish ${item.publishAt}` : ''}
                    {item.expiresAt ? ` · expires ${item.expiresAt}` : ''}
                  </span>
                  <div className="flex gap-2">
                    <Button plain>Edit</Button>
                    <Button plain>Duplicate</Button>
                    <Button plain>Kill</Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
