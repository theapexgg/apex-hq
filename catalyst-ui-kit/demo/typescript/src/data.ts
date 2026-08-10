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

export type VoteSite = {
  id: string
  name: string
  url: string
  reward: string
  cooldownHours: number
  enabled: boolean
  votesToday: number
  votesWeek: number
  votesMonth: number
}

export type NewsPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  body: string
  status: 'draft' | 'published' | 'archived'
  publishedAt?: string
  updatedAt: string
  author: string
  featured: boolean
}

export type WebsiteSection = {
  id: string
  key: string
  label: string
  content: string
  type: 'text' | 'markdown' | 'html' | 'link'
}

export type Punishment = {
  id: string
  player: string
  type: 'ban' | 'mute' | 'warn' | 'kick' | 'tempban'
  reason: string
  staff: string
  createdAt: string
  expiresAt?: string
  active: boolean
}

export type Team = {
  id: string
  name: string
  tag: string
  leader: string
  members: number
  kills: number
  wins: number
  createdAt: string
  status: 'active' | 'disbanded' | 'frozen'
}

export type Season = {
  id: string
  name: string
  status: 'upcoming' | 'active' | 'ended'
  startsAt: string
  endsAt: string
  prizePool: string
  participants: number
}

export type Sprint = {
  id: string
  name: string
  week: number
  prize: string
  status: 'upcoming' | 'live' | 'ended'
  startsAt: string
  endsAt: string
  leader: string
  leaderKills: number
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
    uniqueVotersToday: 1892,
    storeRevenueToday: '$1,248.00',
    storeRevenueTodayChange: '+22.0%',
    bansActive: 184,
    mutesActive: 42,
    ticketsOpen: 17,
    staffOnDuty: 9,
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
      author: 'atomisfat',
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
      author: 'ApexAdmin',
      createdAt: 'Aug 5, 2026',
      priority: 'high',
    },
    {
      id: 'a3',
      title: 'Weekly Sprint — $150',
      body: 'This week’s sprint is live. Top killer takes $150. Track standings in-game with /sprint.',
      channel: 'ingame',
      status: 'live',
      author: 'ModMaven',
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
      author: 'ApexAdmin',
      createdAt: 'Aug 10, 2026',
      priority: 'normal',
    },
    {
      id: 'a5',
      title: 'Holiday double XP',
      body: 'Double XP event scheduled for Labor Day weekend.',
      channel: 'all',
      status: 'scheduled',
      author: 'ClipMaster',
      createdAt: 'Aug 9, 2026',
      publishAt: 'Aug 29, 2026',
      priority: 'normal',
    },
  ]
}

export async function getVoteSites(): Promise<VoteSite[]> {
  return [
    {
      id: 'v1',
      name: 'Minecraft-MP',
      url: 'https://minecraft-mp.com/server/apex',
      reward: '1x Vote Key + 500 coins',
      cooldownHours: 24,
      enabled: true,
      votesToday: 842,
      votesWeek: 5120,
      votesMonth: 19840,
    },
    {
      id: 'v2',
      name: 'Planet Minecraft',
      url: 'https://www.planetminecraft.com/server/the-apex',
      reward: '1x Vote Key + 500 coins',
      cooldownHours: 24,
      enabled: true,
      votesToday: 611,
      votesWeek: 3890,
      votesMonth: 14220,
    },
    {
      id: 'v3',
      name: 'MinecraftServers.org',
      url: 'https://minecraftservers.org/server/apex',
      reward: '1x Vote Key + 250 coins',
      cooldownHours: 24,
      enabled: true,
      votesToday: 439,
      votesWeek: 2740,
      votesMonth: 10110,
    },
    {
      id: 'v4',
      name: 'TopG',
      url: 'https://topg.org/minecraft-servers/server-apex',
      reward: '1x Vote Crate',
      cooldownHours: 12,
      enabled: false,
      votesToday: 0,
      votesWeek: 120,
      votesMonth: 880,
    },
  ]
}

