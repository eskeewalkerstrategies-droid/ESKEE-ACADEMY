/**
 * Lead submission. Posts to the FastAPI backend at POST /api/leads.
 *
 * In dev with no backend running, the request fails at the network level and
 * we fall back to a simulated success so the UI can be reviewed. In production
 * builds the error is surfaced to the user.
 */

export type LeadPayload = {
  name: string
  phone: string
  email: string
  course: string
  city: string
  consent: boolean
  source: {
    page: string
    referrer: string
    utm_source?: string
    utm_medium?: string
    utm_campaign?: string
    utm_content?: string
    utm_term?: string
  }
}

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? ''

/** Read UTM parameters from the current URL so ad attribution survives into the lead. */
export function captureSource(): LeadPayload['source'] {
  const params = new URLSearchParams(window.location.search)
  const pick = (k: string) => params.get(k) ?? undefined
  return {
    page: window.location.pathname,
    referrer: document.referrer,
    utm_source: pick('utm_source'),
    utm_medium: pick('utm_medium'),
    utm_campaign: pick('utm_campaign'),
    utm_content: pick('utm_content'),
    utm_term: pick('utm_term'),
  }
}

export async function submitLead(payload: LeadPayload): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) return { ok: true }
    let message = 'Something went wrong. Please try again or call us.'
    let jsonBody = false
    try {
      const data = await res.json()
      jsonBody = true
      if (typeof data?.detail === 'string') message = data.detail
      // FastAPI validation errors arrive as a list of {loc, msg}.
      else if (Array.isArray(data?.detail)) {
        const msgs = data.detail.map((d: { msg?: string }) => d?.msg).filter(Boolean)
        if (msgs.length) message = msgs.join(' ')
      }
    } catch {
      /* non-JSON error body */
    }
    // The Vite dev proxy answers with a plain-text 500 when FastAPI is not
    // running. Treat that like an unreachable backend in dev only.
    if (import.meta.env.DEV && res.status >= 500 && !jsonBody) return simulateDevSuccess(`HTTP ${res.status}`)
    return { ok: false, message }
  } catch (err) {
    if (import.meta.env.DEV) return simulateDevSuccess(err)
    return { ok: false, message: 'We could not reach the server. Please check your connection or call us.' }
  }
}

async function simulateDevSuccess(reason: unknown): Promise<{ ok: true }> {
  console.warn('[api] backend unreachable, simulating success in dev:', reason)
  await new Promise((r) => setTimeout(r, 700))
  return { ok: true }
}
