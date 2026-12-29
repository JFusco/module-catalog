import { catalog, normalizeName } from './index.mjs';
import cues from './discovery.json' with { type: 'json' };

const roles = new Set(catalog.definitions.map(row => row.role));
const stop = new Set(('a an and are as at be by for from has have in is it its of on or our that the their them these they this to we where which who with you your').split(' '));
// These cues require a specific word form or phrase to qualify. Scoring uses the shared stems.
const cueForms = new Map([
  ['opening', /(?:^| )openings?(?: |$)/],
  ['selling', /(?:^| )sellings?(?: |$)/],
  ['staff by', /\b(?:staff (?:grouped )?by|look up (?:(?:our|the|all) )?staff)\b/],
]);

// Only retrieval uses these English word forms. Exact identities use normalizeName.
function stem(word) {
  if (word === 'news' || word === 'series' || word.length < 4) return word;
  if (!/^(cookies|movies)$/.test(word) && word.endsWith('ies') && word.length > 4) return word.slice(0, -3) + 'y';
  if (/(ch|sh|ss|x)es$/.test(word)) return word.slice(0, -2);
  if (word.endsWith('s') && !/(us|ss|is)$/.test(word)) word = word.slice(0, -1);
  if (word.length > 5 && /(ing|ed)$/.test(word)) {
    word = word.replace(/(ing|ed)$/, '').replace(/([bdgmnpt])\1$/, '$1');
  }
  return word.length > 4 && word.endsWith('e') ? word.slice(0, -1) : word;
}

function normalizeDescription(value) {
  return normalizeName(value.toLowerCase()).replace(/\be mail\b/g, 'email');
}

function tokens(value) {
  const terms = normalizeDescription(value).match(/[\p{L}\p{N}]+/gu) ?? [];
  return terms.filter(word => word.length > 1 && !stop.has(word));
}

function words(value) {
  return new Map(tokens(value).map(word => [stem(word), word]));
}

function validate(query, options) {
  if (typeof query !== 'string' || [...query].length > 256 || !/[\p{L}\p{N}]/u.test(query)) {
    throw new TypeError('Expected 1–256 characters including a letter or number');
  }
  if (!options || typeof options !== 'object' || ![Object.prototype, null].includes(Object.getPrototypeOf(options)) ||
      Reflect.ownKeys(options).some(key => key !== 'role' && key !== 'limit')) {
    throw new TypeError('Expected search options role and limit only');
  }
  const { role, limit = 3 } = { __proto__: null, ...options };
  if (role !== undefined && !roles.has(role)) throw new TypeError('Unknown search role');
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new TypeError('Expected an integer limit from 1 to 20');
  return { role, limit };
}

function eligible(row) {
  return row.role === 'module' && row.decision !== 'context-required';
}

// Each alternative must meet every group with a distinct word. Repetitions
// and high scores on incidental vocabulary cannot satisfy a missing group.
function supports(groups, terms, description, index = 0, used = new Set()) {
  if (index === groups.length) return true;
  for (const [word, form] of groups[index]) {
    if (!terms.has(word) || used.has(word) || (form && !form.test(description))) continue;
    used.add(word);
    if (supports(groups, terms, description, index + 1, used)) return true;
    used.delete(word);
  }
  return false;
}

function buildIndex() {
  const entries = new Map();
  for (const row of catalog.definitions.filter(eligible)) {
    if (!entries.has(row.familyId)) {
      const alternatives = cues[row.familyId];
      entries.set(row.familyId, {
        id: row.familyId,
        members: [],
        rules: alternatives.map(groups => groups.map(group =>
          tokens(group).map(word => [stem(word), cueForms.get(group) ?? cueForms.get(word)]))),
        fields: new Map(),
      });
    }
    const entry = entries.get(row.familyId);
    entry.members.push(row);
    for (const field of ['term', 'family', 'purpose', 'parts', 'variants', 'discovery']) {
      if (!entry.fields.has(field)) entry.fields.set(field, new Set());
      const value = field === 'discovery' ? cues[row.familyId].flat().join(' ') : row[field];
      for (const key of words(value ?? '').keys()) entry.fields.get(field).add(key);
    }
  }
  const frequency = new Map();
  for (const entry of entries.values()) {
    entry.terms = new Set([...entry.fields.values()].flatMap(set => [...set]));
    for (const term of entry.terms) frequency.set(term, (frequency.get(term) ?? 0) + 1);
  }
  const weight = key => Math.log((entries.size + 1) / (frequency.get(key) + 0.5));
  return { entries, weight };
}
let index;

