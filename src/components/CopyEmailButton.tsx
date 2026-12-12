import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'

interface CopyEmailButtonProps {
  className?: string
  /** Text shown before copying. */
  label?: string
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Clipboard API unavailable (insecure context, permissions) — fall back to a hidden textarea.
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  }
}

/** One-click "copy my email" — the lowest-friction way for a recruiter to reach out. */
export function CopyEmailButton({ className = '', label = 'Copy email' }: CopyEmailButtonProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const handleClick = async () => {
    const ok = await copyText(profile.email)
    setState(ok ? 'copied' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2200)
  }

  return (
    <button type="button" onClick={handleClick} data-cursor="link" className={className}>
      {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span>{state === 'copied' ? 'Copied!' : state === 'failed' ? 'Press Ctrl+C to copy' : label}</span>
      <span aria-live="polite" className="sr-only">
        {state === 'copied' ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  )
}
