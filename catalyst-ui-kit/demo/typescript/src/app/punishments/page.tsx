import { PunishmentsClient } from '@/app/punishments/punishments-client'
import { getPunishments } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Punishments' }

export default async function PunishmentsPage() {
  const punishments = await getPunishments()
  return <PunishmentsClient initial={punishments} />
}
