import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
import { getServers } from '@/data'
import { getMinecraftStatus } from '@/lib/minecraft'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Servers' }
export const revalidate = 30

export default async function ServersPage() {
  let [servers, live] = await Promise.all([getServers(), getMinecraftStatus()])

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Servers</Heading>
          <Text className="mt-2">
            Live proxy status for {live.host}
            {live.ip ? ` (${live.ip})` : ''} · backend nodes below are still sample until query agents are installed.
          </Text>
        </div>
        <div className="flex gap-3">
          <Button outline href="/api/minecraft" target="_blank">
            Raw JSON
          </Button>
          <Button>Maintenance mode</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <CardStat label="Proxy status" value={live.online ? 'Online' : 'Offline'} />
        <CardStat label="Players online" value={`${live.playersOnline}/${live.playersMax}`} />
        <CardStat label="Version" value={live.version} />
        <CardStat label="Software" value={live.software ?? '—'} />
      </div>

      {live.motd && (
        <div className="mt-6 rounded-xl bg-zinc-950/2.5 px-4 py-3 text-sm dark:bg-white/2.5">
          <span className="text-zinc-500">MOTD · </span>
          {live.motd}
        </div>
      )}

      {live.error && (
        <div className="mt-4 rounded-xl bg-pink-500/10 px-4 py-3 text-sm text-pink-700 dark:text-pink-300">
          Status error: {live.error}
        </div>
      )}

      <Subheading className="mt-10">Live proxy</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Server</TableHeader>
            <TableHeader>Type</TableHeader>
            <TableHeader>Players</TableHeader>
            <TableHeader>Address</TableHeader>
            <TableHeader>Version</TableHeader>
            <TableHeader>Source</TableHeader>
            <TableHeader>Status</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">{live.host}</TableCell>
            <TableCell>
              <Badge color="zinc">proxy</Badge>
            </TableCell>
            <TableCell>
              {live.playersOnline}/{live.playersMax}
            </TableCell>
            <TableCell className="font-mono text-xs text-zinc-500">
              {live.ip ?? '—'}:{live.port}
            </TableCell>
            <TableCell className="text-zinc-500">{live.version}</TableCell>
            <TableCell>
              <Badge color="sky">{live.source}</Badge>
            </TableCell>
            <TableCell>
              <Badge color={live.online ? 'lime' : 'pink'}>{live.online ? 'online' : 'offline'}</Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      {live.playerSample.length > 0 && (
        <>
          <Subheading className="mt-10">Online sample</Subheading>
          <ul className="mt-4 flex flex-wrap gap-2">
            {live.playerSample.map((player) => (
              <Badge key={player.name} color="lime">
                {player.name}
              </Badge>
            ))}
          </ul>
        </>
      )}

      <Subheading className="mt-12">Backend nodes (sample)</Subheading>
      <Text className="mt-2">These will light up when per-node agents or RCON/query are connected.</Text>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Server</TableHeader>
            <TableHeader>Type</TableHeader>
            <TableHeader>Players</TableHeader>
            <TableHeader>TPS</TableHeader>
            <TableHeader>MSPT</TableHeader>
            <TableHeader>Uptime</TableHeader>
            <TableHeader>Status</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {servers
            .filter((s) => s.type !== 'proxy')
            .map((server) => (
              <TableRow key={server.id}>
                <TableCell className="font-medium">{server.name}</TableCell>
                <TableCell>
                  <Badge color="zinc">{server.type}</Badge>
                </TableCell>
                <TableCell>
                  {server.players}/{server.maxPlayers}
                </TableCell>
                <TableCell>{server.tps || '—'}</TableCell>
                <TableCell>{server.mspt || '—'}</TableCell>
                <TableCell className="text-zinc-500">{server.uptime}</TableCell>
                <TableCell>
                  <Badge color="zinc">sample</Badge>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </>
  )
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-zinc-950/2.5 px-4 py-3 dark:bg-white/2.5">
      <div className="text-sm/6 text-zinc-500">{label}</div>
      <div className="mt-1 truncate text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  )
}
