'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Email copied to clipboard' : `Copy ${email} to clipboard`}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:bg-[var(--surface)] hover:border-[var(--accent)] transition-colors min-h-[44px] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy Email</span>
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${email} copied to clipboard.` : ''}
      </span>
    </>
  )
}
