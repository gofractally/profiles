# Profile browser development

Open the repository in PsiDE and use **Build**. The browser source entry is `ui/src/main.tsx`. In **Tests**, run all 60 browser cases or rerun any individual check. These checks exercise profile editing, live queries, approvals, picture addresses and welcome privacy. They use the browser DOM and local fixtures. Deployments and live network transactions require separate integration checks.

For a strict check from a shell, set `PSIDE_SDK` to the directory containing PsiDE's `host.mjs`, `typecheck.mjs` and `sdk/` directory.

```sh
node tools/typecheck.mjs "$PSIDE_SDK"
```

## Prepared queries

The SDK prepares `ui/src/queries/*.graphql` using the checked-in client schema under `rust/`. The generated TypeScript modules and the matching PSIO JavaScript runtime are in the repository. The binary fixtures come from the plugin's wire tests. Run this command without `--check` to regenerate queries and refresh the runtime after an SDK, schema or query change.

```sh
node tools/prepare-ui.mjs "$PSIDE_SDK" --check
```
