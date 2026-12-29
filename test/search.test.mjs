import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import Ajv from 'ajv/dist/2020.js';
import { catalog, lookup } from 'module-catalog';
import { search, explain } from 'module-catalog/agent';
import pilot from './fixtures/search-pilot.json' with { type: 'json' };
import hints from '../lib/discovery.json' with { type: 'json' };
import answerSchema from 'module-catalog/explain.schema.json' with { type: 'json' };
import schema from 'module-catalog/search.schema.json' with { type: 'json' };

const validate = new Ajv({ strict: true }).addSchema(answerSchema).compile(schema);
const eligible = d => d.role === 'module' && d.decision !== 'context-required';
const definitions = catalog.definitions.filter(eligible);
function check(query, options) {
  const answer = search(query, options);
  assert.ok(validate(answer), JSON.stringify(validate.errors));
  assert.equal(answer.query, query);
  assert.equal(answer.advisory, true);
  assert.equal(answer.catalogSha256, explain(query).catalogSha256);
  for (const { explanation, members } of answer.results) {
    assert.deepEqual(explanation, explain(explanation.term));
    for (const { id, term, role, purpose, parts } of members) {
      const record = definitions.find(d => d.id === id);
      assert.ok(record);
      assert.ok(explanation.families.some(f => f.family === record.family));
      assert.deepEqual([term, role, purpose, parts], [record.term, record.role, record.purpose, record.parts]);
    }
  }
  return answer;
}

