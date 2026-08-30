export const brandAlt =
  'TRIVA AI — Tactical Robotic Intelligence & Vision Assistant. See. Think. Act.';

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/prototype', label: 'Prototype' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-phase-1-starts-with-cardboard',
    title: 'Why Phase 1 starts with cardboard',
    excerpt:
      'A rapid prototype is a place to learn. Here is why TRIVA AI begins with an adaptable upper body instead of a finished enclosure.',
    category: 'Build log',
    date: 'August 30, 2026',
    readTime: '4 min read',
    author: 'Varun Pyasi',
    featured: true,
    sections: [
      {
        heading: 'Build the questions before the shell',
        paragraphs: [
          'The first TRIVA AI prototype is intentionally practical: a cardboard upper body mounted on a 6WD mobile chassis. The head, chest, arms, hands, eyes, and speaker give us the physical spaces needed to explore interaction without pretending the enclosure is final.',
          'Cardboard keeps the learning loop short. A part can move, a joint can change, and the proportions can evolve while the system is still teaching us what the final design needs to become.',
        ],
      },
      {
        heading: 'What Phase 1 needs to prove',
        paragraphs: [
          'Phase 1 is about bringing movement, expression, perception, and communication together in one embodied prototype. The goal is not surface polish. The goal is dependable coordination between the mobile base and the upper body.',
        ],
        bullets: [
          'A mobile 6WD platform that can be controlled predictably.',
          'Servo-driven movement for the head, arms, hands, and other upper-body parts.',
          'A physical form that is easy to modify as experiments reveal better choices.',
          'A clear foundation for future perception, reasoning, and interaction work.',
        ],
      },
      {
        heading: 'Keeping the open decisions open',
        paragraphs: [
          'The final camera, sensors, motor drivers, power system, microphones, and main AI computer have not been selected. That is deliberate. We will document those choices when testing provides enough evidence to make them responsibly.',
          'This build journal will show that process as it happens: the useful results, the failed ideas, and the decisions that move TRIVA AI forward.',
        ],
      },
    ],
  },
  {
    slug: 'how-the-6wd-base-fits-the-prototype',
    title: 'How the 6WD base fits the TRIVA AI prototype',
    excerpt:
      'A practical overview of the mobile foundation, the ESP32-C6 control role, and the boundaries we are defining before choosing the remaining hardware.',
    category: 'How we build',
    date: 'August 30, 2026',
    readTime: '5 min read',
    author: 'Varun Pyasi',
    sections: [
      {
        heading: 'A mobile foundation for embodied intelligence',
        paragraphs: [
          'TRIVA AI is not being designed as a voice assistant fixed to a desk. The prototype needs a body that can occupy space, turn toward people, move to a useful position, and coordinate motion with communication.',
          'The current 6WD RC chassis gives Phase 1 a stable mobile foundation while the upper body remains easy to rebuild.',
        ],
      },
      {
        heading: 'The ESP32-C6 control role',
        paragraphs: [
          'The ESP32-C6 is planned as the controller for the six drive motors. Its job is to turn higher-level movement intentions into controlled motion at the base.',
          'The exact motor driver and power design are still being evaluated, so the interface is being treated as a clear boundary rather than tied to an unselected part.',
        ],
        bullets: [
          'Receive a movement command.',
          'Apply direction and speed limits.',
          'Coordinate the six drive motors through the selected driver system.',
          'Stop safely when a command ends or a fault is detected.',
        ],
      },
      {
        heading: 'What we will share next',
        paragraphs: [
          'Upcoming build notes will break the prototype into understandable systems: mobile control, servo articulation, perception, audio, and the software layer that helps them work together.',
        ],
      },
    ],
  },
  {
    slug: 'see-think-act-design-principle',
    title: 'See. Think. Act. is more than a tagline',
    excerpt:
      'The three-part principle that keeps every TRIVA AI experiment connected to the same product vision.',
    category: 'Vision',
    date: 'August 30, 2026',
    readTime: '3 min read',
    author: 'Varun Pyasi',
    sections: [
      {
        heading: 'See the world around it',
        paragraphs: [
          'An embodied assistant needs awareness of people, objects, and the space it moves through. Seeing is not only about capturing an image; it is about turning perception into useful context.',
        ],
      },
      {
        heading: 'Think with context',
        paragraphs: [
          'Reasoning connects perception with language, memory, and decisions. TRIVA AI aims to communicate naturally while choosing actions that fit the moment and the physical environment.',
        ],
      },
      {
        heading: 'Act through a physical system',
        paragraphs: [
          'Movement, gestures, and physical responses make intelligence present in the real world. Every Phase 1 experiment should strengthen at least one of these three capabilities while helping them work as a single system.',
        ],
      },
    ],
  },
];

export const founders = [
  { name: 'Varun Pyasi', role: 'Founder', initials: 'VP' },
  { name: 'Trina Pyasi', role: 'Founder', initials: 'TP' },
];

export const contact = {
  name: 'Varun Pyasi',
  emailDisplay: 'v••••••••••@gmail.com',
  phoneDisplay: '+91 95••• ••826',
};
