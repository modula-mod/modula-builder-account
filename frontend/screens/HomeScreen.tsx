/**
 * Programme standing home.
 *
 * The enrolment state and standing come from the developer board
 * (GET /v1/developer/board, programme: null mapped to NOT_ENROLLED by
 * the API client). The bounded language has no binding for the board
 * aggregate, so the screen states what it shows and links to the two
 * record-backed sections; the Publishers and Signing grants screens
 * render the live rows.
 */
import {Button, Row, Section, Stack, Text} from '@modula/product-ui'
import {openGrants, openPublishers, openSettings} from '../app/compiled-actions'

export function HomeScreen() {
  return (
    <Stack>
      <Section title="Builder Account">
        <Text>Your Builder Programme account: enrolment and programme standing, your publishers and namespaces, and your signing grants.</Text>
        <Text variant="subtitle">Read only - this module shows your account state from the server and changes nothing.</Text>
      </Section>
      <Section title="Account">
        <Stack>
          <Row action={openPublishers}>
            <Text variant="title">Publishers</Text>
            <Text variant="subtitle">Your publishers, their namespaces and verification status.</Text>
          </Row>
          <Row action={openGrants}>
            <Text variant="title">Signing grants</Text>
            <Text variant="subtitle">Your grants, their states and validity windows. Display only.</Text>
          </Row>
          <Row action={openSettings}>
            <Text variant="title">Settings</Text>
            <Text variant="subtitle">Builder Account settings.</Text>
          </Row>
        </Stack>
      </Section>
      <Section title="Publishers">
        <Button label="Open publishers" action={openPublishers} />
      </Section>
    </Stack>
  )
}
