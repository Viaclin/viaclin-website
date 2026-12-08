// The Viaclin SCM training courses: 12 free courses on the AI Upskill platform (decision 300 in that repo).
// Each course has six 15 minute lessons, a certificate and a working template the learner keeps.
export interface Course {
  title: string;
  audience: string;
  template: string;
  outcomes: string[];
  lessons: string[];
}

export const courses: Course[] = [
  {
    title: 'Life Science Supply Chain Foundations',
    audience: 'New starters, and finance, programme and clinical operations staff',
    template: 'End-to-end supply map',
    outcomes: ['Describe how a medicine moves from starting material to patient', 'Name who owns each handover and the rules that shape it', 'See where time, cost and risk build up, and map a supply chain on one page'],
    lessons: ['From molecule to patient', 'Small molecules, biologics and advanced therapies', 'Clinical versus commercial supply', 'Who does what', 'The rules that shape supply', 'Money, time and risk'],
  },
  {
    title: 'Clinical Trial Supply',
    audience: 'Clinical supply and clinical operations teams',
    template: 'Clinical supply plan',
    outcomes: ['Turn a protocol and an enrolment plan into kits, dates and a packaging strategy', 'Set up labels, IRT and depots that keep every site stocked and the blind intact', 'Release, track and reconcile every kit, and hold waste down'],
    lessons: ['Reading a protocol for supply', 'Clinical demand forecasting', 'Packaging and labelling for trials', 'Interactive response technology', 'Comparators, ancillaries and depots', 'Release, returns and close-out'],
  },
  {
    title: 'Forecasting and Supply Planning',
    audience: 'Planners, finance and programme leads',
    template: 'Demand and supply model',
    outcomes: ['Build clinical and commercial forecasts with ranges and clear assumptions', 'Turn demand into a supply plan with lead times, yields and shelf life rules', 'Run a monthly planning cycle and measure how good the forecast is'],
    lessons: ['What a forecast is for', 'Clinical forecasting', 'Launch and commercial forecasting', 'From demand to supply', 'Scenarios and risk', 'Running the monthly cycle'],
  },
  {
    title: 'Procurement and Supplier Management',
    audience: 'Procurement, supply chain and quality staff',
    template: 'Supplier scorecard and risk register',
    outcomes: ['Source and qualify GMP suppliers with quality as a partner', 'Agree contracts and quality agreements that protect supply', 'Measure supplier performance and manage supplier risk'],
    lessons: ['Procurement in a regulated setting', 'Category strategy and sourcing', 'Supplier qualification', 'Contracts', 'Negotiation', 'Supplier performance and risk'],
  },
  {
    title: 'RFPs and CDMO Selection',
    audience: 'Anyone who runs outsourcing',
    template: 'RFP pack and bid scoring grid',
    outcomes: ['Plan and write an RFP that brings back bids you can compare', 'Score bids, run due diligence and recommend a supplier', 'Move from award to a signed contract and a working relationship'],
    lessons: ['Planning the RFP', 'Writing the scope', 'The RFP pack', 'Comparing bids', 'Due diligence and decision', 'From award to start'],
  },
  {
    title: 'Drug Substance Supply',
    audience: 'Manufacturing, technical and planning staff',
    template: 'Campaign plan',
    outcomes: ['Plan small molecule and biologic drug substance supply', 'Size campaigns against demand, yields and retest periods', 'Manage technology transfer, storage and starting material risk'],
    lessons: ['What drug substance is', 'Small molecule supply', 'Biologics supply', 'Planning campaigns', 'Technology transfer and scale up', 'Storage, shipping and risk'],
  },
  {
    title: 'Drug Product Supply',
    audience: 'Manufacturing, technical and planning staff',
    template: 'Batch plan with shelf life tracker',
    outcomes: ['Plan drug product batches for sterile and oral products', 'Protect remaining shelf life from batch to patient', 'Plan release and disposition with realistic lead times'],
    lessons: ['Dosage forms and supply', 'Sterile fill finish', 'Oral solid dose', 'Stability and shelf life', 'Planning drug product', 'Release and disposition'],
  },
  {
    title: 'Packaging, Labelling and Serialisation',
    audience: 'Packaging, artwork and regulatory staff',
    template: 'Artwork and label change checklist',
    outcomes: ['Plan packaging components and artwork changes against stock run out', 'Explain EU and US serialisation duties', 'Design packs and plan packaging sites for launch'],
    lessons: ['Packaging levels and components', 'Artwork and label management', 'Serialisation in the EU', 'Serialisation in the US', 'Packaging design for supply', 'Packaging sites and launch packaging'],
  },
  {
    title: 'PPQ and Launch Readiness',
    audience: 'Launch and technology transfer teams',
    template: 'Launch readiness tracker',
    outcomes: ['Plan PPQ batches and their part in launch supply', 'Prepare the supply chain for inspection and approval', 'Run launch readiness and the first year after launch'],
    lessons: ['Process validation in three stages', 'Planning PPQ batches', 'PPQ and supply', 'Inspection and filing', 'Launch readiness', 'After launch'],
  },
  {
    title: 'Import, Export and Distribution: EU and US',
    audience: 'Logistics, trade compliance and quality staff',
    template: 'Shipping lane file and import checklist',
    outcomes: ['Classify, value and route a pharmaceutical shipment', 'Import into the EU and the US with the right roles and documents', 'Run compliant distribution and control duty and lead time risk'],
    lessons: ['Trade basics', 'Importing into the EU', 'Importing into the US', 'Exporting and special cases', 'Distribution under GDP', 'Cost and risk in the network'],
  },
  {
    title: 'Quality and Regulatory for Supply Chain',
    audience: 'Supply chain staff who work with quality and regulatory affairs',
    template: 'Change impact assessment',
    outcomes: ['Work with the quality system from a supply chain seat', 'Predict how deviations, changes and filings affect supply', 'Meet shortage and continuity duties'],
    lessons: ['The quality system from a supply chain seat', 'Batch release', 'Deviations, investigations and complaints', 'Change control', 'Regulatory filings and supply', 'Shortage and continuity duties'],
  },
  {
    title: 'AI in the Life Science Supply Chain',
    audience: 'Supply chain leaders and analysts',
    template: 'AI use case scorecard and pilot plan',
    outcomes: ['Pick sound AI uses in supply chain work', 'Name the rules that apply to AI in GxP supply chains', 'Plan a measured pilot with human oversight'],
    lessons: ['What AI can and cannot do today', 'Forecasting and planning with AI', 'Documents and workflows', 'Data foundations', 'The rules', 'From idea to pilot'],
  },
];
