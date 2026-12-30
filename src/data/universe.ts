export type UniverseProjectStatus = 'Live' | 'Details pending';

export interface UniverseProject {
  slug: string;
  name: string;
  category: string;
  description: string;
  status: UniverseProjectStatus;
  technologies: string[];
  demoUrl?: string;
  sourceUrl?: string;
  visual: 'arena' | 'community' | 'finance' | 'learning' | 'portfolio' | 'universe';
}

export const universeProjects: UniverseProject[] = [
  {
    slug: 'mind-arena',
    name: 'Mind Arena',
    category: 'Interactive games',
    description:
      'Six playable browser challenges for reflexes, memory, speed, logic, and visual perception.',
    status: 'Live',
    technologies: ['Next.js', 'TypeScript', 'React', 'Three.js'],
    demoUrl: '/mind-arena',
    visual: 'arena',
  },
  {
    slug: 'binary-language-hub',
    name: 'Binary Language Hub',
    category: 'Learning platform',
    description:
      'Complete interactive binary translator, 13-module computing curriculum, terminal boot sequence, and 77-question quiz engine.',
    status: 'Live',
    technologies: ['Next.js', 'TypeScript', 'Canvas API', 'localStorage'],
    demoUrl: '/binary-language-hub',
    sourceUrl: 'https://github.com/SandeepCoder09/binarylanguagehub',
    visual: 'learning',
  },
  {
    slug: 'developer-portfolio',
    name: 'Sandy Coder Portfolio',
    category: 'Portfolio',
    description:
      'Personal developer portfolio showcasing UI/UX design, fullstack engineering, full-stack builds, and real project screenshots.',
    status: 'Live',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    demoUrl: '/portfolio',
    sourceUrl: 'https://github.com/SandeepCoder09/Sandy-s-Portfolio',
    visual: 'portfolio',
  },
  {
    slug: 'sandy-digital-hub',
    name: 'Sandy Digital Hub',
    category: 'Digital platform',
    description:
      'The futuristic home for interactive challenges, practical browser tools, learning resources, and developer projects.',
    status: 'Live',
    technologies: ['Next.js', 'React', 'TypeScript', 'MongoDB'],
    demoUrl: '/',
    sourceUrl: 'https://github.com/SandeepCoder09/sandydigitalhub',
    visual: 'universe',
  },
  {
    slug: 'mohalla-app',
    name: 'Mohalla App',
    category: 'Community PWA',
    description:
      'A Progressive Web App connecting local communities so residents can share news, events, and neighborhood resources.',
    status: 'Live',
    technologies: ['PWA', 'Web App', 'Community Platform'],
    demoUrl: 'https://mohalla-app.onrender.com',
    visual: 'community',
  },
  {
    slug: 'budgetmate',
    name: 'BudgetMate',
    category: 'Finance app',
    description:
      'Track income, expenses, and personal finances through a clean dashboard interface.',
    status: 'Live',
    technologies: ['JavaScript', 'Firebase', 'Dashboard UI'],
    visual: 'finance',
  },
  {
    slug: 'sara-ai',
    name: 'SARA Ai Operating System',
    category: 'AI & automation',
    description:
      'An AI voice and text platform for automated client interactions and business operations.',
    status: 'Live',
    technologies: ['Next.js', 'TypeScript', 'Groq Llama', 'ElevenLabs'],
    demoUrl: 'https://saraai.vercel.app/dashboard/voice',
    visual: 'universe',
  },
];

export interface UniverseArticle {
  slug: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate';
  readTime: string;
  excerpt: string;
  published: string;
  sections: { heading: string; paragraphs: string[]; code?: string }[];
}

