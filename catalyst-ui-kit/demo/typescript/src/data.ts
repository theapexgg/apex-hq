export type Player = {
  id: string
  username: string
  uuid: string
  rank: string
  status: 'online' | 'offline' | 'afk'
  firstJoined: string
  lastSeen: string
  playtimeHours: number
  kills: number
  deaths: number
  wins: number
  country: string
  team?: string
}

export type StaffMember = {
  id: string
  username: string
  uuid: string
  role: 'Owner' | 'Developer' | 'Manager' | 'Admin' | 'Mod' | 'Helper' | 'Builder' | 'Media'
  discord: string
  email: string
  status: 'online' | 'offline' | 'duty'
  joined: string
  permissions: string[]
}

export type Announcement = {
  id: string
  title: string
  body: string
  channel: 'website' | 'ingame' | 'discord' | 'all'
  status: 'draft' | 'scheduled' | 'live' | 'expired'
  author: string
  createdAt: string
  publishAt?: string
  expiresAt?: string
  priority: 'low' | 'normal' | 'high' | 'critical'
}

export type Punishment = {
  id: string
  player: string
  type: 'ban' | 'mute' | 'warn' | 'kick' | 'tempban'
  reason: string
  evidence?: string
  staff: string
  createdAt: string
  expiresAt?: string
  active: boolean
}

export type StoreOrder = {
  id: string
  player: string
  product: string
  amount: string
  status: 'completed' | 'pending' | 'refunded'
  date: string
}

export type ServerNode = {
  id: string
  name: string
  type: 'lobby' | 'kitpvp' | 'practice' | 'proxy'
  status: 'online' | 'offline' | 'restarting' | 'maintenance'
  players: number
  maxPlayers: number
  tps: number
  mspt: number
  uptime: string
  version: string
}

export type Rule = {
  id: string
  title: string
  body: string
  order: number
}

export type RuleSection = {
  id: string
  title: string
  status: 'draft' | 'live'
  order: number
  rules: Rule[]
}

export type KanbanLabel = 'bug' | 'content' | 'infra' | 'mod' | 'ops'
export type KanbanPriority = 'low' | 'medium' | 'high' | 'urgent'
export type KanbanColumnId = 'backlog' | 'in_progress' | 'review' | 'done'

export type KanbanCard = {
  id: string
  title: string
  description?: string
  column: KanbanColumnId
  assignee: string
  labels: KanbanLabel[]
  priority: KanbanPriority
  order: number
}

export type TodoBucket = 'today' | 'week' | 'later'

export type TodoItem = {
  id: string
  title: string
  done: boolean
  bucket: TodoBucket
  priority: KanbanPriority
  assignee: string
  due?: string
  shared: boolean
}

export type TicketSource = 'discord' | 'website'
export type TicketStatus = 'open' | 'waiting' | 'closed'
export type TicketType = 'support' | 'report' | 'unban' | 'store'

export type Ticket = {
  id: string
  subject: string
  player: string
  source: TicketSource
  type: TicketType
  status: TicketStatus
  assignee?: string
  createdAt: string
  updatedAt: string
  linkedPunishmentId?: string
  transcript: { author: string; at: string; body: string }[]
}

export type HqNotificationKind = 'tebex' | 'mod' | 'ticket' | 'server' | 'announce'

export type HqNotification = {
  id: string
  kind: HqNotificationKind
  title: string
  body: string
  href?: string
  createdAt: string
  read: boolean
}

