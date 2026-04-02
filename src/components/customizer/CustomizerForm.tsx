import type { Dispatch, SetStateAction } from 'react'
import type { CustomizerState } from '@/types/customizer'
import { Input, Label, Textarea } from '@/components/ui/Input'

const templates = [
  { id: 'editorial', label: 'Editorial' },
  { id: 'minimal', label: 'Minimal grid' },
  { id: 'bold', label: 'Bold stripe' },
]

const colorThemes = [
  { id: 'parchment', label: 'Parchment' },
  { id: 'noir', label: 'Noir' },
  { id: 'midnight', label: 'Midnight' },
  { id: 'champagne', label: 'Champagne' },
]

const typos = [
  { id: 'display', label: 'Display serif' },
  { id: 'sans', label: 'Clean sans' },
  { id: 'mono', label: 'Mono' },
]

const layouts = [
  { id: 'balanced', label: 'Balanced' },
  { id: 'left', label: 'Left rail' },
  { id: 'center', label: 'Center stack' },
]

const finishes = [
  'soft-touch',
  'matte',
  'glossy',
  'gold-foil',
  'embossed',
  'spot-uv',
]

const papers = [
  '16pt-eggshell',
  '32pt-eggshell',
  '32pt-duplex',
  'cotton-blend',
  'clear-pvc',
]

const qtyOptions = [50, 100, 250, 500, 1000]

export function CustomizerForm({
  state,
  setState,
  onLogoChange,
}: {
  state: CustomizerState
  setState: Dispatch<SetStateAction<CustomizerState>>
  onLogoChange: (file: File | null) => void
}) {
  const patch = (partial: Partial<CustomizerState>) =>
    setState((s) => ({ ...s, ...partial }))

  return (
    <div className="space-y-12">
      <section>
        <h3 className="font-display text-xl font-semibold text-ink">Template & sides</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {templates.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => patch({ templateId: t.id })}
              className={`rounded-full px-4 py-2 font-sans text-sm font-medium ${
                state.templateId === t.id
                  ? 'bg-ink text-bg'
                  : 'bg-surface ring-1 ring-border text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          {(['front', 'back'] as const).map((side) => (
            <button
              key={side}
              type="button"
              onClick={() => patch({ activeSide: side })}
              className={`rounded-full px-4 py-2 font-sans text-sm capitalize ${
                state.activeSide === side ? 'bg-accent text-ink' : 'bg-bg ring-1 ring-border'
              }`}
            >
              {side}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName">Full name</Label>
          <Input
            id="fullName"
            value={state.fullName}
            onChange={(e) => patch({ fullName: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            value={state.company}
            onChange={(e) => patch({ company: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="jobTitle">Job title</Label>
          <Input
            id="jobTitle"
            value={state.jobTitle}
            onChange={(e) => patch({ jobTitle: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={state.phone}
            onChange={(e) => patch({ phone: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={state.email}
            onChange={(e) => patch({ email: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            value={state.website}
            onChange={(e) => patch({ website: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="address">Address</Label>
          <Textarea
            id="address"
            value={state.address}
            onChange={(e) => patch({ address: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="linkedin">LinkedIn</Label>
          <Input
            id="linkedin"
            value={state.linkedin}
            onChange={(e) => patch({ linkedin: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="instagram">Instagram</Label>
          <Input
            id="instagram"
            value={state.instagram}
            onChange={(e) => patch({ instagram: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="logo">Logo upload</Label>
          <Input
            id="logo"
            type="file"
            accept="image/*"
            className="cursor-pointer file:mr-4 file:rounded-lg file:border-0 file:bg-bg file:px-4 file:py-2 file:font-sans file:text-sm"
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null
              onLogoChange(f)
            }}
          />
        </div>
      </section>

      <section>
        <h3 className="font-display text-xl font-semibold text-ink">Look & layout</h3>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <Label>Color theme</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {colorThemes.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => patch({ colorTheme: c.id })}
                  className={`rounded-full px-3 py-1.5 font-sans text-xs ${
                    state.colorTheme === c.id ? 'bg-ink text-bg' : 'bg-surface ring-1 ring-border'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label>Typography</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {typos.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => patch({ typography: c.id })}
                  className={`rounded-full px-3 py-1.5 font-sans text-xs ${
                    state.typography === c.id ? 'bg-ink text-bg' : 'bg-surface ring-1 ring-border'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label>Layout</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {layouts.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => patch({ layout: c.id })}
                  className={`rounded-full px-3 py-1.5 font-sans text-xs ${
                    state.layout === c.id ? 'bg-ink text-bg' : 'bg-surface ring-1 ring-border'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label>Orientation</Label>
            <div className="mt-2 flex gap-2">
              {(['horizontal', 'vertical'] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => patch({ orientation: o })}
                  className={`rounded-full px-4 py-2 font-sans text-sm capitalize ${
                    state.orientation === o ? 'bg-ink text-bg' : 'bg-surface ring-1 ring-border'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-display text-xl font-semibold text-ink">Print specs</h3>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <Label>Finish</Label>
            <select
              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm"
              value={state.finish}
              onChange={(e) => patch({ finish: e.target.value })}
            >
              {finishes.map((f) => (
                <option key={f} value={f}>
                  {f.replace(/-/g, ' ')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label>Paper / material</Label>
            <select
              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 font-sans text-sm"
              value={state.paper}
              onChange={(e) => patch({ paper: e.target.value })}
            >
              {papers.map((f) => (
                <option key={f} value={f}>
                  {f.replace(/-/g, ' ')}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <Label>Quantity</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {qtyOptions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => patch({ quantity: q })}
                  className={`rounded-full px-4 py-2 font-sans text-sm ${
                    state.quantity === q ? 'bg-ink text-bg' : 'bg-bg ring-1 ring-border'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
