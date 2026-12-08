/**
 * Navigation (data). The module's top-level sections, in order.
 */
import {ACCOUNT_PATHS} from '../lib/routes.js'

export type NavigationItem = {id: string; title: string; path: string}

export const ACCOUNT_NAVIGATION: {kind: 'tabs'; items: NavigationItem[]} = {
  kind: 'tabs',
  items: [
    {id: 'home', title: 'Builder Account', path: ACCOUNT_PATHS.home},
    {id: 'publishers', title: 'Publishers', path: ACCOUNT_PATHS.publishers},
    {id: 'grants', title: 'Signing grants', path: ACCOUNT_PATHS.grants},
    {id: 'settings', title: 'Builder Account settings', path: ACCOUNT_PATHS.settings},
  ],
}