export async function getDashboardStats() {
  return {
    playersOnline: 1847,
    playersOnlineChange: '+12.4%',
    playersRegistered: 248_392,
    playersRegisteredChange: '+1.8%',
    peakPlayers: 4128,
    peakPlayersRecordedAt: 'Jul 19, 2026 · 8:42 PM EST',
    peakPlayersChange: '+3.1%',
    averagePlaytime: '6h 42m',
    averagePlaytimeChange: '+8.2%',
    mostPlaytimePlayer: {
      username: 'NightbladeX',
      hours: 4821,
      uuid: 'a1b2c3d4',
    },
    newPlayersToday: 312,
    newPlayersTodayChange: '+18.6%',
    weeklyPlayers: 41_280,
    weeklyPlayersChange: '+5.4%',
    monthlyPlayers: 128_940,
    monthlyPlayersChange: '+9.1%',
    averageDailyPlayers: 6240,
    averageDailyPlayersChange: '+2.7%',
    averageSessionLength: '48m',
    averageSessionLengthChange: '-1.2%',
    storeRevenueToday: '$1,248.00',
    storeRevenueTodayChange: '+22.0%',
    bansActive: 184,
    mutesActive: 42,
    ticketsOpen: 17,
    staffOnDuty: 9,
    todosDueToday: 4,
    kanbanInProgress: 6,
  }
}

export async function getOnlineTrend() {
  return [
    { hour: '00:00', players: 920 },
    { hour: '02:00', players: 640 },
    { hour: '04:00', players: 510 },
    { hour: '06:00', players: 780 },
    { hour: '08:00', players: 1120 },
    { hour: '10:00', players: 1480 },
    { hour: '12:00', players: 1720 },
    { hour: '14:00', players: 1910 },
    { hour: '16:00', players: 2104 },
    { hour: '18:00', players: 2380 },
    { hour: '20:00', players: 2640 },
    { hour: '22:00', players: 2210 },
  ]
}

export async function getPlayers(): Promise<Player[]> {
  return [
    {
      id: '1',
      username: 'NightbladeX',
      uuid: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      rank: 'Apex+',
      status: 'online',
      firstJoined: 'Jan 12, 2024',
      lastSeen: 'Now',
      playtimeHours: 4821,
      kills: 89420,
      deaths: 22104,
      wins: 1842,
      country: 'US',
      team: 'Vanguard',
    },
    {
      id: '2',
      username: 'FrostPvP',
      uuid: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
      rank: 'Elite',
      status: 'online',
      firstJoined: 'Mar 3, 2024',
      lastSeen: 'Now',
      playtimeHours: 3102,
      kills: 55210,
      deaths: 19880,
      wins: 980,
      country: 'CA',
      team: 'Frostbite',
    },
    {
      id: '3',
      username: 'KitQueen',
      uuid: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
      rank: 'MVP',
      status: 'afk',
      firstJoined: 'Feb 18, 2025',
      lastSeen: '4m ago',
      playtimeHours: 1988,
      kills: 40112,
      deaths: 12004,
      wins: 744,
      country: 'GB',
      team: 'Nova',
    },
    {
      id: '4',
      username: 'SpawnCamp3r',
      uuid: 'd4e5f6a7-b8c9-0123-def0-234567890123',
      rank: 'Default',
      status: 'offline',
      firstJoined: 'Aug 1, 2026',
      lastSeen: '2h ago',
      playtimeHours: 14,
      kills: 88,
      deaths: 142,
      wins: 3,
      country: 'DE',
    },
    {
      id: '5',
      username: 'ApexLegend_',
      uuid: 'e5f6a7b8-c9d0-1234-ef01-345678901234',
      rank: 'Apex',
      status: 'online',
      firstJoined: 'Nov 9, 2024',
      lastSeen: 'Now',
      playtimeHours: 2654,
      kills: 67890,
      deaths: 15440,
      wins: 1201,
      country: 'AU',
      team: 'Vanguard',
    },
    {
      id: '6',
      username: 'SoupGod99',
      uuid: 'f6a7b8c9-d0e1-2345-f012-456789012345',
      rank: 'VIP',
      status: 'offline',
      firstJoined: 'Jun 22, 2025',
      lastSeen: '1d ago',
      playtimeHours: 842,
      kills: 12044,
      deaths: 8801,
      wins: 210,
      country: 'BR',
      team: 'SoupSquad',
    },
    {
      id: '7',
      username: 'CrystalEdge',
      uuid: 'a7b8c9d0-e1f2-3456-0123-567890123456',
      rank: 'Elite',
      status: 'online',
      firstJoined: 'Sep 14, 2024',
      lastSeen: 'Now',
      playtimeHours: 2201,
      kills: 33400,
      deaths: 9902,
      wins: 612,
      country: 'NL',
      team: 'Nova',
    },
    {
      id: '8',
      username: 'newplayer_88',
      uuid: 'b8c9d0e1-f2a3-4567-1234-678901234567',
      rank: 'Default',
      status: 'online',
      firstJoined: 'Aug 10, 2026',
      lastSeen: 'Now',
      playtimeHours: 1.4,
      kills: 4,
      deaths: 11,
      wins: 0,
      country: 'US',
    },
  ]
}

