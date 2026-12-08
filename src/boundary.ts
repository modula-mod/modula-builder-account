/**
 * HARD BOUNDARY - Builder Account is read-only.
 *
 * The module shows the caller's own programme standing, publishers and
 * signing grants, straight from the server. It changes nothing:
 * - it never creates, modifies or revokes a signing grant (grants are
 *   display only - no grant creation, modification or issuance path of
 *   any kind lives here),
 * - it has no payout surface at all: payout mechanics have no server
 *   contract yet, so the module has none rather than a placeholder,
 * - it never enrols anyone and never holds a signing key or credentials.
 *
 * tests/boundary.test.ts enforces the read-only shape mechanically.
 */

export const READ_ONLY = true as const

/** Server paths this module must never call. */
export const FORBIDDEN_MODULE_ENDPOINTS = [
  'POST /v1/developer/signing-grants',
  'PATCH /v1/developer/signing-grants',
  'DELETE /v1/developer/signing-grants',
] as const
