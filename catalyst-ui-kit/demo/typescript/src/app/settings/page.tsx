import { Button } from '@/components/button'
import { Checkbox, CheckboxField } from '@/components/checkbox'
import { Divider } from '@/components/divider'
import { Description, Field, FieldGroup, Fieldset, Label, Legend } from '@/components/fieldset'
import { Heading, Subheading } from '@/components/heading'
import { Input } from '@/components/input'
import { Select } from '@/components/select'
import { Text } from '@/components/text'
import { Textarea } from '@/components/textarea'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Settings' }

export default function SettingsPage() {
  return (
    <>
      <Heading>Settings</Heading>
      <Text className="mt-2">Network identity, HQ preferences, and integration toggles.</Text>

      <Divider className="my-10" soft />

      <form className="grid gap-10 lg:grid-cols-2">
        <div>
          <Subheading>Network</Subheading>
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
        </div>

        <div>
          <Subheading>Headquarters</Subheading>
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
                  <option value="/moderation">Moderation</option>
                  <option value="/website">Website editor</option>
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
        </div>

        <div className="lg:col-span-2">
          <Button type="submit">Save settings</Button>
        </div>
      </form>
    </>
  )
}
