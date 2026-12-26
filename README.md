# Profile

Your name and a few words about you, as other accounts see them.

The service stores public profiles. Avatars are served through Sites. Use test accounts for upload and removal checks.

## Work in PsiDE

1. In **Open from GitHub**, choose **gofractally/profiles** on `main` or open this directory. Use the SDK version in [pside.lock](pside.lock).
2. In **Tests**, run all cases, filter by suite, or rerun a single case. Tests are discovered from [tests/pside.json](tests/pside.json) in this checkout. They run in a browser with local fixtures.
3. Review the pinned service interfaces in **Dependencies**. Build the web view and the Rust targets in [pside.json](pside.json) together. A successful build includes the service schemas, documentation, source snapshot and module digests.
4. Use a disposable development chain for integration tests. Review @profiles and all its companion accounts in [network.json](network.json) before approving installation.

## Reproduce the build

Set `PSIDE_SDK` to the directory containing the matching kit’s `pside.mjs`. Choose a fresh output directory outside the checkout.

```sh
node "$PSIDE_SDK/pside.mjs" deps check .
node "$PSIDE_SDK/pside.mjs" build . --out ../profiles-build
node "$PSIDE_SDK/pside.mjs" verify ../profiles-build
```

## Source and maintenance

* [API and service documentation](docs/API.md)
* [Browser development](tools/README.md)
* [Rust service and client sources](rust)
* [App Store listing](appstore/listing.md)

Make changes and run the tests in this repository. A platform release selects a reviewed commit and package digest independently of the latest development branch.

## Psibase workspace

This repository owns the app sources and tests. Psibase pins a checkout at
`packages/user/Profiles/app`. Edit shared files here and update the pin
after testing. The `platform/` directory holds workspace-specific entry points,
tests and implementation files that depend on the host version or layout.
Paths in those files are relative to their locations in `packages/user/Profiles`.

Both runners use the same browser cases. Vitest applies `tests/pside.json` for host mocks. The workspace prepares profile and permission queries against the active plugin schema.

Run `yarn build` and `yarn test` from
`packages/user/Profiles/ui` in a configured Psibase checkout to check the
workspace integration. Use PsiDE’s Tests panel for the standalone project.
