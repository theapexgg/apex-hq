import { Button } from '@/components/button'
import { Checkbox, CheckboxField } from '@/components/checkbox'
import { Description, Field, FieldGroup, Fieldset, Label, Legend } from '@/components/fieldset'
import { Input } from '@/components/input'
import { PageHeader, SectionHeader, Surface } from '@/components/page-header'
import { Select } from '@/components/select'
import { Text } from '@/components/text'
import { Textarea } from '@/components/textarea'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Settings' }

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Settings"
        description="Network identity, HQ preferences, and integration toggles."
      />

      <form className="mt-8 grid gap-6 lg:grid-cols-2">
        <Surface>
          <SectionHeader title="Network" />
          <Fieldset className="mt-6">
            <Legend>Identity</Legend>
            <Text>Shown across HQ and linked surfaces.</Text>
            <FieldGroup>
              <Field>
                <Label>Network name</Label>
                <Input name="network" defaultValue="THE APEX" />
              </Field>
              <Field>
                <Label>Join IP</Label>
                <Input name="joinIp" defaultValue="play.theapex.gg" />
              </Field>
              <Field>
                <Label>Website</Label>
                <Input name="website" defaultValue="https://theapex.gg" />
              </Field>
              <Field>
                <Label>Store</Label>
                <Input name="store" defaultValue="https://store.theapex.gg" />
              </Field>
              <Field>
                <Label>Discord invite</Label>
                <Input name="discord" defaultValue="https://discord.gg/theapex" />
              </Field>
            </FieldGroup>
          </Fieldset>
        </Surface>

        <Surface>
          <SectionHeader title="Headquarters" />
          <Fieldset className="mt-6">
            <Legend>Operator preferences</Legend>
            <FieldGroup>
              <Field>
                <Label>Display name</Label>
                <Input name="displayName" defaultValue="atomisfat" />
              </Field>
              <Field>
                <Label>Timezone</Label>
                <Select name="timezone">
                  <option>America/New_York</option>
                  <option>UTC</option>
                  <option>Europe/London</option>
                  <option>Europe/Berlin</option>
                </Select>
              </Field>
              <Field>
                <Label>Default landing page</Label>
                <Select name="landing">
                  <option value="/">Dashboard</option>
                  <option value="/players">Players</option>
                  <option value="/punishments">Punishments</option>
                  <option value="/tickets">Tickets</option>
                  <option value="/board">Kanban</option>
                </Select>
              </Field>
              <CheckboxField>
                <Checkbox name="dutyPing" defaultChecked />
                <Label>Ping me when tickets go critical</Label>
                <Description>Discord DM + HQ toast.</Description>
              </CheckboxField>
              <CheckboxField>
                <Checkbox name="peakAlerts" defaultChecked />
                <Label>Alert on new player peak</Label>
              </CheckboxField>
              <Field>
                <Label>Status message</Label>
                <Textarea name="status" rows={3} defaultValue="Building Season 3. Don't break prod." />
              </Field>
            </FieldGroup>
          </Fieldset>
        </Surface>

        <div className="lg:col-span-2">
          <Button type="submit">Save settings</Button>
        </div>
      </form>
    </>
  )
}
