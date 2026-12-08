/**
 * Publishers - the publishers the signed-in account owns, each with its
 * namespaces and verification status (GET /v1/developer/publishers).
 * Read only.
 */
import {RecordList, RecordRow, Section, Stack, Text, useRecords} from '@modula/product-ui'

export function PublishersScreen() {
  const publishers = useRecords({id: 'publishers', type: 'publisher', limit: 50})
  return (
    <Stack>
      <Section title="Publishers">
        <Text variant="subtitle">Your publishers, their namespaces and verification status.</Text>
        <RecordList records={publishers}>
          <RecordRow binding={publishers}>
            <Text variant="title" binding={publishers} valuePath="displayName" />
            <Text variant="subtitle" binding={publishers} valuePath="publisherId" />
            <Text variant="subtitle" binding={publishers} valuePath="status" />
            <Text variant="subtitle" binding={publishers} valuePath="verificationStatus" />
          </RecordRow>
        </RecordList>
      </Section>
    </Stack>
  )
}