export async function getPlayer(id: string) {
  return (await getPlayers()).find((p) => p.id === id)
}

export async function getStaff(): Promise<StaffMember[]> {
  return [
    {
      id: 's1',
      username: 'MIXTRAY',
      uuid: 'staff-mixtray',
      role: 'Owner',
      discord: 'mixtray',
      email: 'mixtray@theapex.gg',
      status: 'duty',
      joined: 'Management',
      permissions: ['*'],
    },
    {
      id: 's2',
      username: 'Tommmy',
      uuid: 'staff-tommmy',
      role: 'Owner',
      discord: 'tommmy',
      email: 'tommmy@theapex.gg',
      status: 'duty',
      joined: 'Management',
      permissions: ['*'],
    },
    {
      id: 's3',
      username: 'Naiolix',
      uuid: 'staff-naiolix',
      role: 'Developer',
      discord: 'naiolix',
      email: 'naiolix@theapex.gg',
      status: 'online',
      joined: 'Management',
      permissions: ['*', 'dev'],
    },
    {
      id: 's4',
      username: 'SystemLink',
      uuid: 'staff-systemlink',
      role: 'Developer',
      discord: 'systemlink',
      email: 'systemlink@theapex.gg',
      status: 'online',
      joined: 'Management',
      permissions: ['*', 'dev'],
    },
    {
      id: 's5',
      username: 'ResetTab',
      uuid: 'staff-resettab',
      role: 'Manager',
      discord: 'resettab',
      email: 'resettab@theapex.gg',
      status: 'online',
      joined: 'Management',
      permissions: ['staff', 'moderation', 'announce', 'store'],
    },
    {
      id: 's6',
      username: 'Eyetai',
      uuid: 'staff-eyetai',
      role: 'Admin',
      discord: 'eyetai',
      email: 'eyetai@theapex.gg',
      status: 'online',
      joined: 'Staff',
      permissions: ['ban', 'mute', 'announce', 'tickets'],
    },
  ]
}

export async function getAnnouncements(): Promise<Announcement[]> {
  return [
    {
      id: 'a1',
      title: 'Season 3 Launches Friday',
      body: 'Season 3 goes live Friday, August 21. Wipe schedule, new kits, and prize pool details inside.',
      channel: 'all',
      status: 'live',
      author: 'MIXTRAY',
      createdAt: 'Aug 8, 2026',
      publishAt: 'Aug 8, 2026',
      priority: 'critical',
    },
    {
      id: 'a2',
      title: 'Clans → Teams rename',
      body: 'Clans have been renamed to Teams across the network. Existing clan data is preserved.',
      channel: 'website',
      status: 'live',
      author: 'Tommmy',
      createdAt: 'Aug 5, 2026',
      priority: 'high',
    },
    {
      id: 'a3',
      title: 'Weekly Sprint — $150',
      body: 'This week’s sprint is live. Top killer takes $150. Track standings in-game with /sprint.',
      channel: 'ingame',
      status: 'live',
      author: 'Eyetai',
      createdAt: 'Aug 10, 2026',
      expiresAt: 'Aug 17, 2026',
      priority: 'high',
    },
    {
      id: 'a4',
      title: 'Maintenance window draft',
      body: 'Proxy restart planned Tuesday 3:00 AM EST. Draft only — not published.',
      channel: 'discord',
      status: 'draft',
      author: 'Naiolix',
      createdAt: 'Aug 10, 2026',
      priority: 'normal',
    },
  ]
}

