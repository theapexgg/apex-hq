import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { PageHeader, SectionHeader, StatCard, Surface } from '@/components/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getServers } from '@/data'
import { getMinecraftStatus } from '@/lib/minecraft'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Servers' }
export const revalidate = 30

export default async function ServersPage() {
  let [servers, live] = await Promise.all([getServers(), getMinecraftStatus()])

  return (
    <>
      <PageHeader
        eyebrow="Infrastructure"
        title="Servers"
        description={`Live proxy status for ${live.host}${live.ip ? ` (${live.ip})` : ''} · backend nodes below are still sample until query agents are installed.`}
        actions={
          <>
            <Button outline href="/api/minecraft" target="_blank">
              Raw JSON
            </Button>
            <Button>Maintenance mode</Button>
          </>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Proxy status" value={live.online ? 'Online' : 'Offline'} accent />
        <StatCard label="Players online" value={`${live.playersOnline}/${live.playersMax}`} />
        <StatCard label="Version" value={live.version} />
        <StatCard label="Software" value={live.software ?? '—'} />
      </div>

      {live.motd && (
        <div className="apex-surface mt-6 rounded-xl px-4 py-3 text-sm">
          <span className="font-head text-xs uppercase tracking-[0.14em] text-[var(--apex-gold)]">MOTD</span>
          <span className="ml-3 text-[var(--apex-text-muted)]">{live.motd}</span>
        </div>
      )}

      {live.error && (
        <div className="mt-4 rounded-xl border border-pink-500/30 bg-pink-500/10 px-4 py-3 text-sm text-pink-300">
          Status error: {live.error}
        </div>
      )}

      <section className="apex-section mt-10">
        <SectionHeader title="Live proxy" />
        <Surface padded={false} className="overflow-hidden">
          <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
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
                <TableCell className="font-mono text-xs text-[var(--apex-text-muted)]">
                  {live.ip ?? '—'}:{live.port}
                </TableCell>
                <TableCell className="text-[var(--apex-text-muted)]">{live.version}</TableCell>
                <TableCell>
                  <Badge color="sky">{live.source}</Badge>
                </TableCell>
                <TableCell>
                  <Badge color={live.online ? 'lime' : 'pink'}>{live.online ? 'online' : 'offline'}</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Surface>
      </section>

      {live.playerSample.length > 0 && (
        <section className="apex-section mt-10">
          <SectionHeader title="Online sample" />
          <div className="flex flex-wrap gap-2">
            {live.playerSample.map((player) => (
              <Badge key={player.name} color="lime">
                {player.name}
              </Badge>
            ))}
          </div>
        </section>
      )}

      <section className="apex-section mt-12">
        <SectionHeader
          title="Backend nodes (sample)"
          description="These will light up when per-node agents or RCON/query are connected."
        />
        <Surface padded={false} className="overflow-hidden">
          <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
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
                    <TableCell className="text-[var(--apex-text-muted)]">{server.uptime}</TableCell>
                    <TableCell>
                      <Badge color="zinc">sample</Badge>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </Surface>
      </section>
    </>
  )
}
