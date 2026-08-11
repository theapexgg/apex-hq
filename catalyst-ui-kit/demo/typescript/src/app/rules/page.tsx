import { RulesClient } from '@/app/rules/rules-client'
import { getRuleSections } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Rules' }

export default async function RulesPage() {
  const sections = await getRuleSections()
  return <RulesClient initial={sections} />
}
