export const email = 'hua-chen.chang.2026@marshall.usc.edu'

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'project', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type LinkIcon = 'linkedin' | 'instagram'

type WorkBase = {
  mark: string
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
      image: string
      imageAlt: string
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
      'Launched a Glean AI agent that finds customer stories, quotes and videos in 20–50 seconds and shows how teams can use them.',
      'Combined four sources into a searchable library of 587 customer quotes for sales and marketing.',
      'Built a Claude workflow to extract quotes from transcripts, emails and slides, flag duplicates and route entries for review.',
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
      'Tested a plain-text note from the founder against a designed onboarding email. The note drew 38% more replies.',
      'Coordinated outreach to TikTok and Instagram creators. The affiliate program generated 31 organic posts.',
      'Used app activity and subscription status to tailor emails in Customer.io. Testing copy by audience raised click-through rates by 13%.',
    ],
  },
  {
    action: 'links',
    mark: 'usc',
    company: 'USC Marshall',
    role: 'Marketing Analyst',
    date: 'Sep 2025 – Dec 2026',
    bullets: [
      'Created Summer Internship Spotlight, a series featuring 12 students that earned 64K+ views.',
      'Tripled average views per post across Instagram and LinkedIn with stories about students, alumni and industry events.',
      'Tracked performance across both channels. Views grew 268% while publishing volume rose 10%.',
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
      'Used SQL to group corporate clients and tailor offers and outreach channels. Campaign conversion rose 43%.',
      'Compared 186 branches in Power BI and presented opportunities to grow fee revenue to the CEO.',
      'Produced and hosted a podcast answering customers’ banking questions. Episodes averaged 45K views on YouTube.',
    ],
    image: 'images/hua-nan-podcast.jpg',
    imageAlt: 'Hua Nan Bank Podcast',
    ariaLabel: 'Hua Nan Bank podcast',
    href: 'https://www.youtube.com/watch?v=_-GCjdsZFXQ&t=92s',
    cta: 'View Podcast',
  },
  {
    action: 'media',
    mark: 'ebc',
    company: 'Eastern Broadcasting Co.',
    role: 'TV Reporter & Anchor',
    date: 'Jul 2022 – Jul 2024',
    bullets: [
      'Anchored live financial news for 210K+ viewers, explaining how global events moved markets.',
      'Used Google Analytics and search trends to choose stories and adjust publishing times, increasing engagement by 50%.',
      'Built an AI tool to monitor international tech markets and flag breaking stories for the newsroom.',
    ],
    image: 'images/eastern-broadcasting.jpg',
    imageAlt: 'Eastern Broadcasting Co TV Clip',
    ariaLabel: 'Eastern Broadcasting news clip',
    href: 'https://youtube.com/playlist?list=PLn-5AXjKVhYbgSlM5RlC2W45BCBl5dRUH&si=yZ7HTF6fLKmsKM5a',
    cta: 'View My Work',
  },
]

export type Project = {
  mark: string
  image: string
  alt: string
  imageClass?: string
  title: string
  description: string
  href: string
}

export const projectGroups: { label: string; projects: Project[] }[] = [
  {
    label: 'Tech Marketing',
    projects: [
      {
        mark: 'chatgpt',
        image: 'images/chatgpt.jpg',
        alt: 'ChatGPT',
        imageClass: 'proj-card-img--white',
        title: 'ChatGPT — Customer Loyalty & Subscription Behavior Analysis',
        description:
          'Designed surveys and interviewed current and former subscribers to learn why different generations keep or cancel AI subscriptions.',
        href: '/projects/chatgpt-customer-loyalty-and-subscription-behavior-analysis.pdf',
      },
      {
        mark: 'nvidia',
        image: 'images/nvidia.jpg',
        alt: 'NVIDIA',
        imageClass: 'proj-card-img--white',
        title: 'NVIDIA — Integrated Marketing Plan',
        description:
          'Compared GPU profitability and customer needs to recommend sales channels and a five-year product roadmap.',
        href: '/projects/nvidia-integrated-marketing-plan.pdf',
      },
      {
        mark: 'amazon',
        image: 'images/amazon.jpg',
        alt: 'Amazon',
        imageClass: 'proj-card-img--white',
        title: 'Amazon — UX Research & Design',
        description:
          'Interviewed international shoppers and tested checkout prototypes to clarify shipping fees and membership benefits.',
        href: '/projects/amazon-ux-research-and-design.pdf',
      },
    ],
  },
  {
    label: 'Paid Media & Content Strategy',
    projects: [
      {
        mark: 'unwell',
        image: 'images/unwell.jpg',
        alt: 'Unwell',
        title: 'Unwell — GTM Strategy',
        description:
          'Mapped a 12-month launch from TikTok discovery to retail purchase, with a proposed budget for creators, social ads and email.',
        href: '/projects/unwell-gtm-strategy.pdf',
      },
      {
        mark: 'usc',
        image: 'images/usc.jpg',
        alt: 'USC Marshall Presidential Dashboard',
        imageClass: 'proj-card-img--usc',
        title: 'USC — Social Media Influencer Strategy',
        description:
          'Built a Python and R dashboard to compare topics, posting times and formats across six years of presidential social media posts.',
        href: '/projects/usc-social-media-influencer-strategy.pdf',
      },
    ],
  },
]
