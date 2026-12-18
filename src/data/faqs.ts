// Questions and answers for the service pages. Every answer restates something the site already says elsewhere,
// so a change to a service page may mean a change here. No prices, in line with the house rules.
import { site } from './site';

export interface Faq {
  question: string;
  answer: string;
}

export const consultancyFaqs: Faq[] = [
  {
    question: 'Which stages of development do you support?',
    answer:
      'The service is built for clinical-phase and pre-launch programmes, and it carries through launch into commercial supply and life cycle management. Greenfield set-up, for a new market, facility or function, is part of it.',
  },
  {
    question: 'Who does the work?',
    answer:
      'Senior operators from the Viaclin network, matched to the problem: IRT (interactive response technology), CDMO oversight, cold chain, forecasting, packaging or regulatory affairs. One named lead answers for the result and draws on the rest of the network when a specialist question comes up.',
  },
  {
    question: 'Do you work inside our systems and our quality system?',
    answer:
      'Yes. An embedded operator works inside your quality system, your tools and your meetings, so there is no handover layer between advice and action.',
  },
  {
    question: 'How soon can you start?',
    answer:
      'The network is remote-first, with no offices and no bench time, so a consultant can be on your programme within days of an agreed scope.',
  },
  {
    question: 'How is the fee set?',
    answer:
      'There is no price list. After a thirty-minute call you receive a written proposal with the scope, the network specialists, the timeline and the fee, so you see the whole cost before you commit.',
  },
  {
    question: 'What if Viaclin is not the right fit?',
    answer: 'We say so on the first call and point you to someone who is.',
  },
];

export const projectFaqs: Faq[] = [
  {
    question: 'Which projects do you run?',
    answer:
      'Tech transfer, scale-up and PPQ (process performance qualification); CDMO and CMO programmes; packaging and serialisation; cross-border logistics and launch; global site readiness; and interim leadership while you hire, restructure or scale.',
  },
  {
    question: 'Who owns the plan?',
    answer:
      'A senior Viaclin lead owns the budget, the schedule, the risk register and the action log. The plan is open to your team at all times, and every action carries an owner and a date.',
  },
  {
    question: 'How do we see progress?',
    answer:
      'Through a weekly decisions log to your leadership. Each item is framed with options and a firm recommendation, so decisions close on time and the schedule holds.',
  },
  {
    question: 'Can you take over a project that is in trouble?',
    answer:
      'Yes. The Diagnose engagement is a project health check that shows where the plan, the risks and vendor performance stand, with a written recovery route. A Viaclin lead can then take ownership and drive the project to completion.',
  },
  {
    question: 'How is AI used on a project?',
    answer:
      'Our tools read the plan, the risk register and the vendor data together, which gives fuller visibility and sharper risk calls. The Viaclin lead and your people make every decision.',
  },
  {
    question: 'What happens when the project ends?',
    answer:
      'A handover: documentation, trained owners and a closed action log. The capability stays with you, and your team runs it from there.',
  },
];

export const operationsFaqs: Faq[] = [
  {
    question: 'What does next-gen ready mean?',
    answer:
      'An operation that works as one and absorbs the next change without a rebuild. Its data is clean enough to act on, its systems pass that data to each other with no retyping, its partners keep the same pace, its people know who decides, and its validation holds as the work changes.',
  },
  {
    question: 'Where does an engagement start?',
    answer:
      'With the next-gen readiness assessment. We score your use cases, systems, data, partners and people for value and risk, and return a written plan that sets out where you stand, what to fix first and who owns each move.',
  },
  {
    question: `How do Viaclin and ${site.sisterBrand.name} work together?`,
    answer: `${site.sisterBrand.name} is Viaclin's sister brand for AI products in regulated industries. Viaclin drives the programme and answers for the outcome; ${site.sisterBrand.name} supplies the agents. You sign one contract and deal with one accountable lead.`,
  },
  {
    question: 'Do the AI agents make decisions?',
    answer:
      'No. The agents watch activity, flag risk and guide decisions for supply professionals and leaders. They sit between manual work and full autonomy, they never act alone, and your people stay in charge.',
  },
  {
    question: 'How do you validate AI in GxP work?',
    answer:
      'With a written validation strategy for each use: intended use, risk, controls, evidence and change control, built to satisfy your quality system and your regulators. GxP is the family of good practice rules, such as GMP for manufacturing and GDP for distribution.',
  },
  {
    question: 'Do you train our team?',
    answer:
      'Yes. Training for supply and procurement teams covers practical use across RFQs (requests for quotation), supplier communications, contract summaries, spend analytics, forecasting and workflow redesign. Governance is covered in the same room: data privacy, hallucination risk, supplier use of AI and regulatory exposure.',
  },
];

/** FAQPage structured data for a list of questions. Pass it to the page's schema array. */
export function faqSchema(items: Faq[], pageUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