export async function getPunishments(): Promise<Punishment[]> {
  return [
    {
      id: 'p1',
      player: 'Haxor420',
      type: 'ban',
      reason: 'Unfair advantage / KillAura',
      evidence: 'AC screenshot + staff spectate clip',
      staff: 'Eyetai',
      createdAt: 'Aug 10, 2026 · 2:14 PM',
      active: true,
    },
    {
      id: 'p2',
      player: 'ToxicTom',
      type: 'mute',
      reason: 'Harassment in public chat',
      evidence: 'Chat logs #general 11:00–11:02',
      staff: 'ResetTab',
      createdAt: 'Aug 10, 2026 · 11:02 AM',
      expiresAt: 'Aug 11, 2026 · 11:02 AM',
      active: true,
    },
    {
      id: 'p3',
      player: 'SpawnCamp3r',
      type: 'warn',
      reason: 'Excessive spawn camping (1st notice)',
      staff: 'Eyetai',
      createdAt: 'Aug 9, 2026 · 9:40 PM',
      active: true,
    },
    {
      id: 'p4',
      player: 'AltFarmer12',
      type: 'tempban',
      reason: 'Alt abuse / economy',
      evidence: 'Shared IP with banned account AltFarmer11',
      staff: 'Tommmy',
      createdAt: 'Aug 8, 2026 · 4:20 PM',
      expiresAt: 'Aug 15, 2026 · 4:20 PM',
      active: true,
    },
    {
      id: 'p5',
      player: 'OldCheater',
      type: 'ban',
      reason: 'Appeal accepted — unbanned',
      staff: 'MIXTRAY',
      createdAt: 'Jul 2, 2026',
      active: false,
    },
    {
      id: 'p6',
      player: 'SpamBot99',
      type: 'kick',
      reason: 'Advertising Discord invite in lobby',
      staff: 'Eyetai',
      createdAt: 'Aug 11, 2026 · 9:12 AM',
      active: false,
    },
    {
      id: 'p7',
      player: 'RageQuitter',
      type: 'mute',
      reason: 'Toxicity after loss streak',
      staff: 'ResetTab',
      createdAt: 'Aug 7, 2026 · 8:00 PM',
      expiresAt: 'Aug 8, 2026 · 8:00 PM',
      active: false,
    },
  ]
}

export async function getStoreOrders(): Promise<StoreOrder[]> {
  return [
    {
      id: 'o9001',
      player: 'KitQueen',
      product: 'Apex+ Rank (Lifetime)',
      amount: '$49.99',
      status: 'completed',
      date: 'Aug 10, 2026 · 6:12 PM',
    },
    {
      id: 'o9002',
      player: 'FrostPvP',
      product: '2,500 Coins',
      amount: '$9.99',
      status: 'completed',
      date: 'Aug 10, 2026 · 4:01 PM',
    },
    {
      id: 'o9003',
      player: 'SoupGod99',
      product: 'Elite Rank (30d)',
      amount: '$14.99',
      status: 'pending',
      date: 'Aug 10, 2026 · 3:44 PM',
    },
  ]
}