function hasRole(answer, role) {
  if (!role || answer.definitions.some(d => d.role === role)) return true;
  return answer.aliases.some(alias => alias.families.every(family => {
    const rows = catalog.definitions.filter(d => d.family === family);
    return rows.length && rows.every(d => d.role === role);
  }));
}

function result(explanation, matches, members, matchedFields = []) {
  return {
    explanation, matches, matchedFields,
    members: members.map(({ id, term, role, purpose, parts }) => ({ id, term, role, purpose, parts })),
  };
}

const clarify = 'Which content and actions does this section manage independently?';
// A supported noun embedded in a different operation is a common false positive.
// This secondary guard supplements positive evidence. It cannot classify arbitrary prose.
const outsideScope = [
  /\b(checkout|shopping cart|pay by|pay online|add to cart|purchase|credit card|buy tickets?|book (?:a )?tickets?|ticketing|bookings?|reservations?|reserve|refunds?)\b/,
  /\bbook (?:a |an |your |their )?(?:place|seat|spot|slot)s?\b/,
  /\b(sign in|login|passwords?|authenticate|authentication|upload|uploads|uploaded|uploading|moderate|moderation|live chat|chatbot)\b/,
  /\b(troubleshoot|debug|brighten|repair broken|not working|restore deleted|recover deleted|export to|password|pay for|post comments?|leave comments?)\b/,
  /\b(send|blast|schedule|deliver|distribute|mail)\b.*\b(newsletters?|campaign|mailing list|subscribers)\b/,
  /\bemail (?:a|an|the|our|this|your) (?:\w+ )?(?:newsletters?|campaign)\b/,
  /\b(?:submit|publish|distribute|syndicate)\b.*\b(?:podcasts?|episodes?)\b/,
  /\b(?:podcasts?|episodes?)\b.*\b(?:missing from|syndication|distribution|listening apps?)\b/,
  /\b(book an? appointment|log in|sign up for an account|checkout|shopping basket|payment processing|take payments?|pay with|post a review|vote|quiz|poll|chat live|track my order|shipping status|wishlist|translate|analytics|send reminders?)\b/,
  /\b(ratings?|star review|comment section|post (?:their |our |a )?(?:own )?(?:comments?|reviews?)|add comments?|submit reviews?|reply to|discussion forum|appointments?|schedule a meeting|collect payments?|sell tickets?|buy a ticket|order tracking|presale)\b/,
  /\b(seo|search engine rankings?|rank higher|first page of search results on google|domain name|hosting plan|web hosting|google analytics|google rankings?|junk folder|spreadsheet export|most popular pages)\b/,
  /\b(countdown|count down|counting down|real time inventory|shipment tracking|voting|cast a vote|place an order)\b/,
];

const questions = new Map([
  ['media-object', 'Is this a single pairing or an alternating sequence of authored bands?'],
  ['image-gallery', 'Do you manage a collection of images or a single image with other content?'],
  ['news-row', 'Are these dated items in a short row, a grid of cards or a carousel?'],
  ['content-card-grid', 'Are these independently managed editorial cards or a list of links or controls?'],
  ['search-results', 'Does the section manage the full query and its states or just the list of hits?'],
  ['social-links-bar', 'Do these links open profiles or share the current article?'],
  ['detail-key-points', 'Are the points part of the article or a standalone summary card?'],
  ['quote', 'Is this one attributed quote or a group of rotating testimonials?'],
  ['dictionary', 'Are the definitions shown in context or grouped in a standalone index?'],
  ['tag-list', 'Are these labels for one item or an index of topics across many items?'],
  ['cta-wrapper', 'Is this a single inline action or part of a larger promotional section?'],
  ['link-list', 'Do these links go to headings here, a section of the site or a curated set of resources?'],
  ['form', 'Does this section manage the fields and submission or wrap a separate form?'],
  ['comparison-selector', 'Can visitors change the set being compared, or is this a fixed comparison table?'],
  ['pdf-viewer', 'Should the PDF appear on the page, or is it only linked for download?'],
  ['calculator', 'Does this section compute the result or embed an existing tool?'],
  ['modal', 'Does this section own the overlay, its trigger or the content inside it?'],
  ['interactive-map', 'Is this an interactive map or a search from a visitor’s location?'],
  ['navigation', 'Does this menu cover the site, a section or actions such as account links?'],
  ['rich-text', 'Is this the main article body or a reusable text section?'],
]);
const missing = 'No clear match. Check the full catalog or ask for the missing editing responsibility.';
const facultyLinkAudience = /\blinks? for faculty(?: (?:and )?staff)?(?= to (?:access|browse|explore|navigate|view|visit)\b)/g;

