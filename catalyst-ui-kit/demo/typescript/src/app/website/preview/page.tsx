import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading } from '@/components/heading'
import { Text } from '@/components/text'
import { getNewsPosts, getWebsiteContent } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Website Preview' }

export default async function WebsitePreviewPage() {
  let [site, news] = await Promise.all([getWebsiteContent(), getNewsPosts()])
  let featured = news.filter((n) => n.featured && n.status === 'published')

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Live Preview</Heading>
          <Text className="mt-2">Sandbox render of theapex.gg homepage content from HQ.</Text>
        </div>
        <div className="flex gap-3">
          <Button outline href="/website">
            Back to editor
          </Button>
          <Button href="https://theapex.gg/" target="_blank">
            Compare live
          </Button>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-950/10 bg-zinc-950 text-white shadow-sm dark:border-white/10">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-red-400" />
            <span className="size-2.5 rounded-full bg-amber-400" />
            <span className="size-2.5 rounded-full bg-lime-400" />
            <span className="ml-3 text-white/50">theapex.gg</span>
          </div>
          <Badge color="zinc">Preview</Badge>
        </div>

        <div className="border-b border-white/10 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-semibold tracking-wide">APEX Network</div>
            <nav className="flex flex-wrap gap-4 text-sm text-white/70">
              {site.navLinks
                .filter((l) => l.enabled)
                .map((l) => (
                  <span key={l.href}>{l.label}</span>
                ))}
            </nav>
          </div>
        </div>

        <div className="px-6 py-16 sm:px-12 sm:py-24">
          <div className="text-sm font-medium tracking-[0.2em] text-white/50">{site.hero.joinIp}</div>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">{site.hero.headline}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/70">{site.hero.subheadline}</p>
          <div className="mt-8 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-zinc-950">
            {site.hero.cta} · {site.hero.joinIp}
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-10 sm:px-12">
          <div className="text-sm font-medium text-white/50">Latest</div>
          <ul className="mt-4 space-y-3">
            {featured.map((post) => (
              <li key={post.id} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3">
                <span className="text-lg">{post.title}</span>
                <span className="shrink-0 text-xs text-white/40">{post.publishedAt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