export const universeArticles: UniverseArticle[] = [
  {
    slug: 'how-the-web-works',
    title: 'How the web works: a friendly first map',
    category: 'Web Development',
    level: 'Beginner',
    readTime: '5 min read',
    excerpt:
      'Follow a browser request from a URL to a page, and learn what servers, DNS, and HTML each contribute.',
    published: 'Learning guide',
    sections: [
      {
        heading: 'A browser is a conversation starter',
        paragraphs: [
          'When you enter a web address, your browser first resolves the domain to a server address. It then asks that server for a resource, usually over HTTPS, and receives a response.',
          'The response may include HTML, stylesheets, scripts, images, or data. The browser combines those pieces to render the page and make its controls interactive.',
        ],
      },
      {
        heading: 'The three familiar building blocks',
        paragraphs: [
          'HTML describes the content and its meaning. CSS controls how that content looks and responds to different screen sizes. JavaScript adds behavior, from a menu toggle to a real-time search.',
        ],
        code: '<!doctype html>\n<html lang="en">\n  <body>\n    <h1>Hello, web</h1>\n  </body>\n</html>',
      },
      {
        heading: 'A good first experiment',
        paragraphs: [
          'Change one thing at a time: add a heading, style it, then attach a small interaction. Open the browser developer tools to inspect the request and see how the document changes.',
        ],
      },
    ],
  },
  {
    slug: 'semantic-html-basics',
    title: 'Semantic HTML: structure before styling',
    category: 'HTML',
    level: 'Beginner',
    readTime: '4 min read',
    excerpt:
      'Use elements that explain their purpose to browsers, assistive technology, and the next person reading your code.',
    published: 'Learning guide',
    sections: [
      {
        heading: 'Choose meaning, not appearance',
        paragraphs: [
          'A heading should be a heading because it names a section, not because it happens to look large. A button should trigger an action; a link should navigate somewhere. Native HTML gives these elements keyboard and accessibility behavior for free.',
          'Build a page outline with header, nav, main, section, article, and footer where they genuinely fit. Avoid adding landmarks just to decorate a layout.',
        ],
      },
      {
        heading: 'A useful checklist',
        paragraphs: [
          'Keep heading levels in a sensible order, write descriptive link text, label form controls, and provide useful alternative text for informative images. Decorative imagery should not create noise for screen readers.',
        ],
        code: '<main>\n  <article aria-labelledby="story-title">\n    <h1 id="story-title">A useful title</h1>\n    <p>Content begins here.</p>\n  </article>\n</main>',
      },
    ],
  },
  {
    slug: 'javascript-small-steps',
    title: 'JavaScript gets easier when you start small',
    category: 'JavaScript',
    level: 'Beginner',
    readTime: '6 min read',
    excerpt:
      'A practical way to break an interface interaction into input, state, and output before writing code.',
    published: 'Learning guide',
    sections: [
      {
        heading: 'Name the interaction',
        paragraphs: [
          'Start with one sentence: “When the visitor types a query, show only matching tools.” That sentence reveals the input, the rule, and the visible output before implementation begins.',
          'Keep the state small and predictable. For search, the query is state; the filtered list is derived from that query and the source data.',
        ],
        code: 'const visibleItems = items.filter((item) =>\n  item.title.toLowerCase().includes(query.toLowerCase())\n);',
      },
      {
        heading: 'Make behavior easy to verify',
        paragraphs: [
          'Try a normal query, an empty query, mixed capitalization, and a query with no results. Small edge cases quickly reveal whether the interaction behaves as intended.',
        ],
      },
    ],
  },
  {
    slug: 'responsive-layout-principles',
    title: 'Responsive layouts that adapt, not shrink',
    category: 'CSS',
    level: 'Intermediate',
    readTime: '5 min read',
    excerpt:
      'Use fluid sizing, content-led breakpoints, and deliberate mobile interactions to make a layout feel native everywhere.',
    published: 'Learning guide',
    sections: [
      {
        heading: 'Let content set the breakpoint',
        paragraphs: [
          'A breakpoint is useful when the current composition stops working—not simply because a device has a familiar width. Watch for navigation wrapping, text lines becoming uncomfortable, or a two-column layout becoming cramped.',
          'Fluid type and spacing can handle many in-between widths without additional breakpoints. CSS grid and flex layouts often adapt naturally when given sensible minimum sizes.',
        ],
        code: '.layout {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));\n  gap: clamp(1rem, 3vw, 2rem);\n}',
      },
      {
        heading: 'Test the experience, not just the pixels',
        paragraphs: [
          'Check keyboard focus, touch target size, reduced-motion settings, zoom, and long labels. On small screens, simplify the interaction model rather than merely compressing the desktop version.',
        ],
      },
    ],
  },
];

export const learningTracks = [
  {
    title: 'Binary & computer foundations',
    topics: ['Base-2', 'ASCII', 'Logic Gates'],
    description: 'Explore 13 interactive lessons and 77 quiz drills inside Binary Language Hub.',
    article: 'how-the-web-works',
    href: '/binary-language-hub',
    tone: 'violet',
  },
  {
    title: 'Web foundations',
    topics: ['HTML', 'CSS', 'JavaScript'],
    description: 'Build a clear mental model of pages, styles, and browser behavior.',
    article: 'how-the-web-works',
    tone: 'cyan',
  },
  {
    title: 'Accessible interfaces',
    topics: ['Semantic HTML', 'Keyboard UX', 'Responsive design'],
    description: 'Create interfaces that work across devices, input methods, and assistive technology.',
    article: 'semantic-html-basics',
    tone: 'amber',
  },
  {
    title: 'Modern UI engineering',
    topics: ['React', 'APIs', 'Backend concepts'],
    description: 'Continue from browser fundamentals into component-based applications.',
    article: 'responsive-layout-principles',
    tone: 'green',
  },
];

export const universeDestinations = [
  { href: '/mind-arena', label: 'Mind Arena', descriptor: 'Play with your focus', number: '01', color: 'violet', icon: '✳' },
  { href: '/binary-language-hub', label: 'Binary Hub', descriptor: 'Decode the digital world', number: '02', color: 'purple', icon: '01' },
  { href: '/portfolio', label: 'Portfolio', descriptor: 'Meet the maker', number: '03', color: 'violet', icon: '◇' },
  { href: '/projects', label: 'Projects', descriptor: 'Things made real', number: '04', color: 'cyan', icon: '◈' },
  { href: '/tools', label: 'Tools', descriptor: 'Small tools, big help', number: '05', color: 'green', icon: '⌘' },
  { href: '/learning', label: 'Learning', descriptor: 'Follow a new thread', number: '06', color: 'blue', icon: '⌁' },
  { href: '/experiments', label: 'Experiments', descriptor: 'A work in progress', number: '07', color: 'orange', icon: '✧' },
];
