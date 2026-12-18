// Case studies. The list starts empty and nothing renders while it is empty: no section, no page, no link.
//
// The rules, which match "Add a genuine client quote" in the README:
//   1. Every case study describes real work. Never invent, merge or round up an engagement or a result.
//   2. The client, and any intermediary the work ran through, approves the exact text in writing before it
//      goes live. Record the date of that approval in approvedOn and file the email.
//   3. Describe the client without naming it unless the approval says the name may be used:
//      "Clinical-stage biotech, EU" tells the reader enough.
//   4. Each result is a fact the client would confirm. Give the measure and the period. No prices, no fees.
//   5. If approval is withdrawn, remove the entry the same day.
//
// To publish one: add an entry to the array below, run npm run qa and npm run build. The case study then shows
// on the home page, on its service page and at /work/<slug>.
export type ServiceKey = 'supply-chain-consultancy' | 'project-management' | 'optimised-operations';

export interface CaseStudy {
  /** Address of the page: /work/<slug>. */
  slug: string;
  /** A short headline that names the outcome, in sentence case. */
  title: string;
  /** Who the client is, without the name: sector, stage, region. */
  client: string;
  /** The service area the work sat in. */
  service: ServiceKey;
  /** Programme stage, for example "Phase II" or "Launch". */
  stage: string;
  /** One or two sentences: what was at risk and why. */
  situation: string;
  /** What Viaclin did, one step per entry. */
  work: string[];
  /** What changed, one fact per entry. */
  results: string[];
  /** Optional headline figure for the card, such as { value: '11 weeks', label: 'from RFP to award' }. */
  figure?: { value: string; label: string };
  /** The day the client approved the text, as YYYY-MM-DD. An entry without it does not build. */
  approvedOn: string;
}

export const caseStudies: CaseStudy[] = [];

/** Entries that carry an approval date. An entry without one stays off the site. */
export const published: CaseStudy[] = caseStudies.filter((study) => /^\d{4}-\d{2}-\d{2}$/.test(study.approvedOn));

export const serviceNames: Record<ServiceKey, string> = {
  'supply-chain-consultancy': 'Supply Chain Consultancy',
  'project-management': 'Project Management',
  'optimised-operations': 'Optimised Operations',
};
