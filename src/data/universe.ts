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
    description: 'Six playable browser challenges for reflexes, memory, speed, logic, and visual perception.',
    status: 'Live',
    technologies: ['Next.js', 'TypeScript', 'React'],
    demoUrl: '/mind-arena',
    visual: 'arena',
  },
  {
    slug: 'mohalla-app',
    name: 'Mohalla App',
    category: 'Community app',
    description: 'A featured project in the creator’s collection. Public feature notes and a demo are not yet available.',
    status: 'Details pending',
    technologies: [],
    visual: 'community',
  },
  {
    slug: 'arthix-tracker',
    name: 'Arthix Tracker',
    category: 'Application',
    description: 'A featured project in the creator’s collection. Public feature notes and a demo are not yet available.',
    status: 'Details pending',
    technologies: [],
    visual: 'finance',
  },
  {
    slug: 'binary-language-hub',
    name: 'Binary Language Hub',
    category: 'Learning project',
    description: 'A featured project in the creator’s collection. Public feature notes and a demo are not yet available.',
    status: 'Details pending',
    technologies: [],
    visual: 'learning',
  },
  {
    slug: 'developer-portfolio',
    name: 'Personal Developer Portfolio',
    category: 'Portfolio',
    description: 'A personal showcase for selected development work and experiments.',
    status: 'Live',
    technologies: ['Web development'],
    demoUrl: 'https://sandycoder.vercel.app',
    visual: 'portfolio',
  },
  {
    slug: 'sandy-digital-hub',
    name: 'Sandy Digital Hub',
    category: 'Digital universe',
    description: 'The evolving home for browser games, practical tools, projects, and learning resources.',
    status: 'Live',
    technologies: ['Next.js', 'React', 'TypeScript', 'MongoDB'],
    demoUrl: '/',
    visual: 'universe',
  },
  {
    slug: 'sara-ai',
    name: 'SARA Ai Operating System',
    category: 'AI & automation',
    description: 'An AI voice and text platform for automated client interactions and business operations.',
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
    excerpt: 'Follow a browser request from a URL to a page, and learn what servers, DNS, and HTML each contribute.',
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
    excerpt: 'Use elements that explain their purpose to browsers, assistive technology, and the next person reading your code.',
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
    excerpt: 'A practical way to break an interface interaction into input, state, and output before writing code.',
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
    excerpt: 'Use fluid sizing, content-led breakpoints, and deliberate mobile interactions to make a layout feel native everywhere.',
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
  { title: 'Web foundations', topics: ['HTML', 'CSS', 'JavaScript'], description: 'Build a clear mental model of pages, styles, and browser behavior.', article: 'how-the-web-works', tone: 'cyan' },
  { title: 'Accessible interfaces', topics: ['Semantic HTML', 'Keyboard UX', 'Responsive design'], description: 'Create interfaces that work across devices, input methods, and assistive technology.', article: 'semantic-html-basics', tone: 'violet' },
  { title: 'JavaScript practice', topics: ['State', 'Events', 'Data'], description: 'Turn small, clearly defined interactions into maintainable code.', article: 'javascript-small-steps', tone: 'amber' },
  { title: 'Modern UI engineering', topics: ['React', 'APIs', 'Backend concepts'], description: 'Continue from browser fundamentals into component-based applications.', article: 'responsive-layout-principles', tone: 'green' },
];

export const universeDestinations = [
  { href: '/portfolio', label: 'Portfolio', descriptor: 'Meet the maker', number: '01', color: 'violet', icon: '◇' },
  { href: '/projects', label: 'Projects', descriptor: 'Things made real', number: '02', color: 'cyan', icon: '◈' },
  { href: '/games', label: 'Games', descriptor: 'Play with your focus', number: '03', color: 'amber', icon: '✳' },
  { href: '/tools', label: 'Tools', descriptor: 'Small tools, big help', number: '04', color: 'green', icon: '⌘' },
  { href: '/learning', label: 'Learning', descriptor: 'Follow a new thread', number: '05', color: 'blue', icon: '⌁' },
  { href: '/articles', label: 'Articles', descriptor: 'Ideas worth exploring', number: '06', color: 'pink', icon: '▤' },
  { href: '/experiments', label: 'Experiments', descriptor: 'A work in progress', number: '07', color: 'orange', icon: '✧' },
];
