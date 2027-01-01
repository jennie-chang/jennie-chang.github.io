export const email = 'hua-chen.chang.2026@marshall.usc.edu'

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'project', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type LinkIcon = 'linkedin' | 'instagram'

type WorkBase = {
  mark?: string
  company: string
  qualifier?: string
  role: string
  date: string
  bullets: string[]
}

export type WorkItem =
  | (WorkBase & {
      id: string
      action: 'sonia'
    })
  | (WorkBase & {
      action: 'links'
      links: { href: string; label: string; icon: LinkIcon }[]
    })
  | (WorkBase & {
      action: 'media'
      ariaLabel: string
      href: string
      cta: string
    })

export const work: WorkItem[] = [
  {
    action: 'links',
    links: [],
    mark: 'cribl',
    company: 'Cribl',
    role: 'Customer Advocacy Intern',
    date: 'Oct 2026 – Dec 2026',
    bullets: [
      'Combined four sources into a library of 587 customer quotes.',
      'Built a Glean AI agent that finds customer stories and shows usage rights in 20–50 seconds.',
      'Used Claude to extract quotes, flag duplicates and send new entries for approval.',
    ],
  },
  {
    action: 'links',
    links: [],
    company: 'ConnectXPro (Patexia)',
    role: 'CRM & Email Marketing Project',
    date: 'Sep 2026 – Dec 2026',
    bullets: [
      'Built a CRM to separate clients from prospects during a rebrand.',
      'Wrote rebrand emails and designed two campaigns for attorneys, with follow-ups based on replies and engagement.',
    ],
  },
  {
    id: 'sonia-experience',
    action: 'sonia',
    mark: 'sonia',
    company: 'Sonia AI',
    qualifier: '(Y Combinator W24)',
    role: 'Growth Intern',
    date: 'Jun 2026 – Aug 2026',
    bullets: [
      'A plain-text note from the founder drew 38% more replies than a designed welcome email.',
      'Raised email click-through rates by 13% with behavioral segments and A/B tests in Customer.io.',
      'Coordinated TikTok and Instagram outreach for an affiliate program that generated 31 unpaid posts.',
    ],
  },
  {
    action: 'links',
    mark: 'usc',
    company: 'USC Marshall',
    role: 'Marketing Analyst',
    date: 'Sep 2025 – Dec 2026',
    bullets: [
      'Featured 12 students in Summer Internship Spotlight, earning 64K+ views.',
      'Grew Instagram and LinkedIn views by 268% while publishing just 10% more posts.',
      'Cut alumni record reviews from 12 hours to one by automating employer updates.',
    ],
    links: [
      {
        href: 'https://www.instagram.com/reel/DSBxVcHAHtC/?igsh=NTc4MTIwNjQ2YQ==',
        label: 'Instagram',
        icon: 'instagram',
      },
      {
        href: 'https://www.linkedin.com/company/usc-marshall-master-of-science-in-marketing/',
        label: 'LinkedIn',
        icon: 'linkedin',
      },
    ],
  },
  {
    action: 'media',
    mark: 'hncb',
    company: 'Hua Nan Bank',
    role: 'Client Relationship Specialist & Podcast Host',
    date: 'Sep 2024 – Jul 2025',
    bullets: [
      'Raised email click-through rates from 1% to 4% with SQL segmentation and A/B tests.',
      'Increased campaign conversion by 43% by matching offers and channels to corporate client needs.',
      'Hosted a banking podcast that averaged 45K YouTube views per episode.',
    ],
    ariaLabel: 'Hua Nan Bank podcast',
    href: 'https://www.youtube.com/watch?v=_-GCjdsZFXQ&t=92s',
    cta: 'View Podcast',
  },
  {
    action: 'media',
    mark: 'ebc',
    company: 'Eastern Broadcasting Co.',
    role: 'Finance & Tech Reporter · Financial News Anchor',
    date: 'Jul 2022 – Jul 2024',
    bullets: [
      'Interviewed tech executives and explained semiconductor supply chains to investors.',
      'Grew engagement by 50% using search trends to guide coverage and publishing times.',
      'Improved news gathering efficiency by 23% with AI market monitoring.',
    ],
    ariaLabel: 'Eastern Broadcasting news clip',
    href: 'https://youtube.com/playlist?list=PLn-5AXjKVhYbgSlM5RlC2W45BCBl5dRUH&si=yZ7HTF6fLKmsKM5a',
    cta: 'View My Work',
  },
  {
    action: 'links',
    links: [],
    company: 'Chinese Television System',
    role: 'TV Marketing Planning Specialist',
    date: 'Jul 2021 – Jun 2022',
    bullets: [
      'Used viewing habits to shape TV segments that lifted online storefront engagement by 40%.',
      'Designed reusable social templates to promote shows and drive viewers to shop online.',
    ],
  },
]

export type Project = {
  mark: string
  title: string
  description: string
  href?: string
}

export const projectGroups: { label: string; projects: Project[] }[] = [
  {
    label: 'Tech Marketing',
    projects: [
      {
        mark: 'chatgpt',
        title: 'ChatGPT — Why Subscribers Leave',
        description:
          'Designed surveys and ran focus groups to learn why people renew, switch or cancel.',
        href: '/projects/chatgpt-customer-loyalty-and-subscription-behavior-analysis.pdf',
      },
      {
        mark: 'nvidia',
        title: 'NVIDIA — Integrated Marketing Plan',
        description:
          'Compared GPU profitability and customer needs to recommend sales channels and a five-year product roadmap.',
        href: '/projects/nvidia-integrated-marketing-plan.pdf',
      },
      {
        mark: 'amazon',
        title: 'Amazon — UX Research & Design',
        description:
          'Interviewed international shoppers and tested checkout prototypes to clarify fees and membership perks.',
        href: '/projects/amazon-ux-research-and-design.pdf',
      },
    ],
  },
  {
    label: 'Paid Media & Content Strategy',
    projects: [
      {
        mark: 'unwell',
        title: 'Unwell — GTM Strategy',
        description:
          'Planned a 12-month launch linking creator videos, paid social and email to retail sales.',
        href: '/projects/unwell-gtm-strategy.pdf',
      },
      {
        mark: 'usc',
        title: 'USC — Social Media Analytics',
        description:
          'Built a Python and R dashboard to compare topics, posting times and formats across six years of presidential social media posts.',
        href: '/projects/usc-social-media-influencer-strategy.pdf',
      },
    ],
  },
  {
    label: 'Analytics',
    projects: [
      {
        mark: 'usc',
        title: 'Spotify — Streaming Analytics',
        description: 'Used regression in R to recommend release schedules based on genre and streaming patterns.',
      },
      {
        mark: 'usc',
        title: 'North American Retail Sales',
        description: 'Cleaned 100K+ sales records and used SQL to compare regions and seasonal trends.',
      },
    ],
  },
]
