import { useId, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Loader2 } from 'lucide-react'
import { profile } from '../data/content'
import { Button } from './Button'

type Field = 'firstName' | 'lastName' | 'email' | 'message'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMPTY: Values = { firstName: '', lastName: '', email: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ORDER: Field[] = ['firstName', 'lastName', 'email', 'message']

function validate(v: Values): Errors {
  const errors: Errors = {}
  if (!v.firstName.trim()) errors.firstName = 'Please enter your first name.'
  if (!v.lastName.trim()) errors.lastName = 'Please enter your last name.'
  if (!v.email.trim()) errors.email = 'Please enter your work email.'
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = 'That email doesn’t look quite right.'
  if (!v.message.trim()) errors.message = 'Tell me a little about your project.'
  else if (v.message.trim().length < 10) errors.message = 'A few more words, please (10+ characters).'
  return errors
}

const control =
  'w-full rounded-xl border bg-paper-invert/[0.04] px-4 py-3 text-[15px] text-paper-invert ' +
  'placeholder:text-body-invert/70 transition-[border-color,box-shadow,background-color] duration-200 ' +
  'hover:border-body-invert/60 focus:outline-none focus-visible:border-accent-invert ' +
  'focus-visible:bg-paper-invert/[0.06] focus-visible:ring-4 focus-visible:ring-accent-invert/20'

/**
 * Reach-out form. This static site has no backend, so submissions go through
 * FormSubmit (formsubmit.co), which forwards them to profile.email. The very
 * first submission triggers a one-time activation email to that inbox — the
 * link in it must be clicked before messages start being delivered.
 */
export function ContactForm() {
  const uid = useId()
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const refs = useRef<Partial<Record<Field, HTMLInputElement | HTMLTextAreaElement | null>>>({})

  const id = (f: Field) => `${uid}-${f}`

  const update = (f: Field, value: string) => {
    const next = { ...values, [f]: value }
    setValues(next)
    if (status !== 'sending') setStatus('idle')
    // Only re-validate live once the visitor has tried to submit.
    if (submitted) setErrors(validate(next))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setSubmitted(true)
    const found = validate(values)
    setErrors(found)
    const firstInvalid = ORDER.find((f) => found[f])
    if (firstInvalid) {
      refs.current[firstInvalid]?.focus()
      return
    }

    const name = `${values.firstName.trim()} ${values.lastName.trim()}`
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email: values.email.trim(),
          message: values.message.trim(),
          _subject: `Portfolio enquiry from ${name}`,
          _replyto: values.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
      if (!res.ok || String(data.success) === 'false') throw new Error('Send failed')
      setStatus('sent')
      setValues(EMPTY)
      setSubmitted(false)
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const statusText: Record<Status, string> = {
    idle: 'Your message goes straight to my inbox — I usually reply within 24–48 hours.',
    sending: 'Sending your message…',
    sent: 'Thanks! Your message has been sent — I’ll get back to you soon.',
    error: `Something went wrong. Please try again, or email me at ${profile.email}.`,
  }

  const fieldProps = (f: Field) => ({
    id: id(f),
    name: f,
    value: values[f],
    'aria-required': true,
    'aria-invalid': errors[f] ? true : undefined,
    'aria-describedby': errors[f] ? `${id(f)}-error` : undefined,
    className: `${control} ${errors[f] ? 'border-danger-invert' : 'border-body-invert/35'}`,
  })

  const label = (f: Field, text: string) => (
    <label htmlFor={id(f)} className="mb-2 block text-[13px] font-medium text-paper-invert">
      {text}
      <span aria-hidden="true" className="ml-0.5 text-accent-invert">*</span>
    </label>
  )

  const error = (f: Field) =>
    errors[f] ? (
      <p id={`${id(f)}-error`} className="mt-2 text-[13px] text-danger-invert">
        {errors[f]}
      </p>
    ) : null

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Reach out"
      className="rounded-3xl border border-hairline-invert bg-paper-invert/[0.03] p-6 sm:p-8 md:p-10"
    >
      <p className="mb-8 text-[14px] text-body-invert">
        Fields marked <span className="text-accent-invert">*</span> are required
      </p>

      <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
        <div>
          {label('firstName', 'First name')}
          <input
            {...fieldProps('firstName')}
            ref={(el) => { refs.current.firstName = el }}
            type="text"
            autoComplete="given-name"
            placeholder="Jane"
            onChange={(e) => update('firstName', e.target.value)}
          />
          {error('firstName')}
        </div>
        <div>
          {label('lastName', 'Last name')}
          <input
            {...fieldProps('lastName')}
            ref={(el) => { refs.current.lastName = el }}
            type="text"
            autoComplete="family-name"
            placeholder="Doe"
            onChange={(e) => update('lastName', e.target.value)}
          />
          {error('lastName')}
        </div>
        <div className="sm:col-span-2">
          {label('email', 'Email')}
          <input
            {...fieldProps('email')}
            ref={(el) => { refs.current.email = el }}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="jane@company.com"
            onChange={(e) => update('email', e.target.value)}
          />
          {error('email')}
        </div>
        <div className="sm:col-span-2">
          {label('message', 'Message')}
          <textarea
            {...fieldProps('message')}
            ref={(el) => { refs.current.message = el }}
            rows={5}
            placeholder="What are you building, and where could design help?"
            onChange={(e) => update('message', e.target.value)}
            className={`${fieldProps('message').className} min-h-[140px] resize-y`}
          />
          {error('message')}
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p
          aria-live="polite"
          className={`text-[13px] leading-relaxed ${
            status === 'error' ? 'text-danger-invert' : status === 'sent' ? 'text-accent-invert' : 'text-body-invert'
          }`}
        >
          {statusText[status]}
        </p>
        <Button
          type="submit"
          data-cursor="link"
          disabled={status === 'sending'}
          aria-busy={status === 'sending'}
          className="group shrink-0 px-8 focus-visible:outline-accent-invert"
        >
          {status === 'sending' ? 'Sending' : 'Send message'}
          {status === 'sending' ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          )}
        </Button>
      </div>
    </form>
  )
}
