// Free downloads served from public/downloads. One working template for now: the bid comparison workbook
// from SCM Training course 5, offered as a sample of the templates each course ends with.
export interface Download {
  key: string;
  title: string;
  summary: string;
  /** Path under public/. */
  file: string;
  format: string;
  /** What is inside, one line per tab or part. */
  contents: string[];
}

export const rfpTemplate: Download = {
  key: 'rfp-evaluation',
  title: 'RFP evaluation template',
  summary:
    'An Excel workbook for comparing outsourcing bids on a like for like five year cost and a weighted score, so the choice can be explained. It opens with a worked example to replace with your own figures.',
  file: '/downloads/ViaclinRFPEvaluationTemplate.xlsx',
  format: 'Excel workbook',
  contents: [
    'Pricing: each bidder on the same cost lines, one time and annual',
    'Evaluation: weighted scores, with weights set before bids open',
    'Questions: the clarification log, so every bidder gets the same answers',
    'Summary: cost and score side by side',
  ],
};
