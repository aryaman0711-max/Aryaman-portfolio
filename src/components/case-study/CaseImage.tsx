import { ImageIcon } from 'lucide-react'
import { Reveal } from '../Reveal'

interface CaseImageProps {
  src?: string
  alt?: string
  caption: string
  /** Label shown inside the frame when no `src` is supplied yet — an easy slot to drop a real screenshot into later. */
  placeholderLabel?: string
  aspect?: string
}

export function CaseImage({ src, alt, caption, placeholderLabel, aspect = 'aspect-[16/10]' }: CaseImageProps) {
  return (
    <Reveal>
      <figure className="border border-hairline bg-paper-elevated">
        {src ? (
          <img src={src} alt={alt ?? caption} loading="lazy" className="block w-full" />
        ) : (
          <div className={`bg-grid-fine flex ${aspect} flex-col items-center justify-center gap-3 border-2 border-dashed border-hairline text-mute`}>
            <ImageIcon size={22} strokeWidth={1.5} />
            <span className="font-mono-label text-[11px]">
              {placeholderLabel ?? 'Add screenshot'}
            </span>
          </div>
        )}
        <figcaption className="font-mono-label border-t border-hairline px-5 py-4 text-[12.5px] normal-case leading-relaxed tracking-normal text-body">
          {caption}
        </figcaption>
      </figure>
    </Reveal>
  )
}
