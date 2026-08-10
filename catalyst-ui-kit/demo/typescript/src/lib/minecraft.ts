import { APEX_MC_HOST } from '@/lib/config'

export type MinecraftStatus = {
  online: boolean
  host: string
  port: number
  ip?: string
  playersOnline: number
  playersMax: number
  version: string
  software?: string
  motd: string
  playerSample: { name: string; uuid?: string }[]
  icon?: string
  retrievedAt: string
  source: 'mcstatus.io' | 'offline' | 'error'
  error?: string
}

type McStatusIoResponse = {
  online: boolean
  host: string
  port: number
  ip_address?: string
  version?: { name_clean?: string; name_raw?: string }
  players?: {
    online?: number
    max?: number
    list?: { name_clean?: string; name_raw?: string; uuid?: string }[]
  }
  motd?: { clean?: string }
  icon?: string
  software?: string
  retrieved_at?: number
}

export async function getMinecraftStatus(host = APEX_MC_HOST): Promise<MinecraftStatus> {
  try {
    const res = await fetch(`https://api.mcstatus.io/v2/status/java/${encodeURIComponent(host)}?query=true`, {
      next: { revalidate: 30 },
      headers: { Accept: 'application/json' },
    })

    if (!res.ok) {
      return {
        online: false,
        host,
        port: 25565,
        playersOnline: 0,
        playersMax: 0,
        version: '—',
        motd: '',
        playerSample: [],
        retrievedAt: new Date().toISOString(),
        source: 'error',
        error: `mcstatus.io HTTP ${res.status}`,
      }
    }

    const data = (await res.json()) as McStatusIoResponse

    return {
      online: Boolean(data.online),
      host: data.host ?? host,
      port: data.port ?? 25565,
      ip: data.ip_address,
      playersOnline: data.players?.online ?? 0,
      playersMax: data.players?.max ?? 0,
      version: data.version?.name_clean ?? data.version?.name_raw ?? '—',
      software: data.software,
      motd: data.motd?.clean?.replace(/\n/g, ' · ') ?? '',
      playerSample: (data.players?.list ?? []).map((p) => ({
        name: p.name_clean ?? p.name_raw ?? 'Unknown',
        uuid: p.uuid,
      })),
      icon: data.icon,
      retrievedAt: data.retrieved_at ? new Date(data.retrieved_at).toISOString() : new Date().toISOString(),
      source: data.online ? 'mcstatus.io' : 'offline',
    }
  } catch (error) {
    return {
      online: false,
      host,
      port: 25565,
      playersOnline: 0,
      playersMax: 0,
      version: '—',
      motd: '',
      playerSample: [],
      retrievedAt: new Date().toISOString(),
      source: 'error',
      error: error instanceof Error ? error.message : 'Unknown Minecraft status error',
    }
  }
}
