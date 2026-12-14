export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  role?: string;
}

/** Client projects, taken from the resume. */
export const caseStudies: CaseStudy[] = [
  {
    id: 'element',
    title: 'Element',
    role: 'UI Engineer',
    description:
      'A universal banking application for anti-money laundering, financial crime, market intelligence, fraud and risk analysis. Data visualisation with D3.js, plus the front-end interface.',
  },
  {
    id: 'cypress-lawn',
    title: 'Cypress Lawn',
    description:
      'A web application for a funeral and cemetery service provider, now moving to a desktop app.',
  },
  {
    id: 'dearly',
    title: 'Dearly',
    description:
      'A social app that combines Quora and Facebook, with a private mode where only chosen friends can comment.',
  },
  {
    id: 'skoolview',
    title: 'Skoolview',
    description:
      'A UK school platform for parents. They talk to teachers and the school, see attendance, marks and the bus location.',
  },
  {
    id: 'test-jet',
    title: 'TestJet',
    role: 'FE Engineer',
    description:
      'A test automation platform for web and mobile apps. It builds automated test suites so teams can spend their time on the product.',
  },
];