export async function getServers(): Promise<ServerNode[]> {
  return [
    {
      id: 'proxy',
      name: 'Velocity Proxy',
      type: 'proxy',
      status: 'online',
      players: 1847,
      maxPlayers: 5000,
      tps: 20.0,
      mspt: 0.8,
      uptime: '14d 6h',
      version: '3.4.0',
    },
    {
      id: 'lobby-1',
      name: 'Lobby-1',
      type: 'lobby',
      status: 'online',
      players: 412,
      maxPlayers: 800,
      tps: 19.98,
      mspt: 2.1,
      uptime: '14d 6h',
      version: '1.21.1',
    },
    {
      id: 'kitpvp-1',
      name: 'KitPvP-1',
      type: 'kitpvp',
      status: 'online',
      players: 698,
      maxPlayers: 1000,
      tps: 19.84,
      mspt: 18.4,
      uptime: '6d 2h',
      version: '1.21.1',
    },
    {
      id: 'kitpvp-2',
      name: 'KitPvP-2',
      type: 'kitpvp',
      status: 'online',
      players: 521,
      maxPlayers: 1000,
      tps: 19.91,
      mspt: 14.2,
      uptime: '6d 2h',
      version: '1.21.1',
    },
    {
      id: 'practice-1',
      name: 'Practice-1',
      type: 'practice',
      status: 'maintenance',
      players: 0,
      maxPlayers: 400,
      tps: 0,
      mspt: 0,
      uptime: '—',
      version: '1.21.1',
    },
    {
      id: 'kitpvp-3',
      name: 'KitPvP-3',
      type: 'kitpvp',
      status: 'restarting',
      players: 0,
      maxPlayers: 1000,
      tps: 0,
      mspt: 0,
      uptime: '—',
      version: '1.21.1',
    },
  ]
}

export async function getRecentActivity() {
  return [
    { id: 'r1', time: '2m ago', text: 'NightbladeX reached 89,000 kills', tone: 'stat' as const },
    { id: 'r2', time: '6m ago', text: 'Eyetai banned Haxor420 for KillAura', tone: 'mod' as const },
    { id: 'r3', time: '12m ago', text: 'KitQueen purchased Apex+ Rank', tone: 'store' as const },
    { id: 'r4', time: '18m ago', text: '312 new players joined today', tone: 'growth' as const },
    { id: 'r5', time: '24m ago', text: 'Announcement published: Weekly Sprint — $150', tone: 'announce' as const },
    { id: 'r6', time: '41m ago', text: 'Practice-1 entered maintenance', tone: 'server' as const },
    { id: 'r7', time: '1h ago', text: 'Discord ticket #482 opened by ToxicTom', tone: 'ticket' as const },
    { id: 'r8', time: '2h ago', text: 'newplayer_88 registered from US', tone: 'growth' as const },
  ]
}

export async function getRuleSections(): Promise<RuleSection[]> {
  return [
    {
      id: 'rs1',
      title: 'General',
      status: 'live',
      order: 0,
      rules: [
        {
          id: 'r-g1',
          title: 'Respect staff and players',
          body: 'Harassment, hate speech, and targeted toxicity are not allowed. Treat the community like a competitive lobby, not a dumping ground.',
          order: 0,
        },
        {
          id: 'r-g2',
          title: 'No advertising',
          body: 'Do not promote other servers, Discord invites, or external stores without staff approval.',
          order: 1,
        },
      ],
    },
    {
      id: 'rs2',
      title: 'Chat',
      status: 'live',
      order: 1,
      rules: [
        {
          id: 'r-c1',
          title: 'No spam or caps abuse',
          body: 'Repeated messages, flood bots, and excessive caps will result in mute escalations.',
          order: 0,
        },
        {
          id: 'r-c2',
          title: 'English in public channels',
          body: 'Public lobby / global chat is English-first so staff can moderate. Party chat may use any language.',
          order: 1,
        },
      ],
    },
    {
      id: 'rs3',
      title: 'Combat',
      status: 'live',
      order: 2,
      rules: [
        {
          id: 'r-k1',
          title: 'No unfair advantages',
          body: 'Cheats, macros that automate PvP, and modified clients that alter combat are permanent-ban territory.',
          order: 0,
        },
        {
          id: 'r-k2',
          title: 'No cross-teaming abuse',
          body: 'Teaming outside of Teams / allowed game modes to grief solo players is punishable.',
          order: 1,
        },
      ],
    },
    {
      id: 'rs4',
      title: 'Trading & Economy',
      status: 'draft',
      order: 3,
      rules: [
        {
          id: 'r-t1',
          title: 'No real-money trades off-store',
          body: 'Ranks, coins, and cosmetics must go through store.theapex.gg. Off-platform RMT is a ban.',
          order: 0,
        },
      ],
    },
    {
      id: 'rs5',
      title: 'Appeals',
      status: 'live',
      order: 4,
      rules: [
        {
          id: 'r-a1',
          title: 'How to appeal',
          body: 'Open a Discord ticket with your IGN, punishment ID if known, and a short explanation. Do not spam staff DMs.',
          order: 0,
        },
      ],
    },
  ]
}

