import { readStorage, writeStorage } from '../lib/storage'
import type { AuthResult, AuthUser } from '../types/auth'

const USERS_KEY = 'just-eight-local-users'
const SESSION_KEY = 'just-eight-auth-session'

/** Store owner account used when the hosted auth backend is unreachable. */
export const LOCAL_ADMIN_EMAIL = 'adminviziblex123@online.com'
const LOCAL_ADMIN_NAME = 'ADMIN'
const LOCAL_ADMIN_PASSWORD = 'Viziblexjusteight8'
const LOCAL_ADMIN_ID = 'local_admin'

interface StoredUser extends AuthUser {
  passwordHash: string
}

export function isLocalAdminEmail(email: string): boolean {
  return email.trim().toLowerCase() === LOCAL_ADMIN_EMAIL
}

/** Lightweight non-cryptographic hash for local demo auth only. */
function hashPassword(password: string): string {
  let hash = 0
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash << 5) - hash + password.charCodeAt(i)
    hash |= 0
  }
  return `local_${hash}`
}

function getUsers(): StoredUser[] {
  return readStorage<StoredUser[]>(USERS_KEY, [])
}

function saveUsers(users: StoredUser[]) {
  writeStorage(USERS_KEY, users)
}

function toPublicUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    provider: user.provider,
    isAdmin: isLocalAdminEmail(user.email),
  }
}

/** Keep the store admin account available for local / offline sign-in. */
export function ensureAdminAccount() {
  const users = getUsers()
  const existing = users.find((user) => user.email === LOCAL_ADMIN_EMAIL)
  const adminUser: StoredUser = {
    id: existing?.id ?? LOCAL_ADMIN_ID,
    email: LOCAL_ADMIN_EMAIL,
    fullName: existing?.fullName || LOCAL_ADMIN_NAME,
    provider: 'email',
    passwordHash: hashPassword(LOCAL_ADMIN_PASSWORD),
    isAdmin: true,
  }
  saveUsers([
    ...users.filter((user) => user.email !== LOCAL_ADMIN_EMAIL),
    adminUser,
  ])
}

export function getLocalSession(): AuthUser | null {
  const session = readStorage<AuthUser | null>(SESSION_KEY, null)
  if (!session) return null
  return { ...session, isAdmin: isLocalAdminEmail(session.email) }
}

export function setLocalSession(user: AuthUser | null) {
  writeStorage(SESSION_KEY, user)
}

export function localSignUp(input: {
  fullName: string
  email: string
  password: string
}): AuthResult & { user?: AuthUser } {
  ensureAdminAccount()
  const email = input.email.trim().toLowerCase()
  const fullName = input.fullName.trim()
  const password = input.password

  if (!fullName) return { ok: false, message: 'Full name is required.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Enter a valid email address.' }
  }
  if (password.length < 8) {
    return { ok: false, message: 'Password must be at least 8 characters.' }
  }

  const users = getUsers()
  if (users.some((u) => u.email === email)) {
    return { ok: false, message: 'An account with this email already exists.' }
  }

  const user: StoredUser = {
    id: `local_${Date.now()}`,
    email,
    fullName,
    provider: 'email',
    passwordHash: hashPassword(password),
  }

  saveUsers([...users, user])
  const publicUser = toPublicUser(user)
  setLocalSession(publicUser)
  return {
    ok: true,
    message: 'Account created. You are signed in.',
    user: publicUser,
  }
}

export function localSignIn(input: {
  email: string
  password: string
}): AuthResult & { user?: AuthUser } {
  ensureAdminAccount()
  const email = input.email.trim().toLowerCase()
  const user = getUsers().find((u) => u.email === email)

  if (!user || user.passwordHash !== hashPassword(input.password)) {
    return { ok: false, message: 'Incorrect email or password.' }
  }

  const publicUser = toPublicUser(user)
  setLocalSession(publicUser)
  return { ok: true, message: 'Signed in successfully.', user: publicUser }
}

export function localSignOut() {
  setLocalSession(null)
}
