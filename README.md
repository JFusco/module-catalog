# Module catalog

This repository is the source of truth for shared module names, aliases, ownership roles and rendering requirements. Edit [the catalog](catalog/modules.json) and run `npm test`. Changes to a published release belong in a new version. Install with `npm install module-catalog`. Run `npx module-catalog lookup "store locator"` for a name, applicable family and required behaviors. Import `lookup` from `module-catalog` or read the `module-catalog/catalog` JSON export.

A definition identifies a source term and a stable family. Multiple terms can share a family. An alias records when a term is equivalent, conditional, a composition, or a category. Consumers must preserve those conditions. UI Design Brain supplies canonical UI patterns and CMS Field Vocabulary supplies native field and SDK rendering contracts. Each target inventory establishes which native renderings are present and which behaviors they support.

The initial catalog preserves the general definitions and alias contracts from the pinned Migrator r02 vocabulary. Its source commit and SHA-256 are recorded in the data. The package contains general naming data. Client artifacts, native item IDs and deployment receipts belong in private project storage.

The [context wiki](wiki/INDEX.md) records catalog decisions and release history. See [release operations](OPERATING.md) for the package checks and publisher configuration.

## Checking a rendering

Use `lookup(sourceName).requiredCapabilities` for the minimum checks shared by a family. For example, a filtered listing must apply criteria to its results. Check a displayed count when present. A project can require pagination without making it a requirement for every filtered listing.

Match each key to evidence from the selected rendering. Explicit lack of support and absent evidence are different outcomes. Neither establishes support. The family’s `acceptance` describes a practical check. For a sibling term such as Utility navigation, match a name from `lookup(sourceName).families` to the `family` of the record in the exported `catalog.definitions` that carries `capabilities`, `acceptance` and `sourceUrl`. The linked source illustrates the behavior. These minimums are catalog policy. WAI tutorials and the ARIA Authoring Practices Guide provide guidance. They do not define CMS requirements.

### Selection and calculation

Treat a name match as a candidate. Check the source before adopting it. A comparison tray must let someone change the set being compared. Use UI Design Brain’s `comparison-table` for a static matrix. A native Calculator or Estimator owns validation, computation and results. If an “Estimator” marker wraps a self-contained third-party tool, record Interactive embed in the project instead. The project supplies the evidence, selection limits and calculation examples.

## Explain a module

Use `module-catalog explain "Store locator"` with the installed CLI. It returns one JSON document with the original alias, its conditions and the Location finder checks. The same query works offline in Node.

```js
import { explain } from 'module-catalog/agent';

const result = explain('Store locator');
for (const { family, checks } of result.families) {
  for (const check of checks) console.log(family, check.acceptance, check.sourceUrl);
}
```

Read every `reason` in `reasons` and keep the source label. A result can include both a definition and an alias. The family is a candidate. Check each condition against the original source, then verify the behavior in the project's rendering inventory. Alias references explain a name. Sources attached to checks illustrate a required behavior. Empty checks leave support unassessed.

For `Card listing`, inspect the source for query and filter ownership. For `Breadcrumb and share`, preserve both pieces. A reference such as `Data table` supplies guidance only. An unknown name returns `unknown` with exit status zero. Invalid input exits nonzero. Correct the input or installation before trying again. Local lookups have no network or retry loop.

`module-catalog --help` lists `explain <term>`. A missing or unknown command still prints the 1.2.2 usage line `module-catalog lookup <term> | validate`.

The synchronous agent export includes TypeScript declarations. Import the response schema from `module-catalog/explain.schema.json`. Response version 1 includes the package version and SHA-256 of the installed catalog bytes. The original `module-catalog/schema` continues to describe catalog data.

On 1.2.2, preserve the first lookup and fetch the checks for its returned families.

```js
import { lookup } from 'module-catalog';

const match = lookup('Store locator');
const checks = match.families.flatMap(family =>
  lookup(family).definitions.filter(row => row.family === family && row.acceptance)
);
```

## Compatibility

The agent interfaces are opt-in. Existing imports and `lookup` continue to work with the same catalog data through the interface releases. Stronger minimum requirements for existing families are planned for 2.0.0. Pin an exact version to control adoption. Check version and data changes separately and revalidate revision-bound evidence on upgrade. After 2.0.0, fixes will ship on the current main line only. Existing 1.x versions will remain available without backports.
