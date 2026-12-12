import type { Access, AccessArgs, FieldAccess } from 'payload'
import type { User } from '@/payload-types'
import lodash from 'lodash'

type isAuthenticated = (args: AccessArgs<User>) => boolean
const { isEmpty } = lodash

const hasAdminRole = (user: unknown): boolean => (user as User)?.role === 'admin'

export const isAuthenticated: isAuthenticated = ({ req: { user } }) => {
  return !isEmpty(user)
}

export const isAdmin: Access = ({ req: { user } }) => hasAdminRole(user)

export const isDeveloper: Access = ({ req: { user } }) => {
  return (user as User)?.role === 'developer'
}

export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if ((user as User).role === 'admin') return true
  return { id: { equals: user.id } }
}

export const isAdminField: FieldAccess = ({ req: { user } }) => hasAdminRole(user)