export async function getKanbanCards(): Promise<KanbanCard[]> {
  return [
    {
      id: 'k1',
      title: 'Fix kit selector lag on KitPvP-1',
      description: 'Players report 1–2s hitch when opening /kit during peak.',
      column: 'in_progress',
      assignee: 'Naiolix',
      labels: ['bug', 'infra'],
      priority: 'high',
      order: 0,
    },
    {
      id: 'k2',
      title: 'Season 3 rules draft review',
      description: 'Legal + combat sections need Owner pass.',
      column: 'review',
      assignee: 'MIXTRAY',
      labels: ['content', 'mod'],
      priority: 'urgent',
      order: 0,
    },
    {
      id: 'k3',
      title: 'Tebex webhook → HQ notifications',
      column: 'done',
      assignee: 'SystemLink',
      labels: ['ops', 'infra'],
      priority: 'medium',
      order: 0,
    },
    {
      id: 'k4',
      title: 'Staff onboarding checklist refresh',
      column: 'backlog',
      assignee: 'ResetTab',
      labels: ['ops', 'content'],
      priority: 'low',
      order: 0,
    },
    {
      id: 'k5',
      title: 'Mute escalation automations',
      description: '3rd mute in 7d → tempban suggestion in HQ.',
      column: 'backlog',
      assignee: 'Eyetai',
      labels: ['mod'],
      priority: 'medium',
      order: 1,
    },
    {
      id: 'k6',
      title: 'Practice-1 maintenance window',
      column: 'in_progress',
      assignee: 'Tommmy',
      labels: ['infra'],
      priority: 'high',
      order: 1,
    },
    {
      id: 'k7',
      title: 'Discord ticket categories cleanup',
      column: 'review',
      assignee: 'ResetTab',
      labels: ['ops'],
      priority: 'medium',
      order: 1,
    },
  ]
}

export async function getTodos(): Promise<TodoItem[]> {
  return [
    {
      id: 'td1',
      title: 'Review 3 open unban appeals',
      done: false,
      bucket: 'today',
      priority: 'high',
      assignee: 'Eyetai',
      due: 'Today · 6 PM',
      shared: true,
    },
    {
      id: 'td2',
      title: 'Post Season 3 Discord announcement',
      done: false,
      bucket: 'today',
      priority: 'urgent',
      assignee: 'MIXTRAY',
      due: 'Today · 4 PM',
      shared: true,
    },
    {
      id: 'td3',
      title: 'Check Tebex webhook secret in prod',
      done: true,
      bucket: 'today',
      priority: 'medium',
      assignee: 'SystemLink',
      shared: false,
    },
    {
      id: 'td4',
      title: 'Rotate Practice-1 after kit patch',
      done: false,
      bucket: 'week',
      priority: 'high',
      assignee: 'Naiolix',
      due: 'Wed',
      shared: true,
    },
    {
      id: 'td5',
      title: 'Update staff duty schedule',
      done: false,
      bucket: 'week',
      priority: 'medium',
      assignee: 'ResetTab',
      due: 'Fri',
      shared: true,
    },
    {
      id: 'td6',
      title: 'Archive expired mutes older than 90d',
      done: false,
      bucket: 'later',
      priority: 'low',
      assignee: 'Eyetai',
      shared: false,
    },
  ]
}

