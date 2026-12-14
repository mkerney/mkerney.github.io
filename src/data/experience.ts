export interface Role {
  company: string;
  title: string;
  period: string;
  current?: boolean;
}

/** Work history, newest first. */
export const roles: Role[] = [
  {
    company: 'Paysafe:Group',
    title: 'Interaction Developer (Senior Platform Developer)',
    period: 'May 2020 – Present',
    current: true,
  },
  {
    company: 'West Agile Labs Pvt Ltd',
    title: 'Software Development Engineer',
    period: 'April 2018 – May 2020',
  },
  {
    company: 'Ahex Technologies Pvt Ltd',
    title: 'Associate Software Developer',
    period: 'May 2016 – April 2018',
  },
  {
    company: 'Ensaar Global Pvt Ltd',
    title: 'Front-End / Web Application / User Interface Developer',
    period: 'August 2015 – March 2016',
  },
];
