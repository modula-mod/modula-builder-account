/**
 * Builder Account module route paths.
 *
 * The host validates the global module route (/module/digital.modula.builder-account) and
 * passes the remaining relative path to the module.
 */
import {MODULE_ID} from '../../src/index.js'

export const MODULE_BASE = '/module/' + MODULE_ID

export const ACCOUNT_PATHS = {
  home: MODULE_BASE,
  publishers: MODULE_BASE + '/publishers',
  grants: MODULE_BASE + '/grants',
  settings: MODULE_BASE + '/settings',
} as const