test('discovery metadata covers eligible families without changing identity or requirements', () => {
  const bytes = readFileSync(new URL('../catalog/modules.json', import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '924a8f650d2e888667e571bcf0344dd68cfaebc0f17d860b4608128da923e72e');
  assert.deepEqual(new Set(Object.keys(hints)), new Set(definitions.map(d => d.familyId)));
  for (const [id, rules] of Object.entries(hints)) {
    assert.ok(rules.length, id);
    for (const rule of rules) {
      assert.ok(rule.length >= 2 && rule.every(group => group.trim()), id);
    }
    const { family } = definitions.find(d => d.familyId === id);
    assert.deepEqual(explain(family).families.map(f => f.familyId), [id]);
  }
  assert.deepEqual(lookup('show photos in an album').families, []);
});

test('known names and aliases keep their original evidence, conditions and role boundaries', () => {
  for (const term of [...catalog.definitions.map(d => d.term), ...catalog.aliases.map(a => a.alias)]) {
    const r = check(term, { limit: 1 });
    assert.equal(r.results.length, 1, term);
    assert.deepEqual(r.results[0].explanation, explain(term));
    assert.deepEqual(r.results[0].matches, []);
  }
  for (const term of ['Side form', 'S-Curve', 'Data table', 'Breadcrumb and share', 'Result card', 'Globals']) {
    assert.equal(check(term).status, 'needs-context', term);
  }
  for (const term of ['Modal', 'Card', 'Quote']) {
    const original = explain(term);
    const expected = definitions.filter(d => d.familyId === original.families[0].familyId).map(d => d.id);
    assert.ok(expected.length, term);
    for (const options of [undefined, { limit: 1 }]) {
      const r = check(term, options);
      assert.equal(r.status, 'needs-context', term);
      assert.ok(r.question, term);
      assert.equal(r.results.length, 1, term);
      assert.deepEqual(r.results[0].explanation, original);
      assert.deepEqual(r.results[0].members.map(m => m.id), expected);
    }
    assert.equal(check(term, { role: 'module' }).status, 'exact', term);
  }
  assert.equal(check('Callout box').results[0].explanation.aliases[0].relatedCondition.alias, 'Summary box');
  assert.equal(check('Contact card', { role: 'module' }).status, 'exact');
  assert.equal(check('Result card', { role: 'module' }).status, 'no-match');
  assert.equal(check('Result card', { role: 'primitive' }).results[0].members.length, 0);
  for (const term of ['Side form', 'Data table', 'Card listing', 'Build module']) {
    const a = check(term, { role: 'module' });
    assert.ok(a.results.every(row => !row.members.length));
  }
});

test('conversational descriptions retrieve matching families and preserve related definitions', () => {
  for (const [query, id] of [
    ['Where is the nearest store to my postcode?', 'location-finder'],
    ['Let readers open questions to reveal answers', 'faq-accordion'],
    ['Let visitors expand our FAQs', 'faq-accordion'],
    ['Rotate through customer endorsements with arrows', 'testimonial-carousel'],
    ['Let readers drag a divider between two photographs to compare images', 'image-comparison'],
    ['List upcoming workshops with their venue and date', 'event-listing'],
    ['List upcoming events without ticketing', 'event-listing'],
    ['Browse job openings by department', 'job-listing'],
    ['Browse openings by department', 'job-listing'],
    ['Three key selling points in a row', 'feature-card-row'],
    ['Filter the product list by category with a reset button', 'filtered-listing'],
    ['Show headline numbers with a caption for each', 'stat-card-row'],
    ['Choose a size and check whether it is in stock', 'product-variant-selector'],
    ['Let shoppers choose between sizes and see which are sold out', 'product-variant-selector'],
    ['Accept or decline tracking under the privacy policy', 'cookie-banner'],
    ['Let visitors send a repair inquiry with their email', 'contact-form'],
    ['Show readers how to move between the main menu dropdowns', 'primary-navigation'],
    ['Which instructors teach the course?', 'faculty-row'],
    ['Collect email addresses to join a mailing list', 'newsletter-signup'],
    ['Collect e-mail addresses to join a mailing list', 'newsletter-signup'],
    ["Show on-site search results for a visitor's query", 'search-results'],
    ['List apartments with their address and price', 'property-card-list'],
    ['Let listeners listen to our weekly podcast episode on this page', 'podcast-player'],
    ['Let visitors play the podcast episode inline', 'podcast-player'],
    ['Switch between groups of staff using buttons. No search box or filters.', 'people-tab-list'],
    ['Tasks (upload ID, provide references) show done or started so I can resume', 'task-list'],
    ['To-do (upload ID, provide references) with progress', 'task-list'],
    ['Allow or refuse cookies on a first visit', 'cookie-banner'],
    ['Display the annual report PDF inline', 'pdf-viewer'],
    ['Show our PDF inline on the page', 'pdf-viewer'],
    ['Show our PDFs inline on the page', 'pdf-viewer'],
    ['Use a visitor input and a formula to calculate a loan estimate', 'calculator'],
    ['Let people pick products for a side by side comparison', 'comparison-selector'],
    ['Return to the beginning of this page with a floating arrow', 'back-to-top'],
    ['Number the steps and give each a heading and explanation', 'process-list'],
  ]) {
    const { results } = check(query);
    assert.ok(results.length > 0 && results.length <= 3, query);
    const index = results.findIndex(r => r.members.some(d => d.id === id));
    assert.ok(index >= 0, query);
    const hit = results[index];
    assert.ok(hit.matches.length >= 2);
    assert.ok(hit.matchedFields.length > 0);
    assert.deepEqual(hit.members.map(m => m.id), definitions.filter(d =>
      d.familyId === hit.explanation.families[0].familyId).map(d => d.id));
  }
  const branded = check('Link to our YouTube channel');
  const lowercase = check('Link to our youtube channel');
  assert.ok(lowercase.results.some(r => r.members.some(m => m.id === 'social-links-bar')));
  assert.equal(branded.status, lowercase.status);
  assert.deepEqual(branded.results, lowercase.results);

  const checklist = check('Checklist with progress').results.find(r => r.members.some(m => m.id === 'task-list'));
  const withExamples = check('Checklist (upload ID, provide references) with progress').results
    .find(r => r.members.some(m => m.id === 'task-list'));
  assert.ok(checklist && withExamples);
  assert.deepEqual(withExamples.matches, ['checklist', 'progress']);
  assert.deepEqual(withExamples.matches, checklist.matches);
  assert.deepEqual(withExamples.matchedFields, checklist.matchedFields);
});

test('insufficient evidence returns nothing even for incidental word overlap', () => {
  for (const query of [
    'the and it to our with', 'title page text article', 'event event event',
    'Each department opens in its own tab', 'Sell our products online across Europe',
    'A pending checklist (upload ID, provide references) and another checklist',
    'A pending checklist and another checklist',
    'Get our blog onto the first page of search results on Google',
    'Build a list of our services on the home page', 'The photos in the gallery do not work',
    'The tabs do not work when I click them', "The tabs don't work when I click them",
    'The photos in our gallery aren’t showing', "The photos in our gallery aren't working",
    'Our podcast episode is missing from listening apps', 'Submit podcast episodes to a directory',
    'Submit our podcast to listening apps', 'Our podcast is missing from listening apps',
    'A gallery of photos that is not working', 'List events by date and sell tickets online',
    'Let visitors post their own comments under a list of blog posts',
    'What hosting plan is best for a library of videos?', 'Translate a whole site into Spanish',
    'Which shipment tracking number did I receive?', 'A cart where shoppers can change quantities',
    'Reserve a seat for an upcoming event', 'Upload my photos and share the whole gallery',
    'Let visitors book a place on an upcoming workshop',
    'Countdown in days to our conference', 'Filter a list of concerts and buy tickets',
    'I want to log in to my account', 'A live chat widget hosted by another provider',
    'Fix the image gallery thumbnails', 'Rate a product and write a review',
    'Collect payment by credit card for an online course', 'Send reminders for upcoming bookings',
    'A spreadsheet export of the people who filled in our form', 'Give the user a QR code',
    'Send this newsletter to our mailing list by email', 'Email a newsletter to all our members',
    'Send a campaign to all newsletter subscribers', 'Mail the newsletter to our email list',
    'A photo gallery (upload, share, rate)', 'Display upcoming events and sell tickets at checkout',
    'A quiz with automatic scoring and feedback', 'Schedule an appointment with a hairdresser',
    'List upcoming events without a map but let visitors buy tickets', 'A gallery of photos that does not work',
    'Send newsletters to everyone who signed up', 'Submit our podcast episode to listening apps',
    'Email the newsletter to people who signed up',
    'Get our website onto the first page of search results on Google', 'Book tickets for upcoming events',
  ]) {
    const r = check(query);
    assert.equal(r.status, 'no-match', query);
    assert.deepEqual(r.results, []);
    assert.ok(r.question);
  }
  for (const [query, unrelatedFamily] of [
    ['Show a heading and a paragraph', 'accordion'],
    ['Write a summary for each module', 'module-descriptions'],
    ['Show three cards on the home page', 'property-card-list'],
    ['Build a list of team members with photos', 'property-card-list'],
    ['Let editors add and remove items from the list', 'comparison-selector'],
    ['A list of our leadership team with photos', 'insights-listing'],
  ]) {
    const r = check(query);
    assert.ok(['no-match', 'needs-context'].includes(r.status), query);
    assert.ok(r.results.every(result => result.explanation.families.every(f => f.familyId !== unrelatedFamily)), query);
  }
});

test('audience links and topic words do not establish an editing purpose', () => {
  const facultyLink = 'Add a link for faculty to browse academic programs';
  const jobSearch = 'Search faculty jobs by department';
  const jobSearchForFaculty = 'Search jobs for faculty by department';
  const jobsByDepartmentForFaculty = 'Search jobs by department for faculty';
  const openingsForFaculty = 'Browse openings by department for faculty';
  const jobsByLocation = 'Search jobs by location for faculty';
  const publicationsByYear = 'Browse publications by year for faculty';
  const publicationsForFaculty = 'Browse publications for our faculty';
  const facultyPublications = ['Browse publications by our faculty', 'Browse faculty and student publications'];
  for (const [family, weak, supported] of [
    ['Related programs',
      [
        'Explore programs', 'Explore degrees and programs', 'I would like to explore programs by location',
        'Also explore courses', 'I would like this program updated', 'I would also like this program updated',
        'Show the number of likes on this program', 'Show how many students in this program like it',
        'Show how many students in this course like it', 'Show how many students in this academic program like it',
      ],
      [
        'Show similar degrees', 'Let prospective students explore programs like this degree',
        'Suggest alternative courses', 'Programs you may also be interested in',
        'Students also viewed these degrees', 'You may also like these programs',
        'Show programs like this degree', 'Explore programs like the one you selected',
        'Show courses like this one', 'Programs that may also interest you', 'Students also applied to these degrees',
        'Students also view these degrees', 'Programs you would also like', 'Show programs students would also like',
        'Students who viewed this program also view these degrees',
        'Students who viewed this program also explore these degrees',
        'Students who viewed this program also browse these degrees',
      ]],
    ['Breadcrumbs',
      [
        'Current students and parents', 'Home Parents', 'Current students Parent resources',
        'Link to parent resources from the home page',
      ],
      [
        'Show the parent page above the current page', 'Show the hierarchy of this page',
        'Show the parent of the current page', 'Link back to the parent of the current page',
        'Link to the parent page from the current page', 'Link each level to its parent',
        'Show the current page and its parent', "Link back to the current page's parent",
        'Show the current page and its parent in the header',
      ]],
    ['Faculty row',
      ['Faculty and staff Academic ceremonies', 'Faculty & Staff Academic programs', 'Academic faculty', 'Promote a workshop that teaches budgeting', facultyLink],
      [
        'Faculty teaching this course', 'Show the instructors for the degree', 'Faculty and staff teaching the course',
        'Show the faculty and staff who teach this seminar', 'Show faculty and staff teaching this workshop',
        'Show the faculty and staff for this program', 'Show the faculty and staff who are teaching this seminar',
        'Show the faculty and staff for this academic program', 'Show the faculty and staff assigned to this program',
        'Show the faculty and staff who are assigned to this program',
        'Show this program’s faculty and staff with names and headshots',
      ]],
    ['People listing',
      [
        'Popular searches Faculty staff programs', 'Staff searches', 'Staff offices', 'Popular search Staff',
        'Filter programs by faculty', 'Browse faculty publications', 'Search faculty research by topic', jobSearch, facultyLink,
        ...facultyPublications, jobSearchForFaculty, jobsByDepartmentForFaculty, publicationsForFaculty,
        jobsByLocation, publicationsByYear, 'List best practices for our team',
        openingsForFaculty, 'Add a link to browse resources for faculty',
        'Add a link to browse resources for faculty and staff',
      ],
      [
        'Find faculty by department', 'Browse faculty profiles', 'Faculty and staff directory', 'Search staff by name',
        'A visitor searches staff by name', 'A visitor searches for people by name',
        'List staff by practice', 'List staff by specialty',
        'Search for faculty by department', 'Search for faculty and staff by name', 'Find profiles for faculty', 'Look up staff by office', 'Look up staff by specialty',
        'Show staff by practice', 'Show staff by specialty',
        'Show all staff by specialty', 'Look up all staff by office', 'Show staff grouped by specialty',
        'Look up staff in the London office', 'Group staff by specialty', 'Group staff by office', 'Group staff by practice',
      ]],
    ['Job listing', [], [jobSearch, jobSearchForFaculty, jobsByDepartmentForFaculty, jobsByLocation, openingsForFaculty]],
    ['Publication listing', [], [...facultyPublications, publicationsForFaculty, publicationsByYear]],
  ]) {
    const suggests = query => check(query, { limit: 20 }).results.some(r => r.explanation.term === family);
    for (const query of weak) assert.equal(suggests(query), false, query);
    for (const query of supported) assert.equal(suggests(query), true, query);
  }
  for (const [family, queries] of [
    ['Job listing', [jobsByDepartmentForFaculty, jobsByLocation, openingsForFaculty]],
    ['Publication listing', [publicationsForFaculty, publicationsByYear]],
    ['Breadcrumbs', ['Link the current page to its parent and grandparent', 'Show the current page and its parent as links', "Link to the current page's parent and grandparent"]],
  ]) {
    for (const query of queries) assert.equal(check(query, { limit: 1 }).results[0]?.explanation.term, family, query);
  }
});

test('limits never turn competing jobs into a single unqualified suggestion', () => {
  const query = 'A menu with dropdown links and a list of nearby stores by postcode';
  const all = check(query);
  const first = check(query, { limit: 1 });
  assert.equal(all.status, 'needs-context');
  assert.equal(first.status, all.status);
  assert.ok(first.question);
  assert.deepEqual(first.results, all.results.slice(0, 1));
  assert.ok(all.results.length > 1);
  const news = check('Show our latest news cards on the homepage');
  assert.equal(news.status, 'needs-context');
  assert.match(news.question, /row.*grid.*carousel/);
  assert.equal(check('Text beside a picture').status, 'needs-context');
  assert.equal(check('A hosted widget for visitors').results[0].explanation.term, 'Interactive embed');
  for (const [query, family, question] of [
    ['Compare our three plans side by side in a table', 'comparison-selector', /change the set.*fixed comparison table/],
    ['A button to open the PDF brochure', 'pdf-viewer', /on the page.*linked for download/],
  ]) {
    const r = check(query);
    assert.equal(r.status, 'needs-context', query);
    assert.match(r.question, question);
    assert.equal(r.results.length, 1, query);
    assert.deepEqual(r.results[0].explanation.families.map(f => f.familyId), [family]);
  }
});

test('invalid requests fail locally and results are deterministic independent copies', t => {
  for (const name of ['fetch', 'setTimeout']) t.mock.method(globalThis, name, () => assert.fail(name));
  for (const q of ['', [], false, null, '---', '  ', 'a'.repeat(257)]) assert.throws(() => search(q), TypeError);
  assert.equal(check('𐐀'.repeat(256)).results.length, 0);
  for (const opts of [null, false, [], new Date(), { limit: 0 }, { limit: 21 }, { limit: '1' },
    { limit: 1.5 }, { role: 'owner' }, { retry: true }, { [Symbol()]: 'x' }]) {
    assert.throws(() => search('Store locator', opts), TypeError);
  }
  const query = 'Find a nearby store by zip';
  const answer = check(query);
  const copy = structuredClone(answer);
  answer.results[0].members[0].term = 'changed';
  answer.results[0].matches.pop();
  answer.results[0].explanation.families.length = 0;
  assert.deepEqual(check(query), copy);
});

// These synthetic cases are a fixed regression set, not an unseen evaluation.
test('the original pilot retrieves the intended sibling or abstains as appropriate', () => {
  assert.equal(pilot.length, 40);
  for (const { query, family, ids, abstain } of pilot) {
    const { status, results } = check(query);
    if (abstain === 'empty') {
      assert.deepEqual(results, [], query);
      assert.equal(status, 'no-match', query);
    } else if (abstain === 'clarify') {
      assert.ok(['no-match', 'needs-context'].includes(status), query);
    } else {
      assert.ok(results.slice(0, 3).some(r =>
        r.explanation.families.some(f => f.family === family) &&
        r.members.some(row => ids.includes(row.id))), query);
    }
  }
});
