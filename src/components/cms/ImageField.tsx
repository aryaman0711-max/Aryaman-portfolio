import { ImageOff, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { uploadImage } from '../../lib/cmsUtils'

interface ImageFieldProps {
  label: string
  value: string
  onChange: (next: string) => void
}

/** A path/URL text field paired with a live thumbnail and a file-upload shortcut. */
export function ImageField({ label, value, onChange }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [broken, setBroken] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = async (file: File) => {
    setUploading(true)
    setError(null)
    try {
      const path = await uploadImage(file)
      onChange(path)
      setBroken(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <label className="font-mono-label mb-1.5 block text-[10.5px] text-mute">{label}</label>
      <div className="flex items-start gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-hairline bg-paper-elevated">
          {value && !broken ? (
            <img
              src={value}
              alt=""
              className="h-full w-full object-cover"
              onError={() => setBroken(true)}
              onLoad={() => setBroken(false)}
            />
          ) : (
            <ImageOff size={18} className="text-mute" />
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setBroken(false)
              onChange(e.target.value)
            }}
            placeholder="/path/to/image.png"
            className="w-full border border-hairline bg-paper px-3 py-2 text-[13px] text-ink outline-none focus-visible:border-accent"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="font-mono-label inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 text-[11px] text-body transition-colors hover:border-accent hover:text-ink disabled:opacity-50"
            >
              <Upload size={12} />
              {uploading ? 'Uploading…' : 'Upload image'}
            </button>
            {error && <span className="text-[11px] text-red-400">{error}</span>}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void handleFile(file)
              e.target.value = ''
            }}
          />
        </div>
      </div>
    </div>
  )
}
