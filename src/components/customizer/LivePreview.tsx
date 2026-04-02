import type { CustomizerState } from '@/types/customizer'

const themes: Record<
  string,
  { bg: string; fg: string; muted: string; accent: string }
> = {
  parchment: {
    bg: 'linear-gradient(145deg,#f7f0e4,#efe6d8)',
    fg: '#14120f',
    muted: '#5c5853',
    accent: '#b8956a',
  },
  noir: {
    bg: 'linear-gradient(145deg,#1a1917,#0d0c0a)',
    fg: '#f7f4ef',
    muted: 'rgba(247,244,239,0.65)',
    accent: '#c9a962',
  },
  midnight: {
    bg: 'linear-gradient(145deg,#1e2a3a,#121820)',
    fg: '#f0f4fa',
    muted: 'rgba(240,244,250,0.65)',
    accent: '#8ab4d8',
  },
  champagne: {
    bg: 'linear-gradient(145deg,#f3eadc,#ebe0cf)',
    fg: '#1c1a16',
    muted: '#5c5853',
    accent: '#8a6d3f',
  },
}

function typoClass(typography: string): string {
  if (typography === 'display') return 'font-display'
  if (typography === 'mono') return 'font-mono'
  return 'font-sans'
}

export function LivePreview({ state }: { state: CustomizerState }) {
  const t = themes[state.colorTheme] ?? themes.parchment
  const isH = state.orientation === 'horizontal'
  const aspect = isH ? 'aspect-[3.5/2]' : 'aspect-[2/3.5]'
  const nameCls = typoClass(state.typography)

  const front = state.activeSide === 'front'

  return (
    <div
      className={`relative w-full max-w-md overflow-hidden rounded-2xl shadow-soft ring-1 ring-black/5 ${aspect}`}
      style={{ background: t.bg }}
    >
      {state.logoDataUrl ? (
        <img
          src={state.logoDataUrl}
          alt=""
          className="absolute right-4 top-4 h-10 w-auto max-w-[28%] object-contain opacity-95"
        />
      ) : null}

      {front ? (
        <div className="flex h-full flex-col justify-between p-6 sm:p-8">
          <div>
            <p
              className={`${nameCls} text-[clamp(1rem,3.5vw,1.35rem)] font-semibold leading-tight`}
              style={{ color: t.fg }}
            >
              {state.fullName || 'Your name'}
            </p>
            <p
              className="mt-1 font-sans text-[clamp(0.65rem,2vw,0.8rem)] font-medium"
              style={{ color: t.accent }}
            >
              {state.jobTitle || 'Title'}
            </p>
            <p
              className="mt-2 font-sans text-[clamp(0.6rem,1.8vw,0.75rem)]"
              style={{ color: t.muted }}
            >
              {state.company || 'Company'}
            </p>
          </div>
          <div className="space-y-1 font-sans text-[clamp(0.55rem,1.6vw,0.7rem)]" style={{ color: t.muted }}>
            <p>{state.phone}</p>
            <p>{state.email}</p>
            <p>{state.website}</p>
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="font-sans text-[clamp(0.6rem,1.8vw,0.75rem)]" style={{ color: t.muted }}>
              {state.address}
            </p>
          </div>
          <div className="space-y-1 font-sans text-[clamp(0.55rem,1.6vw,0.7rem)]" style={{ color: t.muted }}>
            <p>{state.linkedin}</p>
            <p>{state.instagram}</p>
          </div>
          <p className="font-sans text-[clamp(0.55rem,1.5vw,0.65rem)]" style={{ color: t.muted }}>
            {state.layout} · {state.finish} · {state.paper}
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent opacity-40" />
    </div>
  )
}