export async function getTickets(): Promise<Ticket[]> {
  return [
    {
      id: 't482',
      subject: 'Unban appeal — Haxor420',
      player: 'Haxor420',
      source: 'discord',
      type: 'unban',
      status: 'open',
      assignee: 'Eyetai',
      createdAt: 'Aug 11, 2026 · 10:02 AM',
      updatedAt: '12m ago',
      linkedPunishmentId: 'p1',
      transcript: [
        { author: 'Haxor420', at: '10:02', body: 'I was not cheating, please review the clip.' },
        { author: 'Ticket Bot', at: '10:02', body: 'Linked punishment p1 · permanent ban.' },
        { author: 'Eyetai', at: '10:18', body: 'Pulling anticheat logs — sit tight.' },
      ],
    },
    {
      id: 't481',
      subject: 'Store rank missing after payment',
      player: 'SoupGod99',
      source: 'discord',
      type: 'store',
      status: 'waiting',
      assignee: 'ResetTab',
      createdAt: 'Aug 11, 2026 · 9:40 AM',
      updatedAt: '28m ago',
      transcript: [
        { author: 'SoupGod99', at: '09:40', body: 'Paid for Elite 30d, still Default in lobby.' },
        { author: 'ResetTab', at: '09:55', body: 'Checking Tebex payment o9003 — pending on store side.' },
      ],
    },
    {
      id: 't480',
      subject: 'Report: teaming on KitPvP-2',
      player: 'FrostPvP',
      source: 'discord',
      type: 'report',
      status: 'open',
      createdAt: 'Aug 11, 2026 · 8:15 AM',
      updatedAt: '1h ago',
      transcript: [
        { author: 'FrostPvP', at: '08:15', body: 'Two defaults focusing solos at mid — clips attached.' },
      ],
    },
    {
      id: 't479',
      subject: 'Ban appeal form — AltFarmer12',
      player: 'AltFarmer12',
      source: 'website',
      type: 'unban',
      status: 'open',
      createdAt: 'Aug 10, 2026 · 7:22 PM',
      updatedAt: '4h ago',
      linkedPunishmentId: 'p4',
      transcript: [
        { author: 'AltFarmer12', at: '19:22', body: 'Submitted via theapex.gg appeal form. Shared IP was my brother.' },
      ],
    },
    {
      id: 't478',
      subject: 'How do Teams work in S3?',
      player: 'newplayer_88',
      source: 'discord',
      type: 'support',
      status: 'closed',
      assignee: 'ResetTab',
      createdAt: 'Aug 10, 2026 · 3:00 PM',
      updatedAt: 'Yesterday',
      transcript: [
        { author: 'newplayer_88', at: '15:00', body: 'Are clans gone?' },
        { author: 'ResetTab', at: '15:04', body: 'Renamed to Teams — same system. Closing as answered.' },
      ],
    },
  ]
}

export async function getHqNotifications(): Promise<HqNotification[]> {
  return [
    {
      id: 'n1',
      kind: 'tebex',
      title: 'Payment completed',
      body: 'KitQueen purchased Apex+ Rank (Lifetime)',
      href: '/store',
      createdAt: '12m ago',
      read: false,
    },
    {
      id: 'n2',
      kind: 'ticket',
      title: 'New Discord ticket',
      body: '#482 Unban appeal — Haxor420',
      href: '/tickets',
      createdAt: '18m ago',
      read: false,
    },
    {
      id: 'n3',
      kind: 'mod',
      title: 'Ban issued',
      body: 'Eyetai banned Haxor420 · KillAura',
      href: '/punishments',
      createdAt: '1h ago',
      read: false,
    },
    {
      id: 'n4',
      kind: 'tebex',
      title: 'Webhook validated',
      body: 'Tebex endpoint validation.webhook succeeded',
      href: '/store',
      createdAt: '2h ago',
      read: true,
    },
    {
      id: 'n5',
      kind: 'server',
      title: 'Node maintenance',
      body: 'Practice-1 entered maintenance',
      href: '/servers',
      createdAt: '3h ago',
      read: true,
    },
    {
      id: 'n6',
      kind: 'announce',
      title: 'Announcement live',
      body: 'Weekly Sprint — $150 published in-game',
      href: '/announcements',
      createdAt: '5h ago',
      read: true,
    },
  ]
}
