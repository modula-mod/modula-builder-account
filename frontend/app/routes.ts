/**
 * Frontend route declarations (data).
 *
 * Plain RouteDeclaration values - route() is a compiler-only helper
 * and throws at runtime, so the registry stays plain data. The compiled
 * frontend (frontend/index.tsx) declares the same routes with
 * product-local paths (the registry paths with the /module/digital.modula.builder-account
 * mount prefix stripped, home is /).
 */
import type {RouteDeclaration} from '@modula/product-ui'
import {ACCOUNT_PATHS} from '../lib/routes.js'

export const ACCOUNT_ROUTES: RouteDeclaration[] = [
  {path: ACCOUNT_PATHS.home, viewId: 'home'},
  {path: ACCOUNT_PATHS.publishers, viewId: 'publishers'},
  {path: ACCOUNT_PATHS.grants, viewId: 'grants'},
  {path: ACCOUNT_PATHS.settings, viewId: 'settings'},
]

export const ACCOUNT_ENTRY_SCREEN = 'home'
