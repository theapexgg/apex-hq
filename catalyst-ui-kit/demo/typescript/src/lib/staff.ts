/**
 * Headquarters staff ACL — FAIL CLOSED.
 * Nobody gets in unless they match this roster or an explicit env allowlist.
 */

export type StaffRole = 'Owner' | 'Developer' | 'Manager' | 'Admin' | 'Mod' | 'Helper' | 'Media' | 'Staff'

export type StaffMember = {
  ign: string
  role: StaffRole
  group: 'Management' | 'Staff'
}

/** Canonical roster mirrored from theapex.gg/staff */
export const APEX_STAFF_ROSTER: StaffMember[] = [
  { ign: 'MIXTRAY', role: 'Owner', group: 'Management' },
  { ign: 'Tommmy', role: 'Owner', group: 'Management' },
  { ign: 'Naiolix', role: 'Developer', group: 'Management' },
  { ign: 'SystemLink', role: 'Developer', group: 'Management' },
  { ign: 'ResetTab', role: 'Manager', group: 'Management' },
  { ign: 'Eyetai', role: 'Admin', group: 'Staff' },
]

function parseList(raw: string | undefined) {
  return (raw ?? '')
    .split(/[,;\s]+/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
}

export function staffIgnAllowlist(): Set<string> {
  const set = new Set(APEX_STAFF_ROSTER.map((m) => m.ign.toLowerCase()))
  for (const ign of parseList(process.env.HQ_STAFF_IGNS)) set.add(ign)
  return set
}

export function staffDiscordAllowlist(): Set<string> {
  return new Set(parseList(process.env.HQ_STAFF_DISCORD_IDS))
}

export function findStaffByIgn(ign: string | null | undefined) {
  if (!ign) return undefined
  const key = ign.trim().toLowerCase()
  return APEX_STAFF_ROSTER.find((m) => m.ign.toLowerCase() === key)
}

export type StaffCandidate = {
  ign?: string | null
  username?: string | null
  name?: string | null
  discordId?: string | null
  discord_id?: string | null
  discordUserId?: string | null
  staff?: boolean | null
  isStaff?: boolean | null
  roles?: unknown
  rank?: string | null
  group?: string | null
}

function rolesList(roles: unknown): string[] {
  if (!roles) return []
  if (Array.isArray(roles)) return roles.map((r) => String(r))
  if (typeof roles === 'string') return [roles]
  if (typeof roles === 'object') return Object.values(roles as Record<string, unknown>).map(String)
  return []
}

/**
 * Absolute staff gate. Default DENY.
 * Allow only if IGN/Discord is on the HQ allowlist, or API explicitly marks staff
 * AND that identity is still on our roster/allowlist when an allowlist exists.
 */
export function isStaffUser(user: StaffCandidate | null | undefined): boolean {
  if (!user) return false

  const ign = String(user.ign ?? user.username ?? user.name ?? '')
    .trim()
    .toLowerCase()
  const discordId = String(user.discordId ?? user.discord_id ?? user.discordUserId ?? '')
    .trim()
    .toLowerCase()

  const igns = staffIgnAllowlist()
  const discords = staffDiscordAllowlist()

  if (ign && igns.has(ign)) return true
  if (discordId && discords.size > 0 && discords.has(discordId)) return true

  // Never trust a bare staff flag alone for unknown accounts — roster is source of truth.
  // (Kept for future if API returns staff + known ign already covered above.)
  const apiStaff = user.staff === true || user.isStaff === true
  const roleHit = rolesList(user.roles).some((r) =>
    /^(owner|admin|mod|moderator|helper|manager|developer|dev|staff)$/i.test(String(r).trim())
  )
  if ((apiStaff || roleHit) && ign && igns.has(ign)) return true

  return false
}
