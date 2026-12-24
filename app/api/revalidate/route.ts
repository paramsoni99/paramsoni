import crypto from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

// Validates Sanity webhook HMAC-SHA256 signature (`sanity-webhook-signature: t=<ts>,v1=<sig>`)
// without introducing extra dependencies.
function verifySanitySignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): boolean {
  if (!signatureHeader) return false

  const parts = signatureHeader.split(',').reduce<Record<string, string>>((acc, item) => {
    const [k, v] = item.trim().split('=')
    if (k && v) acc[k] = v
    return acc
  }, {})

  const timestamp = parts.t
  const signature = parts.v1
  if (!timestamp || !signature) return false

  // Reject stale webhook timestamps older than 5 minutes
  const tsMs = Number(timestamp)
  if (!Number.isFinite(tsMs) || Math.abs(Date.now() - tsMs) > 5 * 60 * 1000) {
    return false
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('base64url')

  const sigBuf = Buffer.from(signature)
  const expBuf = Buffer.from(expected)
  if (sigBuf.length !== expBuf.length) return false

  return crypto.timingSafeEqual(sigBuf, expBuf)
}

interface SanityWebhookPayload {
  _type?: string
  slug?: string | { current?: string }
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'Webhook revalidation is not configured.' },
      { status: 503 }
    )
  }

  const rawBody = await request.text()
  const signature = request.headers.get('sanity-webhook-signature')

  if (!verifySanitySignature(rawBody, signature, secret)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid webhook signature.' },
      { status: 401 }
    )
  }

  let payload: SanityWebhookPayload = {}
  try {
    payload = JSON.parse(rawBody) as SanityWebhookPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload.' },
      { status: 400 }
    )
  }

  const docType = payload._type
  const slug =
    typeof payload.slug === 'string'
      ? payload.slug
      : payload.slug?.current

  const revalidated: string[] = []
  const mark = (path: string, type?: 'page' | 'layout') => {
    if (type) {
      revalidatePath(path, type)
    } else {
      revalidatePath(path)
    }
    revalidated.push(path)
  }

  switch (docType) {
    case 'project':
      mark('/')
      mark('/projects')
      if (slug) mark(`/projects/${slug}`)
      mark('/sitemap.xml')
      break
    case 'siteSettings':
      mark('/', 'layout')
      mark('/about')
      mark('/credentials')
      mark('/contact')
      mark('/projects')
      mark('/sitemap.xml')
      break
    case 'skill':
      mark('/')
      break
    case 'experience':
      mark('/')
      mark('/about')
      break
    case 'education':
    case 'certificate':
    case 'achievement':
      mark('/')
      mark('/about')
      mark('/credentials')
      break
    case 'socialLink':
      mark('/', 'layout')
      mark('/about')
      mark('/contact')
      break
    default:
      mark('/', 'layout')
      mark('/projects')
      mark('/about')
      mark('/credentials')
      mark('/contact')
      mark('/sitemap.xml')
      break
  }

  return NextResponse.json({
    ok: true,
    revalidated,
    timestamp: new Date().toISOString(),
  })
}
