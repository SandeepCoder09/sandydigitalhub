export interface PortfolioProjectItem {
  id: string;
  title: string;
  category: 'Web & UI' | 'Interactive & 3D' | 'Apps & PWAs' | 'Tools & Learning';
  tag: string;
  description: string;
  image: string;
  technologies: string[];
  href?: string;
  external?: boolean;
  featured?: boolean;
}

export const PORTFOLIO_PROFILE = {
  brand: 'SANDY CODER',
  subtitle: 'Developer Portfolio',
  name: 'Sandy',
  fullName: 'Sandeep',
  role: 'UI/UX Designer & Fullstack Developer',
  location: 'Kanpur, Uttar Pradesh · Available Remote',
  responseTime: 'Within 24 hours',
  profileImage: '/portfolio/profile2.jpg',
  aboutImage: '/portfolio/sandy-portrait-new.jpg',
  logoImage: '/wolf-logo-icon.png',
  instagramUrl: 'https://www.instagram.com/sandycoder01/',
  instagramHandle: '@sandycoder01',
  bio: [
    "I'm a passionate UI/UX designer and fullstack developer focused on crafting smooth, interactive, and accessible digital experiences. My work merges design thinking and clean code to create products that don't just look great — they feel great to use.",
    'I take projects from wireframe to working product, handling everything from visual identity to full-stack implementation.',
  ],
  frontendSkills: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Responsive Design',
    'Web Animations',
    'Accessibility',
  ],
  backendAndTools: [
    'Node.js',
    'Express',
    'MongoDB',
    'Firebase',
    'REST APIs',
    'Figma',
    'UI/UX Design',
    'SEO',
    'Performance Optimization',
    'Git & Vercel',
  ],
  skillHighlights: [
    { label: 'HTML & CSS', percent: 100 },
    { label: 'UI/UX Design', percent: 90 },
    { label: 'JavaScript', percent: 85 },
  ],
  capabilities: [
    {
      title: 'Web Design',
      description:
        'Modern, futuristic, and responsive designs crafted to captivate visitors and communicate clearly.',
    },
    {
      title: 'UI/UX Design',
      description:
        'Seamless and interactive interfaces designed for intuitive, accessible user experiences.',
    },
    {
      title: 'Frontend Development',
      description:
        'High-performance, pixel-accurate code built with React, Next.js, TypeScript, and modern web standards.',
    },
    {
      title: 'Full-Stack Builds',
      description:
        'End-to-end web applications powered by Node.js, Express, Firebase, and MongoDB backends.',
    },
  ],
};

export const PORTFOLIO_PROJECTS: PortfolioProjectItem[] = [
  {
    id: 'mind-arena',
    title: 'Mind Arena',
    category: 'Interactive & 3D',
    tag: 'Flagship Platform',
    description:
      'Six playable cognitive games spanning reflexes, spatial memory, scanning velocity, logic, and visual perception — live inside SANDY DIGITAL HUB.',
    image: '/portfolio/mind-arena-new.jpg',
    technologies: ['Next.js', 'TypeScript', 'Three.js', 'React'],
    href: '/mind-arena',
    featured: true,
  },
  {
    id: 'binary-language-hub',
    title: 'Binary Language Hub',
    category: 'Tools & Learning',
    tag: 'Interactive Learning',
    description:
      'Complete binary transcoder, terminal boot animation, 13 computing lessons, and 77-question quiz engine migrated natively into this platform.',
    image: '/games/number-sprint.jpg',
    technologies: ['Next.js', 'TypeScript', 'Canvas API', 'localStorage'],
    href: '/binary-language-hub',
    featured: true,
  },
  {
    id: '3d-portfolio',
    title: '3D Portfolio',
    category: 'Interactive & 3D',
    tag: '3D / Interactive',
    description:
      'Futuristic interactive portfolio featuring immersive 3D design elements and spatial motion.',
    image: '/portfolio/portfolio3d-new.jpg',
    technologies: ['3D Web', 'JavaScript', 'CSS3', 'Animation'],
    href: 'https://sandeepcoder09.github.io/3DPortfolioBySandy/',
    external: true,
  },
  {
    id: 'mohalla',
    title: 'Mohalla App',
    category: 'Apps & PWAs',
    tag: 'Community PWA',
    description:
      'Progressive Web App connecting local communities so residents can share news, events, and resources in a secure, user-friendly space.',
    image: '/portfolio/mohalla.jpg',
    technologies: ['PWA', 'Full-Stack', 'Responsive UI'],
    href: 'https://mohalla-app.onrender.com',
    external: true,
  },
  {
    id: 'budgetmate',
    title: 'BudgetMate',
    category: 'Apps & PWAs',
    tag: 'Finance App',
    description:
      'Track income, expenses, and personal finances with a clean dashboard interface and Firebase authentication.',
    image: '/portfolio/BudgeMateLogo.jpg',
    technologies: ['JavaScript', 'Firebase', 'Dashboard UI'],
  },
  {
    id: 'neon-calculator',
    title: 'Neon Calculator',
    category: 'Tools & Learning',
    tag: 'Web Utility',
    description:
      'Sleek neon-themed calculator with dual modes, full keyboard input support, and smart calculation history.',
    image: '/portfolio/cal.jpg',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    href: 'https://calcbysandy.vercel.app/',
    external: true,
  },
  {
    id: 'sh-hunger-point',
    title: 'SH — The Hunger Point',
    category: 'Apps & PWAs',
    tag: 'Food App',
    description:
      'Fast-food ordering web application featuring Firebase authentication, modern UI, and responsive mobile layout.',
    image: '/portfolio/hunger-point-new.jpg',
    technologies: ['Firebase', 'Responsive UI', 'Web App'],
  },
  {
    id: 'habit-mover',
    title: 'Habit Mover',
    category: 'Apps & PWAs',
    tag: 'Productivity PWA',
    description:
      'Minimalist habit-tracking Progressive Web App built for daily productivity and long-term consistency.',
    image: '/portfolio/habitmover.png',
    technologies: ['PWA', 'JavaScript', 'UX Design'],
    href: 'https://habitmover.vercel.app',
    external: true,
  },
  {
    id: 'qr-gendecoder',
    title: 'QR GenDecoder',
    category: 'Tools & Learning',
    tag: 'QR Gen & Dec',
    description:
      'Minimalist QR code generator and decoder crafted for fast everyday utility workflows.',
    image: '/portfolio/qr-gendecoder-new.jpg',
    technologies: ['JavaScript', 'Web Tool', 'UI Design'],
    href: 'https://qrgendecoder.vercel.app',
    external: true,
  },
  {
    id: 'website-design',
    title: 'Website Design Collection',
    category: 'Web & UI',
    tag: 'Web Design',
    description:
      'Modern, elegant, and responsive layouts crafted for clients with sharp attention to typographic and visual detail.',
    image: '/games/memory-matrix.jpg',
    technologies: ['UI/UX', 'Figma', 'Responsive CSS'],
  },
];
