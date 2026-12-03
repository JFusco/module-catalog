# Module catalog

This repository is the source of truth for shared module names, aliases, ownership roles and rendering requirements. Edit [the catalog](catalog/modules.json) and run `npm test`. Changes to a published release belong in a new version. The data-only package can be consumed from a tagged Git checkout with a verified file digest.

A definition identifies a source term and a stable family. Multiple terms can share a family. An alias records when a term is equivalent, conditional, a composition, or a category. Consumers must preserve those conditions. UI Design Brain supplies canonical UI patterns and CMS Field Vocabulary supplies native field and SDK rendering contracts. Each target inventory establishes which native renderings are present and which behaviors they support.

The initial catalog preserves the general definitions and alias contracts from the pinned Migrator r02 vocabulary. Its source commit and SHA-256 are recorded in the data. The package contains general naming data. Client artifacts, native item IDs and deployment receipts belong in private project storage.
