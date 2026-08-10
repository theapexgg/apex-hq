import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { getNewsPosts } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'News CMS' }

export default async function NewsPage() {
  let posts = await getNewsPosts()

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>News CMS</Heading>
          <Text className="mt-2">Articles published to theapex.gg/news — drafts, featured flags, slugs.</Text>
        </div>
        <Button>New article</Button>
      </div>

      <Subheading className="mt-10">All posts</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Title</TableHeader>
            <TableHeader>Slug</TableHeader>
            <TableHeader>Author</TableHeader>
            <TableHeader>Updated</TableHeader>
            <TableHeader>Featured</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader></TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {posts.map((post) => (
            <TableRow key={post.id}>
              <TableCell>
                <div className="font-medium">{post.title}</div>
                <div className="mt-1 max-w-md text-xs text-zinc-500">{post.excerpt}</div>
              </TableCell>
              <TableCell className="font-mono text-xs text-zinc-500">/news/{post.slug}</TableCell>
              <TableCell>{post.author}</TableCell>
              <TableCell className="text-zinc-500">{post.updatedAt}</TableCell>
              <TableCell>
                <Badge color={post.featured ? 'sky' : 'zinc'}>{post.featured ? 'yes' : 'no'}</Badge>
              </TableCell>
              <TableCell>
                <Badge color={post.status === 'published' ? 'lime' : post.status === 'draft' ? 'amber' : 'zinc'}>
                  {post.status}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button plain>Edit</Button>
                  <Button plain href={`https://theapex.gg/news/${post.slug}`} target="_blank">
                    View
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
