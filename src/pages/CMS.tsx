import { AlertCircle, ArrowLeft, Check, Loader2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EditorProvider, JsonEditor } from '../components/cms/JsonEditor'
import siteContent from '../data/site-content.json'
import { deepClone, saveContent } from '../lib/cmsUtils'

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

interface Section {
  id: string
  label: string
  hint: string
  /** Top-level key(s) of the content object rendered by this section. */
  keys: string[]
}

const sections: Section[] = [
  { id: 'profile', label: 'Profile & Contact', hint: 'Hero identity, availability, and social links', keys: ['profile', 'social'] },
  { id: 'home', label: 'Home page copy', hint: 'Hero headline, impact numbers, recruiter quick view and every section heading', keys: ['home'] },
  { id: 'projects', label: 'Projects', hint: 'Selected Work — every project card and its system profile', keys: ['projects'] },
  { id: 'capabilities', label: 'Capabilities', hint: '"What I Do" — skill groups', keys: ['capabilities'] },
  { id: 'experience', label: 'Experience', hint: 'Work history timeline', keys: ['experience'] },
  { id: 'process', label: 'Process', hint: 'The 5-step design process', keys: ['process'] },
  { id: 'certificates', label: 'Certificates', hint: 'Certifications list', keys: ['certificates'] },
  { id: 'dataflowx', label: 'DataFlowX Case Study', hint: 'Every section of the /work/dataflowx-data-contracts page', keys: ['caseStudy'] },
  { id: 'localeyes', label: 'LocalEyes Case Study', hint: 'Hero meta and slide deck for /work/localeyes', keys: ['localEyes'] },
]

export function CMS() {
  const initial = useMemo(() => deepClone(siteContent), [])
  const [content, setContentRaw] = useState<any>(initial)
  const [activeId, setActiveId] = useState(sections[0].id)
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [error, setError] = useState<string | null>(null)
  const [dirty, setDirty] = useState(false)

  const setContent = (updater: (prev: any) => any) => {
    setContentRaw((prev: any) => updater(prev))
    setDirty(true)
    setSaveState('idle')
  }

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (!dirty) return
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [dirty])

  const activeSection = sections.find((s) => s.id === activeId) ?? sections[0]

  const handleSave = async () => {
    setSaveState('saving')
    setError(null)
    try {
      await saveContent(content)
      setSaveState('saved')
      setDirty(false)
    } catch (err) {
      setSaveState('error')
      setError(err instanceof Error ? err.message : 'Save failed — is `npm run dev` running?')
    }
  }

  return (
    <div className="min-h-screen bg-paper text-body">
      <header className="sticky top-0 z-40 border-b border-hairline bg-paper/95 px-6 py-5 backdrop-blur-md md:px-12">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="flex items-center gap-2 text-[13px] text-body transition-colors hover:text-ink"
            >
              <ArrowLeft size={15} />
              Back to portfolio
            </Link>
            <span className="hidden h-4 w-px bg-hairline sm:block" />
            <h1 className="font-display text-lg tracking-tight text-ink">Content CMS</h1>
          </div>
          <span className="font-mono-label hidden text-[11px] text-mute sm:block">
            editing site-content.json
          </span>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-10 md:flex-row md:px-12 md:py-14">
        <nav
          aria-label="CMS sections"
          className="flex gap-1 overflow-x-auto pb-2 md:w-56 md:shrink-0 md:flex-col md:overflow-visible md:pb-0"
        >
          {sections.map((s) => {
            const isActive = s.id === activeId
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                className={`shrink-0 border-l-2 px-4 py-2.5 text-left text-[13px] transition-colors md:shrink ${
                  isActive
                    ? 'border-accent bg-accent-soft text-ink'
                    : 'border-transparent text-body hover:border-hairline hover:text-ink'
                }`}
              >
                {s.label}
              </button>
            )
          })}
        </nav>

        <main className="min-w-0 flex-1 pb-24">
          <div className="mb-8">
            <h2 className="font-display text-2xl tracking-tight text-ink">{activeSection.label}</h2>
            <p className="mt-1 text-[14px] text-mute">{activeSection.hint}</p>
          </div>

          <EditorProvider setContent={setContent}>
            <div className="flex flex-col gap-10">
              {activeSection.keys.map((key) => (
                <JsonEditor key={key} value={content[key]} path={[key]} />
              ))}
            </div>
          </EditorProvider>
        </main>
      </div>

      {/* Persistent save bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-hairline bg-paper/95 px-6 py-4 backdrop-blur-md md:px-12">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <div className="font-mono-label flex items-center gap-2 text-[12px]">
            {saveState === 'saving' && (
              <>
                <Loader2 size={14} className="animate-spin text-accent" />
                <span className="text-mute">Saving…</span>
              </>
            )}
            {saveState === 'saved' && (
              <>
                <Check size={14} className="text-accent" />
                <span className="text-mute">Saved — live on every open portfolio tab</span>
              </>
            )}
            {saveState === 'error' && (
              <>
                <AlertCircle size={14} className="text-red-400" />
                <span className="text-red-400">{error}</span>
              </>
            )}
            {saveState === 'idle' && (
              <span className="text-mute">{dirty ? 'Unsaved changes' : 'No changes yet'}</span>
            )}
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={!dirty || saveState === 'saving'}
            className="font-mono-label border border-accent bg-accent px-6 py-2.5 text-[12px] text-paper-invert transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  )
}
