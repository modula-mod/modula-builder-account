/**
 * Builder Account module frontend - the compiled MPS frontend definition.
 * This file is compiler input, not runtime code: the host loads the
 * compiled artifact (frontend/frontend.manifest.json). Route paths
 * are product-local: the registry paths with the mount prefix
 * stripped (home is /).
 */
import {defineFrontend, EmptyState, ErrorState, LoadingState, route, screen} from '@modula/product-ui'
import {openPublishers, openGrants, openSettings, saveSettings} from './app/compiled-actions'
import {HomeScreen} from './screens/HomeScreen'
import {PublishersScreen} from './screens/PublishersScreen'
import {GrantsScreen} from './screens/GrantsScreen'
import {SettingsScreen} from './screens/SettingsScreen'

export default defineFrontend({
  mode: 'declarative',
  entry: 'home',
  hostRuntime: {versionRange: '>=1.0.0 <2.0.0'},
  routes: [
    route('/', 'home'),
    route('/publishers', 'publishers'),
    route('/grants', 'grants'),
    route('/settings', 'settings'),
  ],
  screens: [
    screen('home', 'dashboard', 'Builder Account', HomeScreen, {
      states: {
        loading: <LoadingState label="Loading..." />,
        empty: <EmptyState label="Nothing here yet" />,
        error: <ErrorState label="Something went wrong" />,
      },
    }),
    screen('publishers', 'collection', 'Publishers', PublishersScreen, {
      states: {
        loading: <LoadingState label="Loading..." />,
        empty: <EmptyState label="Nothing here yet" />,
        error: <ErrorState label="Something went wrong" />,
      },
    }),
    screen('grants', 'collection', 'Signing grants', GrantsScreen, {
      states: {
        loading: <LoadingState label="Loading..." />,
        empty: <EmptyState label="Nothing here yet" />,
        error: <ErrorState label="Something went wrong" />,
      },
    }),
    screen('settings', 'settings', 'Builder Account settings', SettingsScreen, {
      states: {
        loading: <LoadingState label="Loading..." />,
        error: <ErrorState label="Something went wrong" />,
      },
    }),
  ],
  actions: [
    openPublishers,
    openGrants,
    openSettings,
    saveSettings,
  ],
  navigation: {
    rootView: 'home',
    tabs: [
      {id: 'home', viewId: 'home', label: 'Builder Account'},
      {id: 'publishers', viewId: 'publishers', label: 'Publishers'},
      {id: 'grants', viewId: 'grants', label: 'Signing grants'},
      {id: 'settings', viewId: 'settings', label: 'Builder Account settings'},
    ],
    backBehavior: 'host',
  },
  settings: {viewId: 'settings'},
  capabilities: {required: [], optional: []},
  platformRequirements: {platforms: ['ios', 'android', 'web']},
  accessibility: {declaration: 'host-baseline-with-product-semantics', screenReader: true, scalableText: true, keyboardNavigation: true, reduceMotion: true},
})