// "Faculty and staff" usually identifies an audience. Keep the pair when
// the following phrase ties them to a course or a teaching assignment.
function teachingPair(pair, offset, description) {
  if (/\b(?:program(?:me)?|degree|course|class|seminar|workshop|certificate) s $/.test(description.slice(0, offset))) return pair;
  const action = description.slice(offset + pair.length).replace(/^ (?:who|that)\b/, '').replace(/^ (?:is|are|will)\b/, '');
  if (/^ teach(?:es|ing)?\b/.test(action)) return pair;
  const subject = action.replace(/^ (?:for|of|in|on|assigned to)\b/, '');
  return subject !== action && /^ (?:(?:this|that|the|each|a|our) )?(?:academic )?(?:courses?|degrees?|program(?:me)?s?|class(?:es)?|seminars?|workshops?|certificates?)\b/.test(subject) ? pair : ' ';
}

// Distinguish a comparison ("programs like this") or other visitors' actions
// from a preference, reaction count or another link inviting exploration.
function recommendationCue(cue, offset, description) {
  const before = description.slice(0, offset);
  const after = description.slice(offset + cue.length);
  if (cue === 'also') {
    if (/^ (?:explore|browse|discover|see|visit|find|offer|view)\b/.test(after))
      return /\b(?:students|applicants|learners|visitors|people|others)(?: who .+)? $/.test(before) ? cue : ' ';
    if (/\bwould $/.test(before) && /^ like\b/.test(after))
      return /\b(?:programmes?|programs?|degrees?|courses?) (?:that )?(?:you|students|applicants|learners|visitors|people|others) would $/.test(before) ? cue : ' ';
    return cue;
  }
  if (cue === 'likes' || !/\b(?:programs?|programmes?|degrees?|courses?|options?) $/.test(before)) return ' ';
  if (/\b(?:how many|number of|count)\b/.test(before)) return ' ';
  return /^ (?:this|these|that|those|it|the current|the one)\b/.test(after) ? cue : ' ';
}

// Qualify and score each family with the same evidence. A page's parent
// establishes hierarchy. Parent resources in an audience menu do not.
function evidenceFor(family, description) {
  switch (family) {
    case 'breadcrumbs':
      return description.replace(/\bparents?\b/g, (word, offset) => {
        const following = description.slice(offset + word.length);
        if (/^ of (?:(?:a|an|the|this|that|its) )?(?:current )?(?:pages?|sections?|categor(?:y|ies)|levels?|nodes?)\b/.test(following)) return word;
        if (word === 'parents') return ' ';
        if (/^ (?:pages?|landing pages?|sections?|categor(?:y|ies)|levels?|nodes?|links?|items?)\b/.test(following)) return word;
        const preceding = description.slice(0, offset);
        if (/\b(?:page(?: s| and its)|to its) $/.test(preceding)) return word;
        return /^ *(?:$|from\b)/.test(following) && /\bto (?:the |its )?$/.test(preceding) ? word : ' ';
      });
    case 'people-listing': {
      // Separate the object of a lookup ("search for faculty") from its
      // audience ("browse openings for faculty"), regardless of the topic.
      return description
        .replace(facultyLinkAudience, ' ')
        .replace(/\bfor (?:(?:the|our|its|their) )?(?:faculty(?: (?:and )?staff)?|staff(?: (?:and )?faculty)?)\b/g,
          (phrase, offset) => /\b(?:search|searches|searching|look|looking|profiles?|directory) $/.test(description.slice(0, offset)) ? phrase : ' ')
        .replace(/\b(?:(?:popular|recent|top|trending) search(?:es)?|searches(?= *$))\b/g, ' ')
        .replace(/\bfaculty\b/g, (word, offset) => {
          const preceding = description.slice(0, offset).replace(/\b(?:the|our|its|their) $/, '');
          if (/\b(?:by|from) $/.test(preceding)) return ' ';
          const following = description.slice(offset + word.length);
          return /^(?: *$| (?:(?:and|or) staff|by|in|at|from|with|who|members?|staff|directory|profiles?|near|named|teaching)\b)/.test(following) ? word : ' ';
        });
    }
    case 'faculty-row':
      return description.replace(facultyLinkAudience, ' ')
        .replace(/\b(?:faculty (?:and )?staff|staff (?:and )?faculty)\b/g, teachingPair);
    case 'related-programs':
      return description.replace(/\b(?:also|likes?)\b/g, recommendationCue);
    default:
      return description;
  }
}

