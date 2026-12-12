import { Plus, Trash2 } from 'lucide-react'
import { createContext, useContext } from 'react'
import {
  addArrayItem,
  humanizeKey,
  looksLikeImage,
  looksLikeLongText,
  removeArrayItem,
  setAtPath,
  type Path,
} from '../../lib/cmsUtils'
import { ImageField } from './ImageField'

interface EditorActions {
  onChange: (path: Path, value: unknown) => void
  onAddItem: (path: Path) => void
  onRemoveItem: (path: Path, index: number) => void
}

const EditorContext = createContext<EditorActions | null>(null)

export function EditorProvider({
  setContent,
  children,
}: {
  setContent: (updater: (prev: any) => any) => void
  children: React.ReactNode
}) {
  const actions: EditorActions = {
    onChange: (path, value) => setContent((prev) => setAtPath(prev, path, value)),
    onAddItem: (path) => setContent((prev) => addArrayItem(prev, path)),
    onRemoveItem: (path, index) => setContent((prev) => removeArrayItem(prev, path, index)),
  }
  return <EditorContext.Provider value={actions}>{children}</EditorContext.Provider>
}

function useEditorActions(): EditorActions {
  const ctx = useContext(EditorContext)
  if (!ctx) throw new Error('JsonEditor must be used within an EditorProvider')
  return ctx
}

/** Best-effort label for an array item: its own name/title/label field, else "Item N". */
function itemLabel(item: unknown, index: number): string {
  if (item !== null && typeof item === 'object') {
    const rec = item as Record<string, unknown>
    const candidate = rec.title ?? rec.name ?? rec.label ?? rec.category ?? rec.role
    if (typeof candidate === 'string' && candidate.trim()) return candidate
  }
  return `Item ${index + 1}`
}

interface JsonEditorProps {
  value: unknown
  path: Path
  label?: string
}

export function JsonEditor({ value, path, label }: JsonEditorProps) {
  const { onChange, onAddItem, onRemoveItem } = useEditorActions()

  if (Array.isArray(value)) {
    const allPrimitive = value.every((v) => typeof v === 'string' || typeof v === 'number')

    if (allPrimitive) {
      return (
        <div>
          {label && <p className="font-mono-label mb-2 text-[11px] text-mute">{label}</p>}
          <div className="flex flex-col gap-2">
            {value.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={String(item)}
                  onChange={(e) => onChange([...path, i], e.target.value)}
                  className="w-full border border-hairline bg-paper px-3 py-2 text-[13px] text-ink outline-none focus-visible:border-accent"
                />
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => onRemoveItem(path, i)}
                  className="shrink-0 p-1.5 text-mute transition-colors hover:text-red-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onAddItem(path)}
            className="font-mono-label mt-2 inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 text-[11px] text-body transition-colors hover:border-accent hover:text-ink"
          >
            <Plus size={12} />
            Add
          </button>
        </div>
      )
    }

    return (
      <div>
        {label && (
          <p className="font-mono-label mb-3 text-[11px] text-mute">
            {label} <span className="text-mute/70">({value.length})</span>
          </p>
        )}
        <div className="flex flex-col gap-4">
          {value.map((item, i) => (
            <div key={i} className="border border-hairline p-4">
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-hairline pb-2">
                <span className="font-mono-label text-[11px] text-accent">{itemLabel(item, i)}</span>
                <button
                  type="button"
                  aria-label="Remove item"
                  onClick={() => onRemoveItem(path, i)}
                  className="flex items-center gap-1 text-[11px] text-mute transition-colors hover:text-red-400"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <JsonEditor value={item} path={[...path, i]} />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onAddItem(path)}
          className="font-mono-label mt-3 inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 text-[11px] text-body transition-colors hover:border-accent hover:text-ink"
        >
          <Plus size={12} />
          Add {label ?? 'item'}
        </button>
      </div>
    )
  }

  if (value !== null && typeof value === 'object') {
    return (
      <div className="flex flex-col gap-4">
        {Object.entries(value).map(([key, val]) => (
          <JsonEditor key={key} value={val} path={[...path, key]} label={humanizeKey(key)} />
        ))}
      </div>
    )
  }

  const key = path[path.length - 1] ?? ''

  if (typeof value === 'boolean') {
    return (
      <label className="flex items-center gap-2 text-[13px] text-body">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(path, e.target.checked)}
          className="h-4 w-4 accent-[var(--color-accent)]"
        />
        {label}
      </label>
    )
  }

  if (typeof value === 'number') {
    return (
      <div>
        {label && <label className="font-mono-label mb-1.5 block text-[10.5px] text-mute">{label}</label>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(path, Number(e.target.value))}
          className="w-full max-w-[160px] border border-hairline bg-paper px-3 py-2 text-[13px] text-ink outline-none focus-visible:border-accent"
        />
      </div>
    )
  }

  const str = typeof value === 'string' ? value : ''

  if (looksLikeImage(key, str)) {
    return <ImageField label={label ?? 'Image'} value={str} onChange={(next) => onChange(path, next)} />
  }

  if (looksLikeLongText(str)) {
    return (
      <div>
        {label && <label className="font-mono-label mb-1.5 block text-[10.5px] text-mute">{label}</label>}
        <textarea
          value={str}
          onChange={(e) => onChange(path, e.target.value)}
          rows={Math.min(10, Math.max(3, Math.ceil(str.length / 70)))}
          className="w-full resize-y border border-hairline bg-paper px-3 py-2 text-[13px] leading-relaxed text-ink outline-none focus-visible:border-accent"
        />
      </div>
    )
  }

  return (
    <div>
      {label && <label className="font-mono-label mb-1.5 block text-[10.5px] text-mute">{label}</label>}
      <input
        type="text"
        value={str}
        onChange={(e) => onChange(path, e.target.value)}
        className="w-full border border-hairline bg-paper px-3 py-2 text-[13px] text-ink outline-none focus-visible:border-accent"
      />
    </div>
  )
}
