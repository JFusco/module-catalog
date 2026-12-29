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

Read every entry in `reasons` and keep the source label. A result can include both a definition and an alias. The family is a candidate. Check each condition against the original source, then verify the behavior in the project's rendering inventory. Alias references explain a name. Sources attached to checks illustrate a required behavior. Empty checks leave support unassessed.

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

## Moving to 2.0

Four existing families now require evidence. Names, patterns, alias conditions and the catalog schema stay the same. A name with no recorded evidence can move from unassessed to unknown. Consumers can keep an exact 1.x pin until ready. Review broad ranges and unpinned installs before upgrading. Future fixes ship from main only, without 1.x backports.

Record the installed version and catalog digest. Rebuild discovery, inventory and dependent artifacts when their inputs change. Keep old decisions separately. Review each new digest against the original evidence before relying on it. Reverting a consumer requires the matching pin, lockfile and artifacts.

| Family | Example that passes | Example that fails |
|---|---|---|
| [Accordion](https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/accordion) | After reordering, each feature, FAQ, general section or reference opens its own content. A single disclosure reveals its own section. | An FAQ opens the previous answer or ignores configured expansion. |
| [Tabs](https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/tabs) | Switch and return after reordering tabbed content, horizontal tabs or vertical tabs. Each label still selects its panel and the configured default loads first. | A label selects the panel that used to occupy its position. |
| [Breadcrumbs](https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/breadcrumb) | Pages with the same title in different branches show their own ancestor order and links under the configured visibility and depth. | One ancestor links into the other branch. |
| [Language selector](https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/language-navigation) | A choice opens its corresponding translation or follows the configured missing-translation policy. A site or region switch reaches its own destination. | Every choice sends visitors to the same unrelated landing page. |

Use representative test content when a second branch, a translated page or reorderable panels are unavailable. Keep support unknown until the checks can be verified.

These examples use Adobe Core Components as precedents. [USWDS language guidance](https://designsystem.digital.gov/components/language-selector/) also addresses sites with incomplete translations. The project defines which destinations and fallback behavior it offers. The checks are catalog policy. Assess applicable accessibility requirements separately.

## Work offline with a description

When you know the editing task but lack a label, inspect the installed definitions. Compare purpose, parts and variants with the source. Keep the original label and any competing interpretations. For example, a page displaying an annual report inline may need PDF viewer. A download link alone is insufficient.

```js
import { catalog } from 'module-catalog';
import { explain } from 'module-catalog/agent';

const candidates = catalog.definitions.filter(row => row.role === 'module' && row.term.includes('PDF'));
for (const row of candidates) console.log(row.term, row.purpose, row.parts, row.variants);
const viewer = explain('PDF viewer');
console.log(viewer.families[0].checks);
```

Use `explain` to check a known label. Compare the digest against the actual installed bytes. Inspect the supplied check and source before gathering project-specific evidence. The example below uses synthetic evidence. Keep actual evidence in private storage.

```js
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { explain } from 'module-catalog/agent';

const result = explain('Breadcrumbs');
const bytes = readFileSync(new URL(import.meta.resolve('module-catalog/catalog')));
if (createHash('sha256').update(bytes).digest('hex') !== result.catalogSha256) {
  throw new Error('Check the installed catalog and rerun after correcting it');
}
const [contract] = result.families[0].checks;
console.log(contract.definitionId, contract.acceptance, contract.sourceUrl);

function evidenceStatus(keys, evidence) {
  if (!keys.length) return 'unassessed';
  if (keys.some(key => evidence[key] === 'missing')) return 'missing';
  return keys.every(key => evidence[key] === 'supported') ? 'supported' : 'unknown';
}
const evidence = { 'breadcrumb-ancestor-order': 'supported' };
console.log(evidenceStatus(contract.capabilities, evidence)); // unknown
evidence['breadcrumb-destinations'] = 'missing';
console.log(evidenceStatus(contract.capabilities, evidence)); // missing
```

Stop on a digest mismatch, an unknown label, a competing owner or an unmet condition. Ask for the missing source evidence. For `Embedded calculator`, keep the original condition and alias reference. Interactive embed has no shared practical test, so support remains unassessed. A supported behavior alone never approves a rendering. Repeat a local assessment only after correcting the input, installation or evidence.

## Interpret equivalent names

The following examples illustrate the shared condition about matching source composition. Check who edits the content and how the parts behave. Keep every original condition, including when a definition shares the same label.

| Source label | Matching example | Near miss |
|---|---|---|
| Meet our team | A collection of people with names and details | A single executive biography |
| News publications | A listing of dated publication cards | A single press release |
| Explore | Topic navigation with related summaries | A button reading “Explore” |
| Related insights carousel | Related insight cards with traversal controls | Fixed related links |
| Build links callout | An editorial panel emphasizing a set of next steps | A site-wide navigation menu |
| Generic callout | A focused message inside an article | A system error alert |
| Rich text callout | A highlighted editorial note with formatted text | Ordinary article paragraphs |
| Search results module | A query owner handling results, empty and failed states | A single search result card |
| Generic text cards | A text-first grid of related entries | One text card |
| Image cards | A grid of image-led content cards | A decorative image |
| About author module | An author biography attached to an article | A byline alone |
| Startup dictionary | Linked terms with contextual definitions | A directory of startup companies |

`Callout box` retains “As Summary box.” Its related condition requires editorial key facts. A UI-first resolver can legitimately map the separate label `Callout` to Alert. Preserve that answer beside the catalog explanation and check the source before proposing an owner.

## Search by editing purpose

Use `module-catalog search "Find a nearby store by postcode"` or call
`search(description, { limit: 3 })` from `module-catalog/agent`. It reads
only installed files. The English description must contain a letter or
number and be at most 256 Unicode code points. The optional `--limit`
accepts 1 through 20 and defaults to three. The optional `--role` filters
exact labels. Descriptive discovery covers independent module candidates
only. A different role restricts discovery to exact labels of that role.

Pass a known label on its own to use exact lookup, or pass it to `explain`.
A sentence containing the label is treated as a description and can return
`no-match`.

- **exact** preserves a known name and its conditions. Check any alias
  condition against the original source before using it.
- **candidates** offers an advisory family. Compare the grouped `members`
  with the actual editing job. For a repair inquiry, inspect Contact form
  even if another Form member mentions email.
- **needs-context** asks for evidence. An exact conditional, excluded or
  composite label retains its explanation. A small limit can hide alternatives.
- **no-match** returns an empty list. Ask what the section owns or inspect
  the full catalog once. Repeating the query cannot establish support.

The original request is in `query`. The matched words in `matches` are
retrieval clues. `matchedFields` lists the fields contributing those words,
including `discovery` for the supplemental wording. For a known label, `explanation` preserves the original
input, including potentially conflicting roles. For a description it
explains the proposed family. Only eligible module definitions appear in
`members`. Confirm the specific term with `explain` and check project
evidence separately. No search outcome grants ownership or approval.

The separate [discovery vocabulary](lib/discovery.json) uses stable family IDs.
Each alternative requires a distinct word from every group. Across the eligible
families, rarer matches count more. This conservative heuristic can miss valid
paraphrases or surface unrelated jobs. Its wording never creates an alias or
a requirement. For example, a request to reserve tickets may mention upcoming
events but requires an operation outside an event list.

Register the installed `module-catalog/explain.schema.json` with your local
JSON Schema 2020-12 validator before compiling
`module-catalog/search.schema.json`. The latter references the former by
its schema ID. All references can be resolved offline.
