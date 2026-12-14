export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  phone: string;
  education: string;
  github: string;
  linkedin: string;
  avatar: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export const profile: Profile = {
  name: 'K. Mohan',
  title: 'Front-End / Web Application / User Interaction Developer',
  tagline: 'I turn designs into fast, pixel-perfect interfaces. 10+ years of front-end work.',
  bio: [
    'I have more than 10 years of UI development experience. I gather end-to-end product requirements from stakeholders, take wireframes from UX, and hand finished interfaces to the API teams.',
    'I care about detail and pixel-perfect output. I also review existing applications for how well they work for users. I work well in a team and I lead teams on large web applications.',
    'I work with HTML5, CSS3, SCSS, Tailwind and Bootstrap. I have good knowledge of React, Angular, jQuery and Electron. I use Figma, Sketch and Adobe XD to read designs and take out assets.',
  ],
  location: 'Hyderabad, India',
  email: 'mohan900080460l@gmail.com',
  phone: '+91 90008 04607',
  education: 'B.Tech (E.C.E), M.L.R Institute of Technology, JNTU Hyderabad, 2015',
  github: 'https://github.com/mkerney',
  linkedin: 'https://linkedin.com/in/mkerney',
  avatar: '/avatar.png',
};

export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages & styling',
    skills: [
      'HTML5',
      'CSS3',
      'SCSS / SASS',
      'LESS',
      'JavaScript',
      'Responsive web design',
      'Tailwind CSS',
      'Bootstrap 4–5',
    ],
  },
  {
    name: 'Frameworks & libraries',
    skills: ['React', 'Angular', 'jQuery', 'Electron', 'Figma to code'],
  },
  {
    name: 'Design & tooling',
    skills: ['Figma', 'Sketch', 'Adobe XD', 'Photoshop', 'VS Code', 'Git', 'Bitbucket', 'GitLab', 'Jira'],
  },
];
