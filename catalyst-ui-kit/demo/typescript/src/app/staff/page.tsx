import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Button } from '@/components/button'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { Text } from '@/components/text'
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading>Staff</Heading>
          <Text className="mt-2">Roster, duty status, roles, and permission bundles for HQ operators.</Text>
        </div>
        <div className="flex gap-3">
          <Button outline>Permission matrix</Button>
          <Button>Invite staff</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <CardStat label="Total staff" value={String(staff.length)} />
        <CardStat label="Online / on duty" value={String(onDuty.length)} />
        <CardStat label="Owners & admins" value={String(staff.filter((s) => s.role === 'Owner' || s.role === 'Admin').length)} />
      </div>

      <Subheading className="mt-10">Roster</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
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
                    <div className="text-xs text-zinc-500">{member.email}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge color={roleColor[member.role]}>{member.role}</Badge>
              </TableCell>
              <TableCell className="text-zinc-500">@{member.discord}</TableCell>
              <TableCell className="text-zinc-500">{member.joined}</TableCell>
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
    </>
  )
}

function CardStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-zinc-950/2.5 px-4 py-3 dark:bg-white/2.5">
      <div className="text-sm/6 text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  )
}
