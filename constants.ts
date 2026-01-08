
import { Job, Post, User } from './types';

export const ALL_SKILLS = [
  'React', 'Node.js', 'TypeScript', 'Figma', 'AWS', 'Arquitetura de Sistemas', 'Next.js', 'GraphQL', 'Tailwind CSS', 'Pesquisa UX', 'Python', 'Docker', 'Kubernetes'
];

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Ana Silva',
    role: 'Líder Técnica na GlobalPay',
    avatar: 'https://i.pravatar.cc/150?u=ana',
    bio: 'Apaixonada por arquitetura de sistemas escaláveis e liderança de times de alta performance.',
    skills: ['Node.js', 'Arquitetura de Sistemas', 'AWS'],
    connectionsCount: 1240,
    level: 12,
    xp: 15600,
    verifiedSkills: [{ skill: 'Arquitetura de Sistemas', score: 98, date: '2023-10-12' }],
    influenceScore: 850,
    experiences: [],
    education: [],
    preferences: {
      targetRoles: ['Líder Técnico', 'Engenheiro Staff'],
      minSalary: '18000',
      workModels: ['Remoto', 'Híbrido'],
      contractTypes: ['CLT', 'PJ'],
      industries: ['Fintech']
    },
    completeness: 90,
    tier: 'Gold'
  },
  {
    id: 'u2',
    name: 'Carlos Mendes',
    role: 'Designer UX Sênior',
    avatar: 'https://i.pravatar.cc/150?u=carlos',
    bio: 'Criando experiências digitais que transformam a vida dos usuários.',
    skills: ['Figma', 'Pesquisa UX'],
    connectionsCount: 850,
    level: 8,
    xp: 7800,
    verifiedSkills: [{ skill: 'Figma', score: 92, date: '2023-11-05' }],
    influenceScore: 620,
    experiences: [],
    education: [],
    preferences: {
      targetRoles: ['Designer de Produto Sênior'],
      minSalary: '12000',
      workModels: ['Remoto'],
      contractTypes: ['CLT'],
      industries: ['Design', 'SaaS']
    },
    completeness: 85,
    tier: 'Free'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    author: MOCK_USERS[0],
    content: 'Acabei de utilizar o simulador de entrevista do WorkLink e o feedback da IA sobre minha clareza técnica foi incrível! 🚀 Recomendo a todos que estão se preparando para novos desafios.',
    likes: 42,
    comments: 12,
    shares: 5,
    createdAt: '2h atrás'
  },
  {
    id: 'p2',
    author: MOCK_USERS[1],
    content: 'Dica do dia: O segredo de um bom portfólio não é a quantidade de projetos, mas a profundidade do processo de design apresentado. #UXDesign #Carreira',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&w=800&q=80',
    likes: 128,
    comments: 24,
    shares: 18,
    createdAt: '5h atrás'
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Engenheiro Frontend Sênior',
    company: 'TechNova',
    location: 'São Paulo, SP (Híbrido)',
    salary: 'R$ 15.000 - R$ 22.000',
    type: 'CLT / Integral',
    description: 'Buscamos especialista em React e Next.js para liderar o desenvolvimento de nossa plataforma SaaS focada em inteligência artificial.',
    postedAt: '2 dias atrás',
    skills: ['React', 'TypeScript', 'Tailwind', 'GraphQL'],
    logo: 'https://picsum.photos/seed/tech1/100/100',
    viewsCount: 1240,
    applicantsCount: 45,
    isHot: true,
    isSponsored: true,
    matchScore: 92,
    coordinates: { lat: -23.5505, lng: -46.6333 }
  },
  {
    id: '2',
    title: 'Designer de Produto UI/UX',
    company: 'CreativeFlow',
    location: 'Remoto',
    salary: 'R$ 8.000 - R$ 12.000',
    type: 'Remoto',
    description: 'Design de interfaces intuitivas para aplicativos mobile e web focados em fintech de alto tráfego.',
    postedAt: 'Hoje',
    skills: ['Figma', 'Pesquisa UX', 'Prototipagem'],
    logo: 'https://picsum.photos/seed/design2/100/100',
    viewsCount: 850,
    applicantsCount: 12,
    isHot: false,
    matchScore: 78,
    coordinates: { lat: -23.5596, lng: -46.6580 }
  }
];

export const TRENDS_DATA = [
  { name: 'Jan', tech: 4000, saude: 2400, financas: 2400 },
  { name: 'Fev', tech: 3000, saude: 1398, financas: 2210 },
  { name: 'Mar', tech: 2000, saude: 9800, financas: 2290 },
  { name: 'Abr', tech: 2780, saude: 3908, financas: 2000 },
];
