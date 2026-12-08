/**
 * Build the Builder Account-specific registry summary
 * (frontend/builder-account-frontend.summary.json) from the compiled data
 * registries (dist/frontend/app/*) and the canonical manifest. This
 * summary is NOT the MPS frontend artifact - that lives at
 * frontend/frontend.manifest.json, emitted by compile-frontend.mjs.
 * Deterministic: no timestamp, the same registries give the same bytes.
 */
import {createHash} from 'node:crypto'
import {readFileSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

const {ACCOUNT_ROUTES, ACCOUNT_ENTRY_SCREEN} = await import('../dist/frontend/app/routes.js')
const {ACCOUNT_SCREENS} = await import('../dist/frontend/app/screens.js')
const {ACCOUNT_ACTIONS} = await import('../dist/frontend/app/actions.js')
const {ACCOUNT_NAVIGATION} = await import('../dist/frontend/app/navigation.js')
const manifest = JSON.parse(readFileSync(join(ROOT, 'module.manifest.json'), 'utf8'))

const frontendManifest = {
  moduleId: manifest.moduleId,
  version: manifest.version,
  entry: ACCOUNT_ENTRY_SCREEN,
  generator: '@modula/builder-account build-frontend-manifest',
  routes: ACCOUNT_ROUTES.map((route) => ({
    path: route.path,
    screenId: route.viewId,
    presentation: route.presentation ?? 'push',
  })),
  screens: ACCOUNT_SCREENS.map((screen) => ({
    id: screen.id,
    title: screen.title,
    description: screen.description,
    path: screen.path,
    states: screen.states,
  })),
  actions: ACCOUNT_ACTIONS.map((action) => ({
    id: action.id,
    functionId: action.functionId,
    title: action.title,
    description: action.description,
    inputSchemaRef: action.inputSchemaRef,
    outputSchemaRef: action.outputSchemaRef,
    mutating: action.mutating,
  })),
  navigation: {
    rootView: ACCOUNT_ENTRY_SCREEN,
    tabs: ACCOUNT_NAVIGATION.items.map((item) => ({id: item.id, viewId: item.id, label: item.title})),
    backBehavior: 'host',
  },
  settings: {viewId: 'settings'},
  capabilities: {required: [], optional: []},
  platformRequirements: {platforms: ['ios', 'android', 'web']},
  accessibility: {
    declaration: 'host-baseline-with-product-semantics',
    screenReader: true,
    scalableText: true,
    keyboardNavigation: true,
    reduceMotion: true,
  },
}

const text = JSON.stringify(frontendManifest, null, 2) + '\n'
writeFileSync(join(ROOT, 'frontend/builder-account-frontend.summary.json'), text, 'utf8')
const sha = createHash('sha256').update(text, 'utf8').digest('hex')
console.log('frontend/builder-account-frontend.summary.json: ' + text.length + ' bytes, sha256 ' + sha)
console.log('  ' + frontendManifest.routes.length + ' routes, ' + frontendManifest.screens.length + ' screens, ' + frontendManifest.actions.length + ' actions')
