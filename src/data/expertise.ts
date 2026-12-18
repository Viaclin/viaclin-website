// Expertise pages: one page for each question a supply team types into a search engine before it calls anyone.
// Each page gathers what the site already says on the topic: the work, the free films, the free course and,
// where one exists, a free template. The address is /expertise/<slug>.
// The copy restates the service pages and the films, so a change there may mean a change here.
import type { VideoKey } from './videos';
import type { Faq } from './faqs';
import type { ServiceKey } from './casestudies';

export interface Expertise {
  slug: string;
  /** The page heading, in the words a reader would search for. */
  title: string;
  /** Short name for menus and link lists. */
  navTitle: string;
  metaTitle: string;
  description: string;
  lead: string;
  video: VideoKey;
  service: ServiceKey;
  /** schema.org serviceType. */
  serviceType: string;
  situationsTitle: string;
  situations: { title: string; body: string }[];
  workTitle: string;
  workIntro: string;
  work: { title: string; body: string }[];
  /** Film numbers, in the order to show them. */
  films: number[];
  /** Course numbers, 1 to 12, in the order of src/data/training.ts. */
  courses: number[];
  /** Offer the RFP evaluation template on this page. */
  template?: boolean;
  faqs: Faq[];
}

export const expertise: Expertise[] = [
  {
    slug: 'biotech-supply-chain-consultants',
    title: 'Biotech supply chain consultants',
    navTitle: 'Biotech supply chain',
    metaTitle: 'Biotech supply chain consultants: Viaclin',
    description:
      'Senior supply chain consultants for biotech companies, from first-in-human supply to commercial launch. One accountable lead, on your programme within days.',
    lead: 'Senior supply chain operators for biotech companies that have a medicine to move and no supply department to move it. One accountable lead, backed by a network of specialists, from first-in-human supply to commercial launch.',
    video: 'technician',
    service: 'supply-chain-consultancy',
    serviceType: 'Biotech supply chain consultancy',
    situationsTitle: 'When biotech teams call us',
    situations: [
      {
        title: 'The first clinical batch is booked',
        body: 'You have a manufacturing slot and a protocol, and no supply plan that joins them. We build the forecast, the packaging and labelling strategy and the distribution plan, then run them with your team.',
      },
      {
        title: 'Supply sits between functions',
        body: 'Clinical operations, technical operations and finance each hold part of the picture. A Viaclin lead takes ownership of the whole chain, so decisions stop waiting between functions.',
      },
      {
        title: 'Launch is on the horizon',
        body: 'Clinical supply habits do not scale to a commercial network. We plan the move: depots, logistics providers, serialisation, launch stock and the monthly planning cycle.',
      },
    ],
    workTitle: 'What a Viaclin lead takes on',
    workIntro: 'One senior operator owns the supply chain with you. Specialists from the network join for the questions that need them.',
    work: [
      {
        title: 'Planning and forecasting',
        body: 'Patient-level demand modelling, risk-based safety stock, scenario planning and capacity aligned with your manufacturers.',
      },
      {
        title: 'Clinical trial supply',
        body: 'Investigational product planned from first-in-human to final reconciliation, so each enrolled patient can be dosed on schedule.',
      },
      {
        title: 'CDMO sourcing and oversight',
        body: 'Scouting, the request for proposal, tech transfer into the receiving site, then slot management, batch records and campaign oversight.',
      },
      {
        title: 'Supply network and risk',
        body: 'Inventory strategy, depot network, dual sourcing and backup site qualification, with safety stock sized to risk.',
      },
      {
        title: 'Launch readiness',
        body: 'Packaging, artwork and serialisation, launch sequencing by market and the stock you launch with, executed to your launch date.',
      },
      {
        title: 'Fractional supply leadership',
        body: 'Senior capacity for a set number of days each month, for a company that needs a head of supply before it needs a full-time hire.',
      },
    ],
    films: [1, 2, 9, 10, 13],
    courses: [1, 3],
    faqs: [
      {
        question: 'Does a biotech need a supply chain function before Phase I?',
        answer:
          'It needs an owner more than a department. Before first-in-human dosing, someone has to hold the forecast, the manufacturing slots, packaging and labelling, and distribution to sites. A fractional Viaclin lead can hold all of it until the programme is large enough to hire.',
      },
      {
        question: 'Can you work with the CDMO and vendors we already have?',
        answer:
          'Yes. We work inside your quality system and with your existing partners, and hold them to the plan: slots, batch records, deviations and campaign reports.',
      },
      {
        question: 'How do you work with a small team?',
        answer:
          'A named lead joins your meetings and works in your tools. The network is remote-first, with no offices and no travel padding, so senior time goes on the programme.',
      },
      {
        question: 'How does an engagement start?',
        answer:
          'With a thirty-minute call about the programme, the phase, the systems and the deadline. If we are the right team, a written proposal follows with the scope, the specialists, the timeline and the fee.',
      },
    ],
  },
  {
    slug: 'clinical-trial-supply-consultancy',
    title: 'Clinical trial supply consultancy',
    navTitle: 'Clinical trial supply',
    metaTitle: 'Clinical trial supply consultancy: Viaclin',
    description:
      'Clinical trial supply consultancy from forecasting and IRT set-up to packaging, cold chain distribution and close-out, run by senior clinical supply operators.',
    lead: 'Investigational product forecast, packed, shipped and reconciled so each enrolled patient can be dosed on schedule. Senior clinical supply operators, embedded in your study team or on call for one decision.',
    video: 'labelling',
    service: 'supply-chain-consultancy',
    serviceType: 'Clinical trial supply consultancy',
    situationsTitle: 'Where study teams bring us in',
    situations: [
      {
        title: 'A study is starting',
        body: 'The protocol is final and first patient in has a date. We turn the protocol and the enrolment plan into kits, dates, a packaging and labelling strategy and the supply settings for your IRT (interactive response technology).',
      },
      {
        title: 'Supply is under strain',
        body: 'Enrolment has moved, a batch is late or sites are short of kit. We forecast again from the stock and the expiry dates you have today, reset the resupply settings and agree a recovery plan with your study team.',
      },
      {
        title: 'A study is closing',
        body: 'Returns, reconciliation and destruction, closed out in a set order so that every kit is accounted for and the IRT is decommissioned.',
      },
    ],
    workTitle: 'Clinical supply, end to end',
    workIntro: 'Each part can be taken alone. Most sponsors ask one Viaclin lead to hold them together.',
    work: [
      {
        title: 'Demand forecasting',
        body: 'Patient-level modelling of recruitment, dosing intervals and dropout, with overage sized to risk and shelf life.',
      },
      {
        title: 'IRT set-up and management',
        body: 'IRT and IXRS set-up, management and decommissioning, with resupply settings that hold waste down without risking a missed dose.',
      },
      {
        title: 'Packaging and labelling',
        body: 'Clinical packaging, labelling and booklet design, planned against expiry and the needs of each country.',
      },
      {
        title: 'Distribution and cold chain',
        body: 'Depots and site shipments under GDP (good distribution practice), with temperature control and a decisive excursion response.',
      },
      {
        title: 'Site readiness',
        body: 'Pharmacy manuals, storage capability and first-patient readiness, driven to one standard in every country.',
      },
      {
        title: 'Trial close-out',
        body: 'Structured close-out, from returns and reconciliation to destruction.',
      },
    ],
    films: [6, 7, 10, 16],
    courses: [2],
    faqs: [
      {
        question: 'How much overage should a study carry?',
        answer:
          'There is no standard figure. Overage follows from the uncertainty in enrolment, the dosing schedule, the number of depots and sites, and the shelf life. We model those and show what each level of overage buys in protection against a missed dose.',
      },
      {
        question: 'Can you step in when a study is under way?',
        answer:
          'Yes. We start from the stock, the enrolment and the expiry dates you have today, forecast again and agree a recovery plan with your study team.',
      },
      {
        question: 'Which IRT settings matter most for supply?',
        answer:
          'The pair of stock levels at each site, which decide when a shipment is raised and how much it brings, and the two expiry settings: the do not ship date and the do not dispense date. Together they decide whether a site has kit when a patient arrives, and how much stock expires unused. Film 7 explains each one in three minutes.',
      },
      {
        question: 'What does trial close-out cover?',
        answer:
          'Returns from sites and depots, reconciliation of every kit, destruction, and decommissioning of the IRT.',
      },
    ],
  },
  {
    slug: 'cdmo-selection',
    title: 'CDMO selection and RFP support',
    navTitle: 'CDMO selection',
    metaTitle: 'CDMO selection and RFP support: Viaclin',
    description:
      'Choose a CDMO with a process you can defend: a clear scope, an RFP that brings back comparable bids, weighted scoring and a decision on file. Free template included.',
    lead: 'Choose a contract development and manufacturing organisation (CDMO) with a process you can defend to your board: a clear scope, bids you can compare like for like, and a scoring record on file.',
    video: 'pumps',
    service: 'supply-chain-consultancy',
    serviceType: 'CDMO selection and RFP management',
    situationsTitle: 'Three reasons to run a selection',
    situations: [
      {
        title: 'A first manufacturing partner',
        body: 'The programme is leaving the laboratory and needs a site that can make it to GMP (good manufacturing practice). The choice shapes cost, timeline and supply for years.',
      },
      {
        title: 'A second source',
        body: 'One site makes your product, and the risk review says that is not enough. We scout, screen and qualify a backup site before you need it.',
      },
      {
        title: 'A move to a new site',
        body: 'Capacity, cost or scale means the product has to move. We run the selection, then the tech transfer into the receiving site.',
      },
    ],
    workTitle: 'How we run a selection',
    workIntro: 'A sound process often takes two to three months. We run every stage or the ones you ask for, and the decision stays with you.',
    work: [
      {
        title: 'Scope and request pack',
        body: 'What you need made, how much, by when and to what standard, with every assumption written down and a pricing template that every bidder fills in the same way.',
      },
      {
        title: 'Long list and screening',
        body: 'Candidates screened on capability, capacity, inspection history and location, with confidentiality agreements signed before detail is shared.',
      },
      {
        title: 'Bid evaluation',
        body: 'A scoring grid and its weights agreed before the bids arrive, prices adjusted to the same basis, site visits and references.',
      },
      {
        title: 'Decision and award',
        body: 'A short written recommendation with the scores, the risks and the reason for the choice, and the main contract terms negotiated before the award is announced.',
      },
      {
        title: 'Tech transfer',
        body: 'Transfer planning and receiving-site readiness, analytical method transfer, then a controlled handover into routine manufacturing.',
      },
      {
        title: 'Oversight after award',
        body: 'Slot management, batch records, deviations and campaign reports, with your CDMO held to the plan.',
      },
    ],
    films: [5, 3, 4, 24],
    courses: [5, 4],
    template: true,
    faqs: [
      {
        question: 'How long does CDMO selection take?',
        answer: 'A sound process often takes two to three months, from a written scope to an award.',
      },
      {
        question: 'How many CDMOs should we approach?',
        answer:
          'Screen ten or more candidates on capability, capacity, inspection history and location with a short request for information, then take three to five forward to the full request for proposal.',
      },
      {
        question: 'What are the warning signs in a bid?',
        answer:
          'A price far below the others often hides a missing scope item. A timeline that depends on a slot the bidder will not reserve is not a timeline. And a team that is slow to answer during the bid will not be faster after signature.',
      },
      {
        question: 'Can we run the RFP ourselves?',
        answer:
          'Yes. The free template, film and course on this page show how. Teams bring us in when the decision is large, the timeline is short or nobody on the team has run a selection before.',
      },
    ],
  },
];
