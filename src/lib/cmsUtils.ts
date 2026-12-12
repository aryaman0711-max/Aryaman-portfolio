export type PathKey = string | number
export type Path = PathKey[]

/** Deep clone via structuredClone with a JSON fallback for older environments. */
export function deepClone<T>(value: T): T {
  if (typeof structuredClone === 'function') return structuredClone(value)
  return JSON.parse(JSON.stringify(value))
}

/** Immutably set a value at `path` inside `root`, cloning only the nodes along the way. */
export function setAtPath<T>(root: T, path: Path, value: unknown): T {
  if (path.length === 0) return value as T
  const [key, ...rest] = path
  const isArray = Array.isArray(root)
  const clone: any = isArray ? [...(root as unknown as any[])] : { ...(root as any) }
  clone[key as any] = setAtPath(clone[key as any], rest, value)
  return clone
}

/** Read a value at `path` inside `root`. */
export function getAtPath(root: unknown, path: Path): unknown {
  let current: any = root
  for (const key of path) {
    if (current == null) return undefined
    current = current[key as any]
  }
  return current
}

/** Blank out a cloned template's leaf values so "Add" doesn't just duplicate copy verbatim. */
function blankTemplate(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(blankTemplate)
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) out[k] = blankTemplate(v)
    return out
  }
  if (typeof value === 'string') return ''
  if (typeof value === 'number') return 0
  if (typeof value === 'boolean') return false
  return value
}

/** Append a new item to the array at `path`, shaped like its last item (blanked) or empty string. */
export function addArrayItem<T>(root: T, path: Path): T {
  const arr = getAtPath(root, path)
  if (!Array.isArray(arr)) return root
  const template = arr.length > 0 ? blankTemplate(arr[arr.length - 1]) : ''
  return setAtPath(root, path, [...arr, template])
}

/** Remove the item at `index` from the array at `path`. */
export function removeArrayItem<T>(root: T, path: Path, index: number): T {
  const arr = getAtPath(root, path)
  if (!Array.isArray(arr)) return root
  const next = arr.filter((_: unknown, i: number) => i !== index)
  return setAtPath(root, path, next)
}

const IMAGE_EXT = /\.(png|jpe?g|svg|webp|gif|avif)$/i

/** Heuristic: does this key/value pair represent an image path, worth a preview + upload control? */
export function looksLikeImage(key: PathKey, value: string): boolean {
  const keyStr = String(key).toLowerCase()
  if (keyStr === 'src' || keyStr.includes('image')) return true
  return IMAGE_EXT.test(value)
}

/** Heuristic: should this string field render as a multi-line textarea? */
export function looksLikeLongText(value: string): boolean {
  return value.length > 70 || value.includes('\n')
}

/** Turn a camelCase / snake_case key into a human label. */
export function humanizeKey(key: PathKey): string {
  const str = String(key)
  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/^./, (c) => c.toUpperCase())
}

export async function uploadImage(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
  const res = await fetch('/__cms/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: file.name, dataUrl }),
  })
  const json = await res.json()
  if (!res.ok || !json.ok) throw new Error(json.error ?? 'Upload failed')
  return json.path as string
}

export async function saveContent(content: unknown): Promise<void> {
  const res = await fetch('/__cms/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(content),
  })
  const json = await res.json()
  if (!res.ok || !json.ok) throw new Error(json.error ?? 'Save failed')
}
