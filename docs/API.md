# Profile service API

The authoritative interface is the schema embedded in the compiled service. The SDK checks the action annotations against that schema and binds the documentation to the exact schema bytes by SHA-256.

| Service | Action reference | Generated files under `schema/` |
| --- | --- | --- |
| @profiles | [profiles.rs](profiles.rs) | `profiles.json` and `profiles.docs.json` |
| @profiles+1 | [profiles-rpc.rs](profiles-rpc.rs) | `profiles-rpc.json` and `profiles-rpc.docs.json` |

## Queries

* [r-profiles](../rust/r-profiles/query.graphql)

The client prepares operations against the PQL schema at `/pql-schema` and sends the encoded query to `/pql`. The GraphQL text documents the fields. Use PsiDE’s Dependencies view to compare imported interfaces before an upgrade.

## Changing the interface

Update the Rust implementation and the matching action annotations. Document who may call each action, each argument and the result. Regenerate affected client queries and update their tests. Check service schemas and imported dependencies before publishing a new revision.
