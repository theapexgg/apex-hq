import { getDiscordStatus } from '@/lib/discord'
import { getMinecraftStatus } from '@/lib/minecraft'
import { getStoreStatus } from '@/lib/tebex'

export async function getLiveNetworkSnapshot() {
  const [minecraft, discord, store] = await Promise.all([
    getMinecraftStatus(),
    getDiscordStatus(),
    getStoreStatus(),
  ])

  return {
    minecraft,
    discord,
    store,
    retrievedAt: new Date().toISOString(),
  }
}