export async function getNewsPosts(): Promise<NewsPost[]> {
  return [
    {
      id: 'n1',
      slug: 'season-3-launch',
      title: 'Season 3 Launches Friday, August 21',
      excerpt: 'New kits, Team rebrand carryover, bigger weekly prizes.',
      body: `# Season 3\n\nCompetitive KitPvP resets Friday, August 21.\n\n- Full ladder wipe\n- Teams replace Clans\n- Weekly sprints stay at $150\n\nJoin at **play.theapex.gg**.`,
      status: 'published',
      publishedAt: 'Aug 8, 2026',
      updatedAt: 'Aug 9, 2026',
      author: 'atomisfat',
      featured: true,
    },
    {
      id: 'n2',
      slug: 'clans-renamed-to-teams',
      title: 'Clans Renamed to Teams',
      excerpt: 'Same system, clearer identity for Season 3.',
      body: `Clans are now Teams. Tags, rosters, and stats transfer automatically.`,
      status: 'published',
      publishedAt: 'Aug 5, 2026',
      updatedAt: 'Aug 5, 2026',
      author: 'ApexAdmin',
      featured: true,
    },
    {
      id: 'n3',
      slug: 'kill-payouts-removed',
      title: 'Individual Kill Payouts Removed',
      excerpt: 'Economy rebalance ahead of Season 3.',
      body: `Individual kill payouts are removed. Rewards shift to sprints, events, and store promotions.`,
      status: 'published',
      publishedAt: 'Aug 4, 2026',
      updatedAt: 'Aug 4, 2026',
      author: 'ApexAdmin',
      featured: true,
    },
    {
      id: 'n4',
      slug: 'weekly-sprints',
      title: 'Weekly Sprints: $150 On The Line Every Week',
      excerpt: 'Top fragger each week takes cash.',
      body: `Every week, $150 goes to the player with the most sprint kills.`,
      status: 'published',
      publishedAt: 'Aug 3, 2026',
      updatedAt: 'Aug 3, 2026',
      author: 'ClipMaster',
      featured: true,
    },
    {
      id: 'n5',
      slug: 'kit-rework-draft',
      title: 'Kit Rework Notes (Draft)',
      excerpt: 'Internal draft — not live on theapex.gg yet.',
      body: `Draft notes for Archer / Tank / Chemist tuning.`,
      status: 'draft',
      updatedAt: 'Aug 10, 2026',
      author: 'ApexAdmin',
      featured: false,
    },
  ]
}

export async function getWebsiteContent(): Promise<{
  hero: { headline: string; subheadline: string; cta: string; joinIp: string }
  sections: WebsiteSection[]
  navLinks: { label: string; href: string; enabled: boolean }[]
}> {
  return {
    hero: {
      headline: 'THE APEX',
      subheadline: 'Competitive KitPvP. Join at play.theapex.gg.',
      cta: 'Play Now',
      joinIp: 'play.theapex.gg',
    },
    sections: [
      {
        id: 'w1',
        key: 'seo_title',
        label: 'SEO Title',
        content: 'THE APEX — Competitive KitPvP',
        type: 'text',
      },
      {
        id: 'w2',
        key: 'seo_description',
        label: 'SEO Description',
        content: 'Competitive KitPvP on the APEX Network. Join at play.theapex.gg.',
        type: 'text',
      },
      {
        id: 'w3',
        key: 'discord_invite',
        label: 'Discord Invite',
        content: 'https://discord.gg/theapex',
        type: 'link',
      },
      {
        id: 'w4',
        key: 'store_url',
        label: 'Store URL',
        content: 'https://store.theapex.gg',
        type: 'link',
      },
      {
        id: 'w5',
        key: 'footer_blurb',
        label: 'Footer Blurb',
        content: 'APEX Network — Competitive KitPvP since Season 1.',
        type: 'markdown',
      },
    ],
    navLinks: [
      { label: 'News', href: '/news', enabled: true },
      { label: 'Store', href: 'https://store.theapex.gg', enabled: true },
      { label: 'Vote', href: '/vote', enabled: true },
      { label: 'Discord', href: 'https://discord.gg/theapex', enabled: true },
      { label: 'Rules', href: '/rules', enabled: true },
      { label: 'Leaderboards', href: '/leaderboards', enabled: false },
    ],
  }
}

export async function getPunishments(): Promise<Punishment[]> {
  return [
    {
      id: 'p1',
      player: 'Haxor420',
      type: 'ban',
      reason: 'Unfair advantage / KillAura',
      staff: 'ModMaven',
      createdAt: 'Aug 10, 2026 · 2:14 PM',
      active: true,
    },
    {
      id: 'p2',
      player: 'ToxicTom',
      type: 'mute',
      reason: 'Harassment in public chat',
      staff: 'HelpfulHazel',
      createdAt: 'Aug 10, 2026 · 11:02 AM',
      expiresAt: 'Aug 11, 2026 · 11:02 AM',
      active: true,
    },
    {
      id: 'p3',
      player: 'SpawnCamp3r',
      type: 'warn',
      reason: 'Excessive spawn camping (1st notice)',
      staff: 'HelpfulHazel',
      createdAt: 'Aug 9, 2026 · 9:40 PM',
      active: true,
    },
    {
      id: 'p4',
      player: 'AltFarmer12',
      type: 'tempban',
      reason: 'Alt abuse / economy',
      staff: 'ApexAdmin',
      createdAt: 'Aug 8, 2026 · 4:20 PM',
      expiresAt: 'Aug 15, 2026 · 4:20 PM',
      active: true,
    },
    {
      id: 'p5',
      player: 'OldCheater',
      type: 'ban',
      reason: 'Appeal accepted — unbanned',
      staff: 'atomisfat',
      createdAt: 'Jul 2, 2026',
      active: false,
    },
  ]
}

