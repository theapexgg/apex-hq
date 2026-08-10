import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Divider } from '@/components/divider'
import { Field, FieldGroup, Fieldset, Label } from '@/components/fieldset'
import { Heading, Subheading } from '@/components/heading'
import { Input } from '@/components/input'
import { Switch, SwitchField } from '@/components/switch'
import { Text } from '@/components/text'
import { Textarea } from '@/components/textarea'
import { getNewsPosts, getWebsiteContent } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Website Editor' }

export default async function WebsiteEditorPage() {
  let [site, news] = await Promise.all([getWebsiteContent(), getNewsPosts()])
  let featured = news.filter((n) => n.featured && n.status === 'published')

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>theapex.gg Editor</Heading>
          <Text className="mt-2">
            Edit hero, nav, SEO, and featured news that power{' '}
            <a className="underline" href="https://theapex.gg/" target="_blank" rel="noreferrer">
              theapex.gg
            </a>
            .
          </Text>
        </div>
        <div className="flex gap-3">
          <Button outline href="/website/preview">
            Preview
          </Button>
          <Button href="https://theapex.gg/" target="_blank">
            Open live site
          </Button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Badge color="lime">Connected</Badge>
        <Badge color="zinc">Production · theapex.gg</Badge>
        <Badge color="sky">Draft autosave on</Badge>
      </div>

      <div className="mt-10 grid gap-10 xl:grid-cols-2">
        <div>
          <Subheading>Hero</Subheading>
          <Divider className="my-4" soft />
          <form className="space-y-6">
            <Fieldset>
              <FieldGroup>
                <Field>
                  <Label>Headline</Label>
                  <Input name="headline" defaultValue={site.hero.headline} />
                </Field>
                <Field>
                  <Label>Subheadline</Label>
                  <Textarea name="subheadline" rows={3} defaultValue={site.hero.subheadline} />
                </Field>
                <Field>
                  <Label>CTA label</Label>
                  <Input name="cta" defaultValue={site.hero.cta} />
                </Field>
                <Field>
                  <Label>Join IP</Label>
                  <Input name="joinIp" defaultValue={site.hero.joinIp} />
                </Field>
              </FieldGroup>
            </Fieldset>
            <Button type="submit">Save hero</Button>
          </form>

          <Subheading className="mt-12">Navigation</Subheading>
          <Divider className="my-4" soft />
          <ul className="space-y-3">
            {site.navLinks.map((link) => (
              <li
                key={link.href}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-zinc-950/2.5 px-4 py-3 dark:bg-white/2.5"
              >
                <div>
                  <div className="font-medium">{link.label}</div>
                  <div className="text-xs text-zinc-500">{link.href}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge color={link.enabled ? 'lime' : 'zinc'}>{link.enabled ? 'visible' : 'hidden'}</Badge>
                  <Button plain>Edit</Button>
                </div>
              </li>
            ))}
          </ul>
          <Button className="mt-4" outline>
            Add nav link
          </Button>
        </div>

        <div>
          <Subheading>SEO & globals</Subheading>
          <Divider className="my-4" soft />
          <form className="space-y-6">
            <Fieldset>
              <FieldGroup>
                {site.sections.map((section) => (
                  <Field key={section.id}>
                    <Label>{section.label}</Label>
                    {section.type === 'markdown' || section.content.length > 80 ? (
                      <Textarea name={section.key} rows={3} defaultValue={section.content} />
                    ) : (
                      <Input name={section.key} defaultValue={section.content} />
                    )}
                  </Field>
                ))}
                <SwitchField>
                  <Label>Show Season 3 launch banner</Label>
                  <Switch name="seasonBanner" defaultChecked />
                </SwitchField>
              </FieldGroup>
            </Fieldset>
            <Button type="submit">Save globals</Button>
          </form>

          <Subheading className="mt-12">Featured news on homepage</Subheading>
          <Text className="mt-2">These cards render under the hero on theapex.gg.</Text>
          <ul className="mt-4 space-y-3">
            {featured.map((post) => (
              <li key={post.id} className="rounded-lg bg-zinc-950/2.5 p-4 dark:bg-white/2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">{post.title}</div>
                    <div className="mt-1 text-sm text-zinc-500">{post.excerpt}</div>
                    <div className="mt-2 text-xs text-zinc-500">
                      /news/{post.slug} · {post.publishedAt}
                    </div>
                  </div>
                  <Button plain href={`/news`}>
                    Edit
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <Button href="/news" outline>
              Open News CMS
            </Button>
            <Button href="/website/preview" outline>
              Preview homepage
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
