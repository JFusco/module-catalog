---
status: "implemented"
executed: true
evidence: ["https://github.com/JFusco/renovate-config/actions/runs/47175788453", ".github/dependabot.yml"]
source_tool: "codex"
source: "Module Catalog Pin Courier cutover for issue #22"
topics: ["release-operations"]
digest: "97f04e3b22671b837d957975be1286e8c5548eeedcb9b0bc84a3149cc0740a98"
---

# Move version updates to Pin Courier

1. Add only JFusco/module-catalog to the existing Pin Courier App installation, then activate the repository-specific target in the shared runner.
2. Run the dedicated scan and verify that the App token and Renovate run succeed and that Renovate extracts npm and GitHub Actions dependencies.
3. Enable Dependabot alerts and security updates. Once the scan passes, set both Dependabot version-update pull request limits to zero and document how to rerun Pin Courier.
4. Verify the configuration and release gate locally and in GitHub. Merge with release suppression and confirm the npm version is still 1.0.0.
