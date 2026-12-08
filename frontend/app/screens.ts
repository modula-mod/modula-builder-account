/**
 * Screen registry (data). One entry per screen: id, title,
 * description, route, kind, declared states, and whether it is
 * compiled into the MPS frontend artifact. All screens here compile.
 */
import {ACCOUNT_PATHS} from '../lib/routes.js'

export type ScreenState = 'loading' | 'empty' | 'error' | 'permissionDenied' | 'offline' | 'unavailable'
export type ScreenKind = 'collection' | 'detail' | 'form' | 'dashboard' | 'settings' | 'emptyState'
export type ScreenEntry = {id: string; title: string; description: string; path: string; kind: ScreenKind; states: ScreenState[]; compiled: boolean}
const ALL_STATES: ScreenState[] = ['loading', 'empty', 'error', 'permissionDenied', 'offline', 'unavailable']
const SETTINGS_STATES: ScreenState[] = ['loading', 'error', 'permissionDenied', 'offline', 'unavailable']

export const ACCOUNT_SCREENS: ScreenEntry[] = [
  {id: 'home', title: 'Builder Account', description: 'Programme standing: enrolment state, publishers and signing grants at a glance.', path: ACCOUNT_PATHS.home, kind: 'dashboard', states: ALL_STATES, compiled: true},
  {id: 'publishers', title: 'Publishers', description: 'Your publishers, their namespaces and verification status.', path: ACCOUNT_PATHS.publishers, kind: 'collection', states: ALL_STATES, compiled: true},
  {id: 'grants', title: 'Signing grants', description: 'Your signing grants: states and validity windows. Display only.', path: ACCOUNT_PATHS.grants, kind: 'collection', states: ALL_STATES, compiled: true},
  {id: 'settings', title: 'Builder Account settings', description: 'List page size and display density.', path: ACCOUNT_PATHS.settings, kind: 'settings', states: SETTINGS_STATES, compiled: true},
]
