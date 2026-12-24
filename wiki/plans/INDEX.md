# Plan ledger

Executed-plan bodies are archived beside this file. Every historical candidate remains represented here after audit, including candidates that were not implemented or were outside this repository.

| Date | Plan | Status | Evidence | Topics |
| --- | --- | --- | --- | --- |
| 2026-12-03 | [Establish the shared module catalog](./2026-12-03-establish-the-shared-module-catalog-adc00f077f.md) | implemented | catalog/modules.json, test/catalog.test.mjs and scripts/verify-packed-consumer.mjs | module-identities <!-- plan:adc00f077ff0ee013588ea9b087e5119955b80bff56bbc65a8a02825f0ec1b35 --> |
| 2026-12-03 | [Replay existing Module Catalog releases](./2026-12-03-replay-existing-module-catalog-releases-126e9adfba.md) | implemented | https://github.com/JFusco/module-catalog/issues/12; test/published-release.test.mjs | release-operations <!-- plan:126e9adfba9aaa50699855575a40340ce4501f1532af88d271b1d7d365eeb460 --> |
| 2026-12-03 | [Move version updates to Pin Courier](./2026-12-03-move-version-updates-to-pin-courier-97f04e3b22.md) | implemented | https://github.com/JFusco/renovate-config/actions/runs/47175788453; .github/dependabot.yml | release-operations <!-- plan:97f04e3b22671b837d957975be1286e8c5548eeedcb9b0bc84a3149cc0740a98 --> |
| 2026-12-03 | [Prevent conflicting wiki reconciliation PRs](./2026-12-03-prevent-conflicting-wiki-reconciliation-prs-f5530fe0be.md) | implemented | .github/workflows/wiki-sync.yml and JFusco/module-catalog#25 | release-operations <!-- plan:f5530fe0beb17a708ae159c6efcbf7aac3b34de0f5c397d0c1db9e44b6aadf5f --> |
| 2026-12-13 | [Verify behavior across existing module families](./2026-12-13-verify-behavior-across-existing-module-families-418a787c56.md) | implemented | catalog/modules.json and test/catalog.test.mjs | module-identities <!-- plan:418a787c566963776df86ec2fb17cc84ea1ff2df5ac5e7ef45158b1cd8733876 --> |
| 2026-12-13 | [Distinguish interactive selection and calculation](./2026-12-13-distinguish-interactive-selection-and-calculation-bc16814aab.md) | implemented | catalog/modules.json and test/catalog.test.mjs | module-identities <!-- plan:bc16814aabb7d3d7fbc234037166c31f38984294514b26f8ad3681851e48223d --> |
| 2026-12-13 | [Check quotes, search outcomes and grouped metrics](./2026-12-13-check-quotes-search-outcomes-and-grouped-metrics-ff9307c21b.md) | implemented | catalog/modules.json and test/catalog.test.mjs | module-identities <!-- plan:ff9307c21b2d93a9e8f69859f132854c20658d1b8f6d79a646d79c26ce94709b --> |
| 2026-12-14 | [Coordinate npm releases with automated merges](./2026-12-14-coordinate-npm-releases-with-automated-merges-39b8054f71.md) | implemented | scripts/release/coordinate.cjs and scripts/release/contract-v1.mjs | release-operations <!-- plan:39b8054f710f316d4faa923ac39757635e37a5f48b226b30e78e0af439829513 --> |
| 2026-12-14 | [Wait for delayed npm provenance](./2026-12-14-wait-for-delayed-npm-provenance-a98051d164.md) | implemented | scripts/release/wait-for-attestation.cjs | release-operations <!-- plan:a98051d164e02af50cff497bd9279654c17f8a9fa060334c44889c6cc8255b31 --> |
| 2026-12-24 | [Keep Graphify publishing in GitHub](./2026-12-24-keep-graphify-publishing-in-github-ba4c095a67.md) | implemented | test/graphify-policy.test.mjs | release-operations <!-- plan:ba4c095a67b4ccc59e0f2d2528deb7e7e54c21c821cbe1129eebce9d02a539b5 --> |
<!-- wiki-plan-rows -->
