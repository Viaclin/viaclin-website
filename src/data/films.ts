// The Viaclin films: 25 free three minute films on life science supply chains. December 2026.
// Each film is hosted on the Viaclin YouTube channel and has its own page at /films/<slug> with a transcript.
// To add a film: add an entry below, then add its transcript to src/data/transcripts.ts under the same number.
// A film with an empty youtubeId shows as "Online soon" and its page carries the transcript alone.
export interface Film {
  /** Running number, as on the film's title card and on YouTube. */
  number: number;
  /** Address of the film's page: /films/<slug>. Once a film is live, leave its slug alone. */
  slug: string;
  title: string;
  summary: string;
  /** The part after "v=" in the YouTube address. */
  youtubeId: string;
  /** The day the film went up on YouTube, as YYYY-MM-DD. Search engines ask for it. */
  published: string;
  /** Number of the matching SCM Training course, 1 to 12, in the order of src/data/training.ts. */
  course: number;
}

export interface FilmGroup {
  name: string;
  films: Film[];
}

/** Every film runs for three minutes and one second. ISO 8601, for the structured data. */
export const filmDuration = 'PT3M1S';

export const filmGroups: FilmGroup[] = [
  {
    name: 'Foundations and risk',
    films: [
      { number: 1, slug: 'from-molecule-to-patient', title: 'From Molecule to Patient', summary: 'The whole supply chain on one page, and how to mark its weak points.', youtubeId: 'aQqvfpI8Wl4', published: '2026-12-09', course: 1 },
      { number: 2, slug: 'supply-chain-risk-single-points-of-failure', title: 'Supply Chain Risk: Single Points of Failure', summary: 'Find the steps with no backup and decide which gap to close first.', youtubeId: 'Abox91C2J1k', published: '2026-12-09', course: 1 },
    ],
  },
  {
    name: 'Suppliers and procurement',
    films: [
      { number: 3, slug: 'supplier-qualification-and-management', title: 'Supplier Qualification and Management', summary: 'Choose, qualify and measure the suppliers your product depends on.', youtubeId: 'dz_8FbXaXIE', published: '2026-12-09', course: 4 },
      { number: 4, slug: 'procurement-contracts', title: 'Procurement Contracts: The Documents That Govern Supply', summary: 'What each agreement covers and where supply terms belong.', youtubeId: 'JKI2z-eVONs', published: '2026-12-09', course: 4 },
      { number: 5, slug: 'running-an-rfp-for-a-cdmo', title: 'Running an RFP for a CDMO', summary: 'Plan a request for proposal that brings back bids you can compare.', youtubeId: 'VPvKhsyEBkg', published: '2026-12-09', course: 5 },
    ],
  },
  {
    name: 'Forecasting and clinical supply',
    films: [
      { number: 6, slug: 'clinical-trial-supply-forecasting', title: 'Clinical Trial Supply Forecasting', summary: 'Turn a protocol and an enrolment plan into kits and dates.', youtubeId: 'zeMql4vpmdQ', published: '2026-12-09', course: 2 },
      { number: 7, slug: 'irt-and-resupply-settings', title: 'IRT and Resupply Settings', summary: 'How interactive response technology keeps sites stocked, and the settings that decide waste.', youtubeId: 'rABY6PqYK6Y', published: '2026-12-09', course: 2 },
      { number: 8, slug: 'commercial-forecasting-and-the-monthly-planning-cycle', title: 'Commercial Forecasting and the Monthly Planning Cycle', summary: 'Build a forecast with ranges and run the monthly review that keeps it honest.', youtubeId: 'UXa_ltSd_aA', published: '2026-12-09', course: 3 },
    ],
  },
  {
    name: 'Manufacturing and packaging',
    films: [
      { number: 9, slug: 'drug-substance-supply', title: 'Drug Substance Supply', summary: 'Campaigns, yields, long lead materials and where to hold safety stock.', youtubeId: 'svVD1VEjngs', published: '2026-12-09', course: 6 },
      { number: 10, slug: 'drug-product-supply-and-shelf-life', title: 'Drug Product Supply and Shelf Life', summary: 'Batch planning, the shelf life clock and time out of refrigeration.', youtubeId: 'ld4qfQS_ib0', published: '2026-12-09', course: 7 },
      { number: 11, slug: 'packaging-and-artwork-changes', title: 'Packaging and Artwork Changes', summary: 'Why an artwork change takes months and how to plan one.', youtubeId: 'MGJw2Diix1U', published: '2026-12-09', course: 8 },
      { number: 12, slug: 'serialisation-in-the-eu-and-the-us', title: 'Serialisation in the EU and the US', summary: 'What each market asks of a pack, and what that means for your packer.', youtubeId: 'PlponUVOlCU', published: '2026-12-09', course: 8 },
      { number: 13, slug: 'ppq-and-launch-stock', title: 'PPQ and Launch Stock', summary: 'Process performance qualification batches and the stock you launch with.', youtubeId: 'CmoYlblb8s8', published: '2026-12-09', course: 9 },
    ],
  },
  {
    name: 'Trade and distribution',
    films: [
      { number: 14, slug: 'importing-medicines-into-the-eu', title: 'Importing Medicines into the EU', summary: 'The steps, the testing and the paperwork between the border and the market.', youtubeId: '1-aCJ84i98M', published: '2026-12-09', course: 10 },
      { number: 15, slug: 'importing-medicines-into-the-us', title: 'Importing Medicines into the US', summary: 'Entry, customs and the agency checks that decide how long product waits.', youtubeId: 'LFWOob4obKw', published: '2026-12-09', course: 10 },
      { number: 16, slug: 'distribution-under-gdp-and-the-cold-chain', title: 'Distribution under GDP and the Cold Chain', summary: 'Good distribution practice, lanes, shippers and temperature excursions.', youtubeId: 'hmWJQICpthM', published: '2026-12-09', course: 10 },
    ],
  },
  {
    name: 'Quality and regulatory',
    films: [
      { number: 17, slug: 'batch-release-and-quality-events', title: 'Batch Release and Quality Events', summary: 'What release takes, and how deviations and complaints change the plan.', youtubeId: 'g0cuaZLwlv8', published: '2026-12-09', course: 11 },
      { number: 18, slug: 'regulatory-filings-and-supply', title: 'Regulatory Filings and Supply', summary: 'How a filing fixes your sites and suppliers, and what a change costs in time.', youtubeId: 'ySyk9DXd1ug', published: '2026-12-09', course: 11 },
    ],
  },
  {
    name: 'AI in the supply chain',
    films: [
      { number: 19, slug: 'ai-in-the-supply-chain-where-it-helps-today', title: 'AI in the Supply Chain: Where It Helps Today', summary: 'The tasks where AI saves time now, and the ones to leave alone.', youtubeId: 'rW_KwyR0F68', published: '2026-12-09', course: 12 },
      { number: 20, slug: 'ai-rules-and-a-first-pilot', title: 'AI Rules and a First Pilot', summary: 'The rules that apply in a regulated setting and a safe first project.', youtubeId: 'taJ5C9gwGAk', published: '2026-12-15', course: 12 },
      { number: 21, slug: 'ai-in-demand-forecasting', title: 'AI in Demand Forecasting', summary: 'What a forecasting model needs, where it struggles and how the planner stays in charge.', youtubeId: '47ZUdEfzI8Y', published: '2026-12-15', course: 12 },
      { number: 22, slug: 'ai-in-sales-and-operations-planning', title: 'AI in Sales and Operations Planning', summary: 'Exception lists, tested scenarios and a drafted meeting pack, with decisions left to the room.', youtubeId: 'OntJiVsnMLs', published: '2026-12-15', course: 12 },
      { number: 23, slug: 'ai-in-purchasing', title: 'AI in Purchasing', summary: 'Spend analysis, supplier monitoring, order follow up and contract review, with the controls each one needs.', youtubeId: 'Q-KwxpUq8z4', published: '2026-12-15', course: 12 },
      { number: 24, slug: 'ai-in-rfps-and-supplier-selection', title: 'AI in RFPs and Supplier Selection', summary: 'Draft the request, compare bids like for like and keep the scoring with your people.', youtubeId: 'I1KQDpTbvNw', published: '2026-12-15', course: 12 },
      { number: 25, slug: 'ai-in-inventory-and-logistics', title: 'AI in Inventory and Logistics', summary: 'Safety stock, expiry risk, shipments in transit and excursion reports, with Quality making the decision.', youtubeId: 'YbKoyiXFQxM', published: '2026-12-15', course: 12 },
    ],
  },
];

export const films: Film[] = filmGroups.flatMap((group) => group.films);

/** "05" for film 5: the two-digit form used on tiles and in page titles. */
export const filmLabel = (film: Film): string => String(film.number).padStart(2, '0');

/** The group a film sits in, for breadcrumbs and "more on this topic" lists. */
export const groupOf = (film: Film): FilmGroup => filmGroups.find((group) => group.films.includes(film)) ?? filmGroups[0];
