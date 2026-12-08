/**
 * Signing grants - the caller's own grants
 * (GET /v1/developer/signing-grants): product, state and the validity
 * window. Display only: this module builds no grant creation,
 * modification or issuance path of any kind.
 */
import {RecordList, RecordRow, Section, Stack, Text, useRecords} from '@modula/product-ui'

export function GrantsScreen() {
  const grants = useRecords({id: 'signingGrants', type: 'signing-grant', limit: 50})
  return (
    <Stack>
      <Section title="Signing grants">
        <Text variant="subtitle">Your grants, their states and validity windows.</Text>
        <RecordList records={grants}>
          <RecordRow binding={grants}>
            <Text variant="title" binding={grants} valuePath="productId" />
            <Text variant="subtitle" binding={grants} valuePath="state" />
            <Text variant="subtitle" binding={grants} valuePath="validFrom" />
            <Text variant="subtitle" binding={grants} valuePath="validUntil" />
            <Text variant="subtitle" binding={grants} valuePath="publisherId" />
          </RecordRow>
        </RecordList>
      </Section>
    </Stack>
  )
}
