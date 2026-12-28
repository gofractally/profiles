# Profile

Your name and a few words about you, as other accounts see them.

The service stores public profiles. Avatars are served through Sites. Use test accounts for upload and removal checks.

## Work in PsiDE

1. In **Open from GitHub**, choose **gofractally/profiles** on `main` or open this directory. Use the SDK version in [pside.lock](pside.lock).
2. Choose **Tests** → **Run all** or run `psidk test .` from this checkout. Both runners use [tests/suite.json](tests/suite.json) and local fixtures. Use `psidk test . --list` for exact names to pass to `--suite` or `--case`.
3. Review the pinned service interfaces in **Dependencies**. Build the web view and the Rust targets in [app.toml](app.toml) together. A successful build includes the service schemas, documentation, source snapshot and module digests.
4. Use a disposable development chain for integration tests. Review @profiles and all its companion accounts in [network.json](network.json) before approving installation.

## Reproduce the build

Install the [PsiSDK](https://github.com/gofractally/psisdk) matching [pside.lock](pside.lock) and put `psidk` on your PATH. Choose a fresh output directory outside the checkout.

```sh
psidk deps check .
psidk build . --profile release --out ../profiles-build
psidk verify ../profiles-build
```

## Source and maintenance

* [API and service documentation](docs/API.md)
* [Browser development](tools/README.md)
* [Rust service and client sources](rust)
* [App Store listing](appstore/listing.md)

Make changes and run the tests in this repository. A platform release selects a reviewed commit and package digest independently of the latest development branch.