export function discover(query, options, explain) {
  const { role, limit } = validate(query, options);
  const original = explain(query);
  const { responseVersion, packageVersion, catalogSha256 } = original;
  const response = (status, results, question) => ({
    responseVersion, packageVersion, catalogSha256, query, advisory: true, status, question, results,
  });
  // An exact label is authoritative even if conditional, excluded or filtered out.
  if (original.definitions.length || original.aliases.length) {
    if (!hasRole(original, role)) return response('no-match', [], missing);
    const members = catalog.definitions.filter(row => eligible(row) && (!role || row.role === role) &&
      original.families.some(f => f.familyId === row.familyId));
    const uncertain = !members.length || original.families.length !== 1 ||
      (!role && original.reasons.includes('excluded-role')) ||
      original.aliases.some(a => a.mode !== 'equivalent') || original.reasons.includes('context-required');
    return response(uncertain ? 'needs-context' : 'exact', [result(original, [], members)], uncertain ? clarify : null);
  }
  if (role && role !== 'module') return response('no-match', [], missing);

  // Example tasks in a checklist do not grant the checklist their operations.
  const normalized = normalizeDescription(query);
  const taskExamples = /\b(tasks?|to dos?|checklist)\s*\([^()]*,[^()]*\)/g;
  const description = normalized.replace(taskExamples, (_, marker) => marker.startsWith('to ') ? 'tasks ' : `${marker} `)
    .replace(/\b(?:no|without|not(?! yet| started| completed| work\b| working| showing)|instead of|rather than)\b[^.,;!?]*?(?=\bbut\b|[.,;!?]|$)/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ');
  const repair = /\b(fix|broken|crash|crashing|do(?:es)?(?:n t| not) work|(?:is|are)n t (?:working|showing)|not showing|fails to load|freezes)\b/.test(description);
  const editing = /\b(replace|replacing|edit|editing|rewrite|reword|update|swap|rename)\b/.test(description);
  if ((repair && !editing) || outsideScope.some(pattern => pattern.test(description))) return response('no-match', [], missing);
  const terms = words(description);
  const { entries, weight } = index ??= buildIndex();
  const hits = [];
  for (const entry of entries.values()) {
    const scoped = evidenceFor(entry.id, description);
    const evidence = scoped === description ? terms : words(scoped);
    if (!entry.rules.some(rule => supports(rule, evidence, scoped))) continue;
    const keys = [...evidence.keys()].filter(key => entry.terms.has(key));
    const score = keys.reduce((total, key) => total + weight(key), 0);
    hits.push({ entry, score, matches: keys.map(k => evidence.get(k)) });
  }
  hits.sort((a, b) => b.score - a.score || (a.entry.id < b.entry.id ? -1 : a.entry.id > b.entry.id ? 1 : 0));
  if (!hits.length) return response('no-match', [], missing);
  const results = hits.slice(0, limit).map(({ entry, matches }) =>
    result(explain(entry.members[0].family), matches, entry.members,
      [...entry.fields].filter(([, keys]) => matches.some(word => keys.has(stem(word)))).map(([field]) => field)));
  if (hits.length === 1) {
    const question = questions.get(hits[0].entry.id);
    return question ? response('needs-context', results, question) : response('candidates', results, null);
  }
  return response('needs-context', results, clarify);
}
