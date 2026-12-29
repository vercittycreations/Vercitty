import type { PhotoName } from './photos';

export interface Project {
  id: string;
  title: string;
  category: string;
  /** Filter on the Work page; filters are built from the groups in use, so none can be empty */
  group: 'Websites' | 'Web platforms' | 'Business software' | 'Video';
  url: string;
  /** Illustrative cover photograph; never the client's own premises */
  photo: PhotoName;
}

export const projects: Project[] = [
  {
    id: 'sunflag',
    title: 'SunFlag Global Hospital',
    category: 'Healthcare Website and CMS',
    group: 'Websites',
    url: 'https://sunflagglobalhospital.com',
    photo: 'hospital',
  },
  {
    id: 'ease-germany',
    title: 'Ease Germany',
    category: 'Education Management and Consultancy Platform',
    group: 'Web platforms',
    url: 'https://portal.easegermany.com',
    photo: 'campus',
  },
  {
    id: 'educrek',
    title: 'EduCrek',
    category: 'EdTech and Internship Platform',
    group: 'Web platforms',
    url: 'https://educrek.in',
    photo: 'lecture',
  },
  {
    id: 'medstock',
    title: 'MedStock',
    category: 'Inventory Management Software',
    group: 'Business software',
    url: 'https://medical.vercittycreations.in',
    photo: 'pharmacy',
  },
  {
    id: 'vercitty-hq',
    title: 'Vercitty HQ',
    category: 'Internal Business Management Software',
    group: 'Business software',
    url: 'https://hq.vercittycreations.in',
    photo: 'workspace',
  },
  {
    id: 'estate',
    title: 'Luxury Real Estate',
    category: 'Property Website with 3D',
    group: 'Websites',
    url: 'https://luxury-real-estate-3d.vercel.app/',
    photo: 'residence',
  },
  {
    id: 'diary',
    title: 'Personal Diary',
    category: 'Productivity Web App',
    group: 'Web platforms',
    url: 'https://quit-desktop.vercel.app/',
    photo: 'journal',
  },
  {
    id: 'trader-hub',
    title: 'Trader Hub',
    category: 'Trading Simulator',
    group: 'Web platforms',
    url: 'https://trade-app-beige.vercel.app/',
    photo: 'markets',
  },
  {
    id: 'forgex',
    title: 'Forgex Gym',
    category: 'Fitness Website',
    group: 'Websites',
    url: 'https://forgex-gym.vercel.app/',
    photo: 'gym',
  },
  {
    id: 'health-care',
    title: 'Health Care+',
    category: 'Clinic Website',
    group: 'Websites',
    url: 'https://health-web-app-liard.vercel.app/',
    photo: 'clinic',
  },
  {
    id: 'saas',
    title: 'SaaS Platform',
    category: 'Product Marketing Website',
    group: 'Websites',
    url: 'https://saaswebdemo2026.vercel.app/',
    photo: 'facade',
  },
  {
    id: 'video',
    title: 'Video Editing Portfolio',
    category: 'Video Editing and Motion Graphics',
    group: 'Video',
    url: 'https://drive.google.com/drive/folders/1j1CxiaNh97vioBpx4DlRDS3ZYtpwPRPc',
    photo: 'projector',
  },
];

export const projectById = (id: string) => projects.find((project) => project.id === id)!;
