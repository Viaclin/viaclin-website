// The Viaclin films: 20 free three minute films on life science supply chains. December 2026.
// Each film is hosted on YouTube. Paste the video ID (the part after "v=" in the YouTube address) into
// youtubeId and the film plays on /films. A film with an empty youtubeId shows as "Online soon".
export interface Film {
  title: string;
  summary: string;
  youtubeId: string;
}

export interface FilmGroup {
  name: string;
  films: Film[];
}

export const filmGroups: FilmGroup[] = [
  {
    name: 'Foundations and risk',
    films: [
      { title: 'From Molecule to Patient', summary: 'The whole supply chain on one page, and how to mark its weak points.', youtubeId: '' },
      { title: 'Supply Chain Risk: Single Points of Failure', summary: 'Find the steps with no backup and decide which gap to close first.', youtubeId: '' },
    ],
  },
  {
    name: 'Suppliers and procurement',
    films: [
      { title: 'Supplier Qualification and Management', summary: 'Choose, qualify and measure the suppliers your product depends on.', youtubeId: '' },
      { title: 'Procurement Contracts: The Documents That Govern Supply', summary: 'What each agreement covers and where supply terms belong.', youtubeId: '' },
      { title: 'Running an RFP for a CDMO', summary: 'Plan a request for proposal that brings back bids you can compare.', youtubeId: '' },
    ],
  },
  {
    name: 'Forecasting and clinical supply',
    films: [
      { title: 'Clinical Trial Supply Forecasting', summary: 'Turn a protocol and an enrolment plan into kits and dates.', youtubeId: '' },
      { title: 'IRT and Resupply Settings', summary: 'How interactive response technology keeps sites stocked, and the settings that decide waste.', youtubeId: '' },
      { title: 'Commercial Forecasting and the Monthly Planning Cycle', summary: 'Build a forecast with ranges and run the monthly review that keeps it honest.', youtubeId: '' },
    ],
  },
  {
    name: 'Manufacturing and packaging',
    films: [
      { title: 'Drug Substance Supply', summary: 'Campaigns, yields, long lead materials and where to hold safety stock.', youtubeId: '' },
      { title: 'Drug Product Supply and Shelf Life', summary: 'Batch planning, the shelf life clock and time out of refrigeration.', youtubeId: '' },
      { title: 'Packaging and Artwork Changes', summary: 'Why an artwork change takes months and how to plan one.', youtubeId: '' },
      { title: 'Serialisation in the EU and the US', summary: 'What each market asks of a pack, and what that means for your packer.', youtubeId: '' },
      { title: 'PPQ and Launch Stock', summary: 'Process performance qualification batches and the stock you launch with.', youtubeId: '' },
    ],
  },
  {
    name: 'Trade and distribution',
    films: [
      { title: 'Importing Medicines into the EU', summary: 'The steps, the testing and the paperwork between the border and the market.', youtubeId: '' },
      { title: 'Importing Medicines into the US', summary: 'Entry, customs and the agency checks that decide how long product waits.', youtubeId: '' },
      { title: 'Distribution under GDP and the Cold Chain', summary: 'Good distribution practice, lanes, shippers and temperature excursions.', youtubeId: '' },
    ],
  },
  {
    name: 'Quality and regulatory',
    films: [
      { title: 'Batch Release and Quality Events', summary: 'What release takes, and how deviations and complaints change the plan.', youtubeId: '' },
      { title: 'Regulatory Filings and Supply', summary: 'How a filing fixes your sites and suppliers, and what a change costs in time.', youtubeId: '' },
    ],
  },
  {
    name: 'AI in the supply chain',
    films: [
      { title: 'AI in the Supply Chain: Where It Helps Today', summary: 'The tasks where AI saves time now, and the ones to leave alone.', youtubeId: '' },
      { title: 'AI Rules and a First Pilot', summary: 'The rules that apply in a regulated setting and a safe first project.', youtubeId: '' },
    ],
  },
];

export const films: Film[] = filmGroups.flatMap((group) => group.films);