export async function getTeams(): Promise<Team[]> {
  return [
    {
      id: 't1',
      name: 'Vanguard',
      tag: 'VAN',
      leader: 'NightbladeX',
      members: 12,
      kills: 240_112,
      wins: 4201,
      createdAt: 'Jan 2025',
      status: 'active',
    },
    {
      id: 't2',
      name: 'Frostbite',
      tag: 'FRST',
      leader: 'FrostPvP',
      members: 9,
      kills: 188_440,
      wins: 3102,
      createdAt: 'Mar 2025',
      status: 'active',
    },
    {
      id: 't3',
      name: 'Nova',
      tag: 'NOVA',
      leader: 'KitQueen',
      members: 14,
      kills: 201_880,
      wins: 2890,
      createdAt: 'Feb 2025',
      status: 'active',
    },
    {
      id: 't4',
      name: 'SoupSquad',
      tag: 'SOUP',
      leader: 'SoupGod99',
      members: 5,
      kills: 44_201,
      wins: 512,
      createdAt: 'Jun 2025',
      status: 'frozen',
    },
  ]
}

export async function getSeasons(): Promise<Season[]> {
  return [
    {
      id: 'sz3',
      name: 'Season 3',
      status: 'upcoming',
      startsAt: 'Aug 21, 2026',
      endsAt: 'Nov 21, 2026',
      prizePool: '$2,500+',
      participants: 0,
    },
    {
      id: 'sz2',
      name: 'Season 2',
      status: 'active',
      startsAt: 'May 12, 2026',
      endsAt: 'Aug 20, 2026',
      prizePool: '$1,800',
      participants: 18420,
    },
    {
      id: 'sz1',
      name: 'Season 1',
      status: 'ended',
      startsAt: 'Jan 10, 2026',
      endsAt: 'May 11, 2026',
      prizePool: '$1,200',
      participants: 22104,
    },
  ]
}

export async function getSprints(): Promise<Sprint[]> {
  return [
    {
      id: 'sp12',
      name: 'Weekly Sprint #12',
      week: 12,
      prize: '$150',
      status: 'live',
      startsAt: 'Aug 10, 2026',
      endsAt: 'Aug 17, 2026',
      leader: 'NightbladeX',
      leaderKills: 847,
    },
    {
      id: 'sp11',
      name: 'Weekly Sprint #11',
      week: 11,
      prize: '$150',
      status: 'ended',
      startsAt: 'Aug 3, 2026',
      endsAt: 'Aug 10, 2026',
      leader: 'ApexLegend_',
      leaderKills: 912,
    },
    {
      id: 'sp13',
      name: 'Weekly Sprint #13',
      week: 13,
      prize: '$150',
      status: 'upcoming',
      startsAt: 'Aug 17, 2026',
      endsAt: 'Aug 24, 2026',
      leader: '—',
      leaderKills: 0,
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
    {
      id: 'o9004',
      player: 'CrystalEdge',
      product: 'Kill Effect Pack',
      amount: '$4.99',
      status: 'completed',
      date: 'Aug 9, 2026 · 11:20 PM',
    },
    {
      id: 'o9005',
      player: 'AltFarmer12',
      product: 'VIP Rank (30d)',
      amount: '$7.99',
      status: 'refunded',
      date: 'Aug 8, 2026 · 2:10 PM',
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
    { id: 'r2', time: '6m ago', text: 'ModMaven banned Haxor420 for KillAura', tone: 'mod' as const },
    { id: 'r3', time: '12m ago', text: 'KitQueen purchased Apex+ Rank', tone: 'store' as const },
    { id: 'r4', time: '18m ago', text: '312 new players joined today (milestone)', tone: 'growth' as const },
    { id: 'r5', time: '24m ago', text: 'Announcement published: Weekly Sprint — $150', tone: 'announce' as const },
    { id: 'r6', time: '41m ago', text: 'Practice-1 entered maintenance', tone: 'server' as const },
    { id: 'r7', time: '1h ago', text: 'Vanguard took #1 on team leaderboard', tone: 'stat' as const },
    { id: 'r8', time: '2h ago', text: 'newplayer_88 registered from US', tone: 'growth' as const },
  ]
}
