/**
 * The app context every screen receives.
 *
 * The host injects the API origin and a bearer-token provider; the
 * module builds its typed client from them. Screens never construct
 * their own client and never touch credentials.
 */
import {BuilderAccountApi, type Host} from '../lib/api.js'
import type {AccountSettings} from '../../src/types.js'

export type AppContext = {
  api: BuilderAccountApi
  settings: AccountSettings
  host: Host
}

export function createAppContext(host: Host, settings: AccountSettings): AppContext {
  return {api: new BuilderAccountApi(host), settings, host}
}
