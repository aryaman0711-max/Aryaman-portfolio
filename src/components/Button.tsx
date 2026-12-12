import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
  'disabled:pointer-events-none disabled:opacity-40'

const variants: Record<Variant, string> = {
  primary:
    'rounded-full border border-accent bg-accent px-6 py-3 text-[15px] font-medium text-paper-invert ' +
    'hover:opacity-90 active:opacity-80',
  secondary:
    'rounded-full border border-hairline bg-paper-elevated px-6 py-3 text-[15px] font-medium text-ink ' +
    'hover:border-accent active:bg-paper',
  outline:
    'rounded-full border border-hairline bg-transparent px-6 py-3 text-[15px] font-medium text-ink ' +
    'hover:border-accent hover:text-accent active:opacity-70',
  icon:
    'h-9 w-9 shrink-0 rounded-full border border-hairline bg-transparent text-ink ' +
    'hover:border-accent active:opacity-70',
}

/**
 * Shared button primitive covering the site's interactive-control variants.
 * Text CTAs elsewhere (nav links, the contact CTA, social links) are
 * intentionally left as their existing minimal text/underline treatments —
 * that's the established editorial style, not an oversight. This component
 * is for actual button-shaped controls (theme toggle, menu toggle, and any
 * future primary/secondary/outline actions).
 */
export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
