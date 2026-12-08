/**
 * Domain types for the Builder Account module.
 *
 * Every shape mirrors the Greenfield API contracts this module reads:
 * - GET /v1/developer/board - programme standing. The server returns
 *   programme: null for an account that is not enrolled; the client maps
 *   that to NOT_ENROLLED (see mapDeveloperBoard). The mapping is
 *   documented here, not papered over server-side.
 * - GET /v1/developer/publishers - the caller's publishers, each with
 *   its namespaces and verification status.
 * - GET /v1/developer/signing-grants - the caller's signing grants.
 *   Display only: this module builds no grant creation, modification
 *   or issuance path of any kind.
 */

export type ProgrammeState = 'PENDING' | 'ACTIVE' | 'PAST_DUE' | 'SUSPENDED' | 'TERMINATED'

export type EnrolmentState = ProgrammeState | 'NOT_ENROLLED'

export type DeveloperProfile = {
  accountId?: string
  displayName?: string
}

export type BoardOrganisation = {
  organisationId: string
  displayName?: string
  slug?: string
  status?: string
}

export type BoardProduct = {
  productId: string
  displayName?: string
  kind?: string
  state?: string
}

/** The board exactly as the server returns it. */
export type DeveloperBoardRaw = {
  programme: {state: ProgrammeState; stateReason?: string} | null
  profile?: DeveloperProfile | null
  organisations?: BoardOrganisation[]
  products?: BoardProduct[]
  counts?: Record<string, number>
}

/** The board after the client mapping: programme null becomes NOT_ENROLLED. */
export type DeveloperBoard = {
  programme: {state: ProgrammeState; stateReason?: string} | null
  programmeState: EnrolmentState
  programmeReason: string | null
  profile: DeveloperProfile | null
  organisations: BoardOrganisation[]
  products: BoardProduct[]
  counts: Record<string, number>
}

export function mapDeveloperBoard(raw: DeveloperBoardRaw): DeveloperBoard {
  return {
    programme: raw.programme ?? null,
    programmeState: raw.programme ? raw.programme.state : 'NOT_ENROLLED',
    programmeReason: raw.programme?.stateReason ?? null,
    profile: raw.profile ?? null,
    organisations: raw.organisations ?? [],
    products: raw.products ?? [],
    counts: raw.counts ?? {},
  }
}

export type PublisherNamespace = {
  namespace: string
  verified?: boolean
  status?: string
  verificationStatus?: string
}

/** A namespace counts as verified only when the server state says so. */
export function namespaceVerified(entry: PublisherNamespace): boolean {
  return entry.verified === true || entry.status === 'verified' || entry.verificationStatus === 'verified'
}

export type Publisher = {
  publisherId: string
  displayName?: string
  status?: string
  trustLevel?: string
  verificationStatus?: string
  namespaces?: PublisherNamespace[]
}

/** A signing grant, as returned by GET /v1/developer/signing-grants. */
export type SigningGrant = {
  authorizationId: string
  publisherId: string
  productId: string
  state: string
  validFrom: string
  validUntil: string
  grantedByAccountId: string
}

export type AccountSettings = {
  displayDensity: 'comfortable' | 'compact'
  listPageSize: number
}

export const DEFAULT_ACCOUNT_SETTINGS: AccountSettings = {
  displayDensity: 'comfortable',
  listPageSize: 20,
}
