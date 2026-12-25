import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseConfigured = Boolean(
  url?.startsWith('http') && anonKey && anonKey.length > 20,
)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!, {
      auth: {
        flowType: 'pkce',
        // Callback page exchanges the code once — avoid double exchange wiping the PKCE verifier
        detectSessionInUrl: false,
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null

let remoteAvailable: boolean | null = isSupabaseConfigured ? null : false
let probePromise: Promise<boolean> | null = null

export function isNetworkFailure(message: unknown): boolean {
  const text = String(
    message instanceof Error ? message.message : (message ?? ''),
  ).toLowerCase()
  return (
    text.includes('failed to fetch') ||
    text.includes('networkerror') ||
    text.includes('network request failed') ||
    text.includes('load failed') ||
    text.includes('fetch failed') ||
    text.includes('timeout') ||
    text.includes('aborted') ||
    text.includes('nxdomain')
  )
}

/** True when the configured Supabase host answered a health check. */
export async function probeRemoteBackend(): Promise<boolean> {
  if (!isSupabaseConfigured || !url || !anonKey) {
    remoteAvailable = false
    return false
  }
  if (remoteAvailable !== null) return remoteAvailable
  if (probePromise) return probePromise

  probePromise = (async () => {
    try {
      const controller = new AbortController()
      const timer = window.setTimeout(() => controller.abort(), 2500)
      const response = await fetch(`${url}/auth/v1/health`, {
        method: 'GET',
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        signal: controller.signal,
      })
      window.clearTimeout(timer)
      remoteAvailable = response.status > 0
      return remoteAvailable
    } catch {
      remoteAvailable = false
      return false
    } finally {
      probePromise = null
    }
  })()

  return probePromise
}

export function isRemoteBackendUp(): boolean {
  if (!isSupabaseConfigured) return false
  return remoteAvailable !== false
}

export function markRemoteBackendDown() {
  remoteAvailable = false
}

/** Same host for OAuth start + return (apex and www both work). */
export function getOAuthRedirectTo(): string {
  if (typeof window === 'undefined') return '/auth/callback'
  return `${window.location.origin}/auth/callback`
}
