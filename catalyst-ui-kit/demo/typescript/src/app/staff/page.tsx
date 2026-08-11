import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { PageHeader, SectionHeader, StatCard, Surface } from '@/components/page-header'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getStaff } from '@/data'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Staff' }

const roleColor = {
  Owner: 'pink',
  Developer: 'violet',
  Manager: 'amber',
  Admin: 'orange',
  Mod: 'sky',
  Helper: 'lime',
  Builder: 'amber',
  Media: 'violet',
} as const

export default async function StaffPage() {
  let staff = await getStaff()
  let onDuty = staff.filter((s) => s.status === 'duty' || s.status === 'online')

  return (
    <>
      <PageHeader
        eyebrow="Team"
        title="Staff"
        description="Roster, duty status, roles, and permission bundles for HQ operators."
        actions={
          <>
            <Button outline>Permission matrix</Button>
            <Button>Invite staff</Button>
          </>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total staff" value={String(staff.length)} accent />
        <StatCard label="Online / on duty" value={String(onDuty.length)} />
        <StatCard
          label="Owners & admins"
          value={String(staff.filter((s) => s.role === 'Owner' || s.role === 'Admin').length)}
        />
      </div>

      <section className="apex-section mt-10">
        <SectionHeader title="Roster" />
        <Surface padded={false} className="overflow-hidden">
          <Table className="[--gutter:--spacing(5)] lg:[--gutter:--spacing(5)]">
            <TableHead>
              <TableRow>
                <TableHeader>Member</TableHeader>
                <TableHeader>Role</TableHeader>
                <TableHeader>Discord</TableHeader>
                <TableHeader>Joined</TableHeader>
                <TableHeader>Permissions</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Actions</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {staff.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar src={`https://mc-heads.net/avatar/${member.username}/32`} className="size-6" alt="" />
                      <div>
                        <div className="font-medium">{member.username}</div>
                        <div className="text-xs text-[var(--apex-text-faint)]">{member.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge color={roleColor[member.role]}>{member.role}</Badge>
                  </TableCell>
                  <TableCell className="text-[var(--apex-text-muted)]">@{member.discord}</TableCell>
                  <TableCell className="text-[var(--apex-text-muted)]">{member.joined}</TableCell>
                  <TableCell>
                    <div className="flex max-w-xs flex-wrap gap-1">
                      {member.permissions.slice(0, 4).map((perm) => (
                        <Badge key={perm} color="zinc">
                          {perm}
                        </Badge>
                      ))}
                      {member.permissions.length > 4 && <Badge color="zinc">+{member.permissions.length - 4}</Badge>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge color={member.status === 'duty' ? 'lime' : member.status === 'online' ? 'sky' : 'zinc'}>
                      {member.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button plain>Edit</Button>
                      <Button plain>Duty</Button>
                    </div>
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
