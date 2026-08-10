import { getLiveNetworkSnapshot } from '@/lib/live'
import { NextResponse } from 'next/server'

export const revalidate = 30

export async function GET() {
  const snapshot = await getLiveNetworkSnapshot()
  return NextResponse.json(snapshot)
}
