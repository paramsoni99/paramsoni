'use client'

import { useState } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ContactFormProps {
  recipientEmail: string
}

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [opened, setOpened] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setOpened(false)

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedSubject = subject.trim()
    const trimmedMessage = message.trim()

    const nextErrors: FieldErrors = {}
    if (!trimmedName) nextErrors.name = 'Please enter your name.'
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!trimmedSubject) nextErrors.subject = 'Please enter a subject.'
    if (!trimmedMessage) nextErrors.message = 'Please enter a message.'

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      return
    }

    setFieldErrors({})

    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Subject: ${trimmedSubject}`,
      '',
      trimmedMessage,
    ].join('\n')

    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl
    setOpened(true)
  }

  const inputClass = (hasError: boolean) =>
    cn(
      'w-full px-3.5 py-3 rounded-[2px] border bg-[var(--bg)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--focus-ring)] transition-colors',
      hasError
        ? 'border-[#b83232] focus:border-[#b83232]'
        : 'border-[var(--rule-strong)] focus:border-[var(--accent)]'
    )

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div
        role="note"
        className="border border-[var(--rule)] bg-[var(--surface)] rounded-[2px] p-4 text-sm text-[var(--fg-secondary)]"
      >
        Submitting this form opens your default email app with your message prefilled
        to <span className="font-mono text-[var(--fg)]">{recipientEmail}</span>. No
        message is sent from the browser — you will review and send it from your email
        client.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block editorial-label text-[var(--fg-muted)] mb-2"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            placeholder="Your full name"
            className={inputClass(Boolean(fieldErrors.name))}
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-[#e06c6c]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block editorial-label text-[var(--fg-muted)] mb-2"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className={inputClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-[#e06c6c]">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block editorial-label text-[var(--fg-muted)] mb-2"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          maxLength={150}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
          placeholder="Project inquiry, opportunity, or collaboration"
          className={inputClass(Boolean(fieldErrors.subject))}
        />
        {fieldErrors.subject && (
          <p id="contact-subject-error" className="mt-1.5 text-xs text-[#e06c6c]">
            {fieldErrors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block editorial-label text-[var(--fg-muted)] mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          placeholder="Share a bit of context about your project or question..."
          className={cn(inputClass(Boolean(fieldErrors.message)), 'resize-y min-h-[150px]')}
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-[#e06c6c]">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {opened && (
        <div
          role="status"
          aria-live="polite"
          className="border border-[var(--accent)] bg-[var(--surface)] rounded-[2px] p-4 flex items-start gap-2.5 text-sm text-[var(--fg)]"
        >
          <Mail className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Your default email app should now open with a prefilled draft. Please click
            send there to deliver your message.
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-[2px] bg-[var(--accent-surface)] text-[var(--accent-fg)] border border-[var(--accent-surface)] editorial-label hover:opacity-90 transition-opacity min-h-[44px] cursor-pointer"
        >
          Open Draft in Email App
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <a
          href={`mailto:${recipientEmail}`}
          className="editorial-link editorial-label text-[var(--fg-muted)]"
        >
          Direct mailto link
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </form>
  )
}
