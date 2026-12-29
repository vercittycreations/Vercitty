import type { PhotoName } from './photos';

export type ProjectType = 'Client project' | 'Internal product' | 'Concept project' | 'Video work';
export type ProjectGroup = 'Websites' | 'Web platforms' | 'Business software' | 'Video';

export interface Project {
  id: string;
  title: string;
  category: string;
  /** Filter on the Work page; filters are built from the groups in use, so none can be empty */
  group: ProjectGroup;
  type: ProjectType;
  description: string;
  /** Only technologies detected in the project's own public code */
  stack: string[];
  url: string;
  /** Illustrative cover photograph; never the client's own premises */
  photo: PhotoName;
  /** Screenshot basename in /images/projects, kept for the project detail pages; null when there is none */
  cover: string | null;
  /** Basename of a phone screenshot (390x844) */
  mobile?: string;
  gallery: string[];
  /** Background behind the screenshot, taken from the project's own palette */
  tint: string;
  featured: boolean;
  /** 'sign-in' means the link works but only the login page is public */
  availability: 'live' | 'sign-in';
}

export const projects: Project[] = [
  {
    id: 'sunflag',
    title: 'SunFlag Global Hospital',
    category: 'Healthcare Website and CMS',
    group: 'Websites',
    type: 'Client project',
    description: 'Hospital website with specialities, services, insurance details and appointment booking.',
    stack: ['React', 'Firebase', 'Motion'],
    url: 'https://sunflagglobalhospital.com',
    photo: 'hospital',
    cover: 'sunflag',
    mobile: 'sunflag-mobile',
    gallery: ['sunflag-specialities'],
    tint: '#12307f',
    featured: true,
    availability: 'live',
  },
  {
    id: 'ease-germany',
    title: 'Ease Germany',
    category: 'Education Management and Consultancy Platform',
    group: 'Web platforms',
    type: 'Client project',
    description: 'Role-based learning platform for students, schools and staff preparing for Germany.',
    stack: ['Next.js', 'React'],
    url: 'https://portal.easegermany.com',
    photo: 'campus',
    cover: 'ease',
    mobile: 'ease-mobile',
    gallery: [],
    tint: '#e6dac7',
    featured: true,
    availability: 'sign-in',
  },
  {
    id: 'educrek',
    title: 'EduCrek',
    category: 'EdTech and Internship Platform',
    group: 'Web platforms',
    type: 'Client project',
    description: 'Internship platform where students choose a track, apply and enrol online.',
    stack: ['React', 'Firebase', 'Motion'],
    url: 'https://educrek.in',
    photo: 'lecture',
    cover: 'educrek',
    mobile: 'educrek-mobile',
    gallery: ['educrek-tracks'],
    tint: '#1c2440',
    featured: true,
    availability: 'live',
  },
  {
    id: 'medstock',
    title: 'MedStock',
    category: 'Inventory Management Software',
    group: 'Business software',
    type: 'Internal product',
    description: 'Medicine inventory and expiry tracking for store staff.',
    stack: ['Next.js', 'React', 'Supabase'],
    url: 'https://medical.vercittycreations.in',
    photo: 'pharmacy',
    cover: 'medstock',
    mobile: 'medstock-mobile',
    gallery: [],
    tint: '#cfe0d9',
    featured: true,
    availability: 'sign-in',
  },
  {
    id: 'vercitty-hq',
    title: 'Vercitty HQ',
    category: 'Internal Business Management Software',
    group: 'Business software',
    type: 'Internal product',
    description: 'The workspace we built to run our own studio: work tracking, leads and team collaboration.',
    stack: ['React', 'Supabase'],
    url: 'https://hq.vercittycreations.in',
    photo: 'workspace',
    cover: 'hq',
    mobile: 'hq-mobile',
    gallery: [],
    tint: '#d4d6e4',
    featured: true,
    availability: 'sign-in',
  },
  {
    id: 'estate',
    title: 'Luxury Real Estate',
    category: 'Property Website with 3D',
    group: 'Websites',
    type: 'Concept project',
    description: 'Property listings with an interactive 3D showcase.',
    stack: ['React', 'Three.js', 'Motion'],
    url: 'https://luxury-real-estate-3d.vercel.app/',
    photo: 'residence',
    cover: 'estate',
    gallery: [],
    tint: '#dcd9c9',
    featured: false,
    availability: 'live',
  },
  {
    id: 'diary',
    title: 'Personal Diary',
    category: 'Productivity Web App',
    group: 'Web platforms',
    type: 'Concept project',
    description: 'A private diary for notes, tasks and daily planning.',
    stack: ['React', 'Firebase'],
    url: 'https://quit-desktop.vercel.app/',
    photo: 'journal',
    cover: 'diary',
    gallery: [],
    tint: '#2b2c45',
    featured: false,
    availability: 'live',
  },
  {
    id: 'trader-hub',
    title: 'Trader Hub',
    category: 'Trading Simulator',
    group: 'Web platforms',
    type: 'Concept project',
    description: 'Practise trading strategies with simulated prices and a virtual balance.',
    stack: ['React', 'Firebase', 'Recharts'],
    url: 'https://trade-app-beige.vercel.app/',
    photo: 'markets',
    cover: 'trade',
    gallery: [],
    tint: '#cfd5e2',
    featured: false,
    availability: 'live',
  },
  {
    id: 'forgex',
    title: 'Forgex Gym',
    category: 'Fitness Website',
    group: 'Websites',
    type: 'Concept project',
    description: 'Training programmes and progress tracking for a performance gym.',
    stack: ['React', 'Recharts', 'Motion'],
    url: 'https://forgex-gym.vercel.app/',
    photo: 'gym',
    cover: 'forgex',
    gallery: [],
    tint: '#2a2c4a',
    featured: false,
    availability: 'live',
  },
  {
    id: 'health-care',
    title: 'Health Care+',
    category: 'Clinic Website',
    group: 'Websites',
    type: 'Concept project',
    description: 'Clinic website with services, doctors and appointment requests.',
    stack: ['React', 'Motion'],
    url: 'https://health-web-app-liard.vercel.app/',
    photo: 'clinic',
    cover: 'health',
    gallery: [],
    tint: '#cbdfec',
    featured: false,
    availability: 'live',
  },
  {
    id: 'saas',
    title: 'SaaS Platform',
    category: 'Product Marketing Website',
    group: 'Websites',
    type: 'Concept project',
    description: 'Landing site for a team software product.',
    stack: ['React', 'Recharts', 'Motion'],
    url: 'https://saaswebdemo2026.vercel.app/',
    photo: 'facade',
    cover: 'saas',
    gallery: [],
    tint: '#d9daf0',
    featured: false,
    availability: 'live',
  },
  {
    id: 'video',
    title: 'Video Editing Portfolio',
    category: 'Video Editing and Motion Graphics',
    group: 'Video',
    type: 'Video work',
    description: 'Edited videos and motion graphics, collected in one folder.',
    stack: [],
    url: 'https://drive.google.com/drive/folders/1j1CxiaNh97vioBpx4DlRDS3ZYtpwPRPc',
    photo: 'projector',
    cover: null,
    gallery: [],
    tint: '#171717',
    featured: false,
    availability: 'live',
  },
];

export const projectById = (id: string) => projects.find((project) => project.id === id)!;
