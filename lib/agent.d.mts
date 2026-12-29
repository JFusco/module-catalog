export type Role = 'module' | 'container' | 'primitive' | 'page-type' | 'platform-utility';
export type Reason = 'candidate-with-checks' | 'candidate-without-checks' | 'context-required'
  | 'composition' | 'category' | 'reference-only' | 'excluded-role' | 'unknown';

export interface Provenance {
  responseVersion: 1;
  packageVersion: string;
  catalogSha256: string;
}

export interface Definition {
  id: string;
  term: string;
  family: string;
  familyId: string;
  role: Role;
  decision: 'package' | 'standard' | 'merge' | 'context-required';
  pattern: string | null;
  purpose: string;
}

export interface Alias {
  alias: string;
  mode: 'equivalent' | 'conditional' | 'composition' | 'category';
  families: string[];
  destination: string;
  condition: string;
  sourceUrl?: string;
  relatedCondition?: { alias: string; condition: string };
}

export interface Check {
  definitionId: string;
  capabilities: string[];
  acceptance: string;
  sourceUrl: string;
}

export interface Explanation extends Provenance {
  term: string;
  normalized: string;
  reasons: Reason[];
  definitions: Definition[];
  aliases: Alias[];
  families: { family: string; familyId: string; checks: Check[] }[];
}

export function explain(term: string): Explanation;

export interface SearchResult {
  explanation: Explanation;
  matches: string[];
  matchedFields: ('term' | 'family' | 'purpose' | 'parts' | 'variants' | 'discovery')[];
  members: { id: string; term: string; role: 'module'; purpose: string; parts: string }[];
}

export interface SearchResponse extends Provenance {
  query: string;
  advisory: true;
  status: 'exact' | 'candidates' | 'needs-context' | 'no-match';
  question: string | null;
  results: SearchResult[];
}

export function search(query: string, options?: { role?: Role; limit?: number }): SearchResponse;
