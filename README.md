# Module catalog

This repository is the source of truth for shared module names, aliases, ownership roles and rendering requirements. Edit [the catalog](catalog/modules.json) and run `npm test`. Changes to a published release belong in a new version. Install with `npm install module-catalog`. Run `npx module-catalog lookup "store locator"` for a name, applicable family and required behaviors. Import `lookup` from `module-catalog` or read the `module-catalog/catalog` JSON export.

A definition identifies a source term and a stable family. Multiple terms can share a family. An alias records when a term is equivalent, conditional, a composition, or a category. Consumers must preserve those conditions. UI Design Brain supplies canonical UI patterns and CMS Field Vocabulary supplies native field and SDK rendering contracts. Each target inventory establishes which native renderings are present and which behaviors they support.

The initial catalog preserves the general definitions and alias contracts from the pinned Migrator r02 vocabulary. Its source commit and SHA-256 are recorded in the data. The package contains general naming data. Client artifacts, native item IDs and deployment receipts belong in private project storage.

The [context wiki](wiki/INDEX.md) records catalog decisions and release history. See [release operations](OPERATING.md) for the package checks and publisher configuration.
