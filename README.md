# Builder Account

Your Builder Programme account as a first-party Modula module: enrolment
and programme standing, your publishers and namespaces, and your signing
grants - read only, straight from the server.

Requires the Builder module (digital.modula.builder 1.0.0), declared as a
required dependency in all three manifest forms: the MPS product
manifest (dependencies, kind required), the Module Standard 2.1
dependencyGraph.requires, and the Greenfield manifest dependencies
(optional: false).

## Screens

| Screen | What it is |
|--------|-----------|
| Home | Programme standing: enrolment state and where things live |
| Publishers | Your publishers, their namespaces and verification status |
| Signing grants | Your grants, their states and validity windows - display only |
| Settings | List page size and display density |

## Data

- GET /v1/developer/board - programme {state, stateReason} or null. A
  null programme means the account is not enrolled; the API client maps
  it to NOT_ENROLLED (mapDeveloperBoard in src/types.ts).
- GET /v1/developer/publishers - the caller's publishers with
  namespaces and verification status.
- GET /v1/developer/signing-grants - the caller's grants
  {authorizationId, publisherId, productId, state, validFrom,
  validUntil, grantedByAccountId}.

## Hard boundaries

- **Read only.** The module changes nothing on the server. Signing
  grants are display only: no grant creation, modification or issuance
  path of any kind lives here.
- **No payout surface.** Payout mechanics have no server contract yet,
  so the module has no payout surface at all - not even a placeholder.
- **No credentials, no signing keys.** Auth comes from the host; signing
  stays in the publisher console and the signing ceremony.

## Build, test, verify

    npm install
    npm run verify          # build + tests + release verification
    npm run manifest:validate

The frontend is compiled to MPS IR by scripts/compile-frontend.mjs,
which imports the compiler from the sibling modula-product-standard
checkout (the @modula/product-ui dependency is
file:../modula-product-standard/packages/product-ui).
