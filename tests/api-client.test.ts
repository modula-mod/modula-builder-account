/**
 * API client tests - envelope handling, the board mapping (null
 * programme becomes NOT_ENROLLED), publishers and signing grants.
 * The fetch implementation is stubbed; no network is touched.
 */
import {describe, expect, it} from 'vitest'
import {ApiError, BuilderAccountApi, type Host} from '../frontend/lib/api.js'

type StubCall = {url: string; method: string; headers: Record<string, string>}

function stubHost(handler: (call: StubCall) => {status: number; body: unknown}): {host: Host; calls: StubCall[]} {
  const calls: StubCall[] = []
  const fetchImpl = (async (url: string, init: RequestInit) => {
    const call: StubCall = {url, method: init.method ?? 'GET', headers: (init.headers ?? {}) as Record<string, string>}
    calls.push(call)
    const result = handler(call)
    return {status: result.status, json: async () => result.body} as Response
  }) as typeof fetch
  return {host: {apiOrigin: 'https://api.example.test', getAccessToken: async () => 'stub-token', fetchImpl}, calls}
}

function ok<T>(data: T) {
  return {status: 200, body: {ok: true, data, meta: {requestId: 'req-test'}}}
}

const GRANT = {
  authorizationId: 'auth-1',
  publisherId: 'pub-1',
  productId: 'digital.modula.example',
  state: 'ACTIVE',
  validFrom: '2026-12-01T00:00:00.000Z',
  validUntil: '2027-12-01T00:00:00.000Z',
  grantedByAccountId: 'acct-admin',
}

describe('BuilderAccountApi', () => {
  it('unwraps the envelope, sends the bearer <redacted> and maps an ACTIVE board', async () => {
    const {host, calls} = stubHost(() => ok({
      programme: {state: 'ACTIVE', stateReason: 'Founder'},
      profile: {accountId: 'acct-1'},
      organisations: [],
      products: [{productId: 'digital.modula.example'}],
      counts: {publishers: 1},
    }))
    const api = new BuilderAccountApi(host)
    const board = await api.getBoard()
    expect(board.programmeState).toBe('ACTIVE')
    expect(board.programmeReason).toBe('Founder')
    expect(board.products).toHaveLength(1)
    expect(board.counts).toEqual({publishers: 1})
    expect(calls).toHaveLength(1)
    expect(calls[0]!.url).toBe('https://api.example.test/v1/developer/board')
    expect(calls[0]!.method).toBe('GET')
    expect(calls[0]!.headers.Authorization).toBe('Bearer stub-token')
  })

  it('maps a null programme to NOT_ENROLLED', async () => {
    const {host} = stubHost(() => ok({programme: null, profile: null, organisations: [], products: [], counts: {}}))
    const board = await new BuilderAccountApi(host).getBoard()
    expect(board.programme).toBeNull()
    expect(board.programmeState).toBe('NOT_ENROLLED')
    expect(board.programmeReason).toBeNull()
  })

  it('lists publishers from both a bare array and an items envelope', async () => {
    const publisher = {publisherId: 'pub-1', displayName: 'Modula', namespaces: [{namespace: 'digital.modula', verified: true}]}
    const bare = stubHost(() => ok([publisher]))
    expect(await new BuilderAccountApi(bare.host).listPublishers()).toEqual([publisher])
    expect(bare.calls[0]!.url).toBe('https://api.example.test/v1/developer/publishers')
    const wrapped = stubHost(() => ok({items: [publisher], nextCursor: null}))
    expect(await new BuilderAccountApi(wrapped.host).listPublishers()).toEqual([publisher])
  })

  it('lists signing grants with states and validity windows', async () => {
    const {host, calls} = stubHost(() => ok([GRANT]))
    const grants = await new BuilderAccountApi(host).listSigningGrants()
    expect(grants).toEqual([GRANT])
    expect(grants[0]!.state).toBe('ACTIVE')
    expect(grants[0]!.validUntil).toBe('2027-12-01T00:00:00.000Z')
    expect(calls[0]!.url).toBe('https://api.example.test/v1/developer/signing-grants')
  })

  it('maps envelope errors to ApiError', async () => {
    const {host} = stubHost(() => ({status: 403, body: {ok: false, error: {code: 'FORBIDDEN', message: 'Account only.'}}}))
    await expect(new BuilderAccountApi(host).listPublishers()).rejects.toMatchObject({code: 'FORBIDDEN', status: 403})
    await expect(new BuilderAccountApi(host).listPublishers()).rejects.toBeInstanceOf(ApiError)
  })
})
