## ADDED Requirements

### Requirement: Cached content

The website SHALL fetch Sanity content on the server and cache it under the tags of the documents it uses.

#### Scenario: Repeat visit

- **WHEN** a page is opened again with nothing published in between
- **THEN** no request goes to Sanity

### Requirement: Webhook revalidation

The website SHALL expire the tags of a published document when Sanity calls `/api/revalidate/` with a valid signature.

#### Scenario: Published change

- **WHEN** a signed webhook reports a change to `homePage`
- **THEN** the next visit to the home page shows the new content

#### Scenario: Wrong signature

- **WHEN** the signature is missing or wrong
- **THEN** the response is 401 and no tag expires

### Requirement: Missing content

The website SHALL render a page whose documents or optional fields do not exist yet, leaving out the empty parts.

#### Scenario: Empty dataset

- **WHEN** the dataset has no documents
- **THEN** the home page responds with 200
