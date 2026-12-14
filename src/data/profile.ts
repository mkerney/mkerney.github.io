export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  avatar: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export const profile: Profile = {
  name: 'Mohan Kerney',
  title: 'Front-End / Web Application / User Interaction Developer',
  tagline: 'I build fast, accessible web interfaces with React and TypeScript.',
  // TODO: edit this text with your own words.
  bio: [
    'I have more than 10 years of UI development experience. I turn product requirements into pixel-perfect, responsive interfaces, and I lead teams on large web applications.',
    'My core tools are HTML5, CSS3, JavaScript, React and TypeScript. I care about clean components, fast pages and interfaces that work for everyone. I also keep building small apps of my own, which you can open below.',
  ],
  location: 'Hyderabad, India',
  email: 'mohan900080460l@gmail.com',
  github: 'https://github.com/mkerney',
  linkedin: 'https://linkedin.com/in/mkerney',
  avatar: '/avatar.png',
};

export const skillGroups: SkillGroup[] = [
  {
    name: 'Front-end',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    name: 'Interaction & motion',
    skills: ['Framer Motion', 'Responsive design', 'Accessibility', 'Design systems'],
  },
  {
    name: 'Build & delivery',
    skills: ['Vite', 'Node.js', 'Git', 'GitHub Actions', 'GitHub Pages'],
  },
];
