import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  getOAuthRedirectTo,
  isNetworkFailure,
  isSupabaseConfigured,
  markRemoteBackendDown,
  probeRemoteBackend,
  supabase,
} from '../lib/supabase'
import {
  ensureAdminAccount,
  getLocalSession,
  localSignIn,
  localSignOut,
  localSignUp,
} from '../services/localAuth'
import { fetchAdminProfile } from '../services/admin'
import { notifyAdminAuthEvent } from '../lib/notifyAuth'
import type { AuthResult, AuthUser } from '../types/auth'

interface AuthContextValue {
  user: AuthUser | null
  loading: boolean
  isConfigured: boolean
  backendOnline: boolean
  isAdmin: boolean
  signUpWithEmail: (input: {
    fullName: string
    email: string
    password: string
  }) => Promise<AuthResult>
  signInWithEmail: (input: {
    email: string
    password: string
  }) => Promise<AuthResult>
  signInWithGoogle: () => Promise<AuthResult>
  signOut: () => Promise<void>
  refreshAdminStatus: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

function mapSupabaseUser(user: {
  id: string
  email?: string | null
  user_metadata?: Record<string, unknown>
  app_metadata?: Record<string, unknown>
}): AuthUser {
  const meta = user.user_metadata ?? {}
  const fullName =
    (typeof meta.full_name === 'string' && meta.full_name) ||
    (typeof meta.name === 'string' && meta.name) ||
    user.email?.split('@')[0] ||
    'JUST EIGHT Member'

  const provider =
    user.app_metadata?.provider === 'google' ||
    (Array.isArray(user.app_metadata?.providers) &&
      user.app_metadata.providers.includes('google'))
      ? 'google'
      : 'email'

  return {
    id: user.id,
    email: user.email ?? '',
    fullName,
    avatarUrl:
      typeof meta.avatar_url === 'string'
        ? meta.avatar_url
        : typeof meta.picture === 'string'
          ? meta.picture
          : undefined,
    provider,
    isAdmin: false,
  }
}

function finishLocalSignIn(result: AuthResult & { user?: AuthUser }): AuthResult {
  return { ok: result.ok, message: result.message }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [backendOnline, setBackendOnline] = useState(isSupabaseConfigured)

  const applyAdminFlag = useCallback(async (base: AuthUser | null) => {
    if (!base) {
      setUser(null)
      return
    }
    if (!supabase || !(await probeRemoteBackend())) {
      setUser({ ...base, isAdmin: Boolean(base.isAdmin) })
      return
    }
    try {
      const isAdmin = await fetchAdminProfile(base.id)
      setUser({ ...base, isAdmin })
    } catch {
      setUser({ ...base, isAdmin: false })
    }
  }, [])

  const refreshAdminStatus = useCallback(async () => {
    if (!user) return
    await applyAdminFlag(user)
  }, [user, applyAdminFlag])

  useEffect(() => {
    let mounted = true
    let unsubscribe: (() => void) | undefined

    async function init() {
      ensureAdminAccount()
      const remote = supabase ? await probeRemoteBackend() : false
      if (!mounted) return
      setBackendOnline(remote)

      if (remote && supabase) {
        try {
          const { data } = await supabase.auth.getSession()
          if (!mounted) return
          const mapped = data.session?.user
            ? mapSupabaseUser(data.session.user)
            : null
          await applyAdminFlag(mapped)

          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange((_event, session) => {
            const next = session?.user ? mapSupabaseUser(session.user) : null
            void applyAdminFlag(next)
          })
          unsubscribe = () => subscription.unsubscribe()
          setLoading(false)
          return
        } catch {
          markRemoteBackendDown()
          setBackendOnline(false)
        }
      }

      const local = getLocalSession()
      setUser(local)
      setLoading(false)
    }

    void init()

    return () => {
      mounted = false
      unsubscribe?.()
    }
  }, [applyAdminFlag])

  const signUpWithEmail = useCallback(
    async (input: { fullName: string; email: string; password: string }) => {
      const remote = supabase ? await probeRemoteBackend() : false
      if (remote && supabase) {
        try {
          const { data, error } = await supabase.auth.signUp({
            email: input.email.trim(),
            password: input.password,
            options: {
              data: { full_name: input.fullName.trim() },
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          })
          if (error) {
            if (!isNetworkFailure(error.message)) {
              return { ok: false, message: error.message }
            }
            markRemoteBackendDown()
            setBackendOnline(false)
          } else {
            void notifyAdminAuthEvent({
              event: 'signup',
              email: input.email,
              fullName: input.fullName,
              provider: 'email',
            })
            if (data.user && !data.session) {
              return {
                ok: true,
                message:
                  'Account created. Check your email to confirm, then sign in.',
              }
            }
            return { ok: true, message: 'Account created. You are signed in.' }
          }
        } catch (error) {
          if (!isNetworkFailure(error)) {
            return {
              ok: false,
              message:
                error instanceof Error ? error.message : 'Could not create account.',
            }
          }
          markRemoteBackendDown()
          setBackendOnline(false)
        }
      }

      const result = localSignUp(input)
      if (result.user) {
        setUser(result.user)
        void notifyAdminAuthEvent({
          event: 'signup',
          email: result.user.email,
          fullName: result.user.fullName,
          provider: 'email',
        })
      }
      return { ok: result.ok, message: result.message }
    },
    [],
  )

  const signInWithEmail = useCallback(
    async (input: { email: string; password: string }) => {
      const remote = supabase ? await probeRemoteBackend() : false
      if (remote && supabase) {
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: input.email.trim(),
            password: input.password,
          })
          if (error) {
            if (!isNetworkFailure(error.message)) {
              return { ok: false, message: error.message }
            }
            markRemoteBackendDown()
            setBackendOnline(false)
          } else {
            void notifyAdminAuthEvent({
              event: 'login',
              email: data.user?.email || input.email,
              fullName:
                typeof data.user?.user_metadata?.full_name === 'string'
                  ? data.user.user_metadata.full_name
                  : undefined,
              provider: 'email',
            })
            return { ok: true, message: 'Signed in successfully.' }
          }
        } catch (error) {
          if (!isNetworkFailure(error)) {
            return {
              ok: false,
              message:
                error instanceof Error ? error.message : 'Could not sign in.',
            }
          }
          markRemoteBackendDown()
          setBackendOnline(false)
        }
      }

      const result = localSignIn(input)
      if (result.user) {
        setUser(result.user)
        void notifyAdminAuthEvent({
          event: 'login',
          email: result.user.email,
          fullName: result.user.fullName,
          provider: 'email',
        })
      }
      return finishLocalSignIn(result)
    },
    [],
  )

  const signInWithGoogle = useCallback(async () => {
    const remote = supabase ? await probeRemoteBackend() : false
    if (!remote || !supabase) {
      return {
        ok: false,
        message:
          'Google sign-in is unavailable right now. Use the store admin email and password to open Admin.',
      }
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: getOAuthRedirectTo(),
        },
      })

      if (error) return { ok: false, message: error.message }
      return { ok: true, message: 'Redirecting to Google…' }
    } catch (error) {
      markRemoteBackendDown()
      setBackendOnline(false)
      return {
        ok: false,
        message: isNetworkFailure(error)
          ? 'Google sign-in is unavailable right now. Use email and password instead.'
          : error instanceof Error
            ? error.message
            : 'Google sign-in failed.',
      }
    }
  }, [])

  const signOut = useCallback(async () => {
    if (supabase && (await probeRemoteBackend())) {
      try {
        await supabase.auth.signOut()
      } catch {
        markRemoteBackendDown()
        setBackendOnline(false)
      }
    }
    localSignOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isConfigured: isSupabaseConfigured,
      backendOnline,
      isAdmin: Boolean(user?.isAdmin),
      signUpWithEmail,
      signInWithEmail,
      signInWithGoogle,
      signOut,
      refreshAdminStatus,
    }),
    [
      user,
      loading,
      backendOnline,
      signUpWithEmail,
      signInWithEmail,
      signInWithGoogle,
      signOut,
      refreshAdminStatus,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
