import { APEX_DISCORD_INVITE } from '@/lib/config'

export type DiscordStatus = {
  ok: boolean
  inviteCode: string
  inviteUrl: string
  guildId?: string
  guildName?: string
  description?: string
  memberCount: number
  onlineCount: number
  boosts: number
  premiumTier: number
  iconUrl?: string
  bannerUrl?: string
  vanityUrl?: string
  channelName?: string
  retrievedAt: string
  error?: string
}

type DiscordInviteResponse = {
  code?: string
  approximate_member_count?: number
  approximate_presence_count?: number
  guild?: {
    id: string
    name: string
    description?: string | null
    icon?: string | null
    banner?: string | null
    premium_subscription_count?: number
    premium_tier?: number
    vanity_url_code?: string | null
  }
  profile?: {
    member_count?: number
    online_count?: number
    description?: string | null
    icon_hash?: string | null
    premium_subscription_count?: number
    premium_tier?: number
  }
  channel?: { name?: string }
  message?: string
}

function discordAsset(guildId: string, hash: string | null | undefined, size = 128) {
  if (!hash) return undefined
  const ext = hash.startsWith('a_') ? 'gif' : 'png'
  return `https://cdn.discordapp.com/icons/${guildId}/${hash}.${ext}?size=${size}`
}

function discordBanner(guildId: string, hash: string | null | undefined, size = 512) {
  if (!hash) return undefined
  const ext = hash.startsWith('a_') ? 'gif' : 'png'
  return `https://cdn.discordapp.com/banners/${guildId}/${hash}.${ext}?size=${size}`
}

export async function getDiscordStatus(inviteCode = APEX_DISCORD_INVITE): Promise<DiscordStatus> {
  const inviteUrl = `https://discord.gg/${inviteCode}`

  try {
    const res = await fetch(
      `https://discord.com/api/v9/invites/${encodeURIComponent(inviteCode)}?with_counts=true&with_expiration=true`,
      {
        next: { revalidate: 60 },
        headers: { Accept: 'application/json' },
      }
    )

    const data = (await res.json()) as DiscordInviteResponse

    if (!res.ok || !data.guild) {
      return {
        ok: false,
        inviteCode,
        inviteUrl,
        memberCount: 0,
        onlineCount: 0,
        boosts: 0,
        premiumTier: 0,
        retrievedAt: new Date().toISOString(),
        error: data.message ?? `Discord HTTP ${res.status}`,
      }
    }

    const memberCount = data.profile?.member_count ?? data.approximate_member_count ?? 0
    const onlineCount = data.profile?.online_count ?? data.approximate_presence_count ?? 0

    return {
      ok: true,
      inviteCode,
      inviteUrl,
      guildId: data.guild.id,
      guildName: data.guild.name,
      description: data.profile?.description ?? data.guild.description ?? undefined,
      memberCount,
      onlineCount,
      boosts: data.profile?.premium_subscription_count ?? data.guild.premium_subscription_count ?? 0,
      premiumTier: data.profile?.premium_tier ?? data.guild.premium_tier ?? 0,
      iconUrl: discordAsset(data.guild.id, data.guild.icon ?? data.profile?.icon_hash),
      bannerUrl: discordBanner(data.guild.id, data.guild.banner),
      vanityUrl: data.guild.vanity_url_code ? `https://discord.gg/${data.guild.vanity_url_code}` : inviteUrl,
      channelName: data.channel?.name,
      retrievedAt: new Date().toISOString(),
    }
  } catch (error) {
    return {
      ok: false,
      inviteCode,
      inviteUrl,
      memberCount: 0,
      onlineCount: 0,
      boosts: 0,
      premiumTier: 0,
      retrievedAt: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown Discord error',
    }
  }
}
