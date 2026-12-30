export const email = 'hua-chen.chang.2026@marshall.usc.edu'

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export type LinkIcon = 'linkedin' | 'instagram'

type WorkBase = {
  mark: string
  company: string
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
    id: 'sonia-experience',
    action: 'sonia',
    mark: 'sonia',
    company: 'Sonia AI (Y Combinator W24)',
    role: 'Growth Intern',
    date: 'June 2026 – August 2026',
    bullets: [
      'Synthesized user feedback through an AI-assisted workflow to identify recurring pain points, retention drivers, and growth opportunities, translating insights into product prioritization and go-to-market recommendations.',
      'Optimized lifecycle engagement through AI-powered behavioral triggers and customer segmentation, increasing email click-through rate by 13% and identifying opportunities to improve activation and retention.',
      'Analyzed acquisition channels, funnel conversion, CAC, and LTV signals using GA4 and growth data to identify conversion bottlenecks and inform budget allocation and growth strategy.',
      'Scaled creator-led acquisition through content experimentation and paid boosting, generating 94K+ Instagram views and 32K unique viewers in 60 days, with 90.6% of views coming from non-followers.',
    ],
  },
  {
    action: 'links',
    mark: 'usc',
    company: 'USC Marshall',
    role: 'Marketing Analyst',
    date: 'Sep 2025 – Present',
    bullets: [
      'Grew Instagram reach by 254% and LinkedIn impressions by 410% by using performance insights to guide content strategy, posting cadence, and storytelling angles.',
      'Supported prospective student engagement by building email drip campaigns aligned with the admissions journey and audience needs.',
      'Created cross-channel content tracking to optimize messaging across social, email, and digital platforms.',
    ],
    links: [
      {
        href: 'https://www.linkedin.com/company/usc-marshall-master-of-science-in-marketing/',
        label: 'LinkedIn',
        icon: 'linkedin',
      },
      {
        href: 'https://www.instagram.com/reel/DSBxVcHAHtC/?igsh=NTc4MTIwNjQ2YQ==',
        label: 'Instagram',
        icon: 'instagram',
      },
    ],
  },
  {
    action: 'media',
    mark: 'hncb',
    company: 'Hua Nan Bank',
    role: 'CRM Strategy & Podcast Host',
    date: 'Sep 2024 – Jul 2025',
    bullets: [
      'Improved campaign conversion performance by 43% by developing SQL-based customer segmentation and targeted CRM strategies.',
      'Turned customer insights into CRM campaigns and branded content that connected financial products with audience needs.',
      "Hosted the bank's annual podcast, averaging 45K views per episode, by translating financial topics into accessible stories.",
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
      'Delivered live financial and market news to 210K+ viewers by translating complex business topics into clear, audience-friendly stories.',
      'Interviewed business leaders and C-suite executives across finance, technology, and business to uncover timely industry insights.',
      'Built an AI-powered news monitoring workflow to identify fast-moving trends and support real-time reporting decisions.',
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
          'Designed surveys and focus groups to explore why different generations keep or cancel AI subscriptions.',
        href: 'https://drive.google.com/file/d/1J-k5lgfbHvhb-cCuS-oXKmxgTTwUmICY/view?usp=sharing',
      },
      {
        mark: 'nvidia',
        image: 'images/nvidia.jpg',
        alt: 'NVIDIA',
        imageClass: 'proj-card-img--white',
        title: 'NVIDIA — Integrated Marketing Plan',
        description:
          'Used supply chain risks, marketing metrics, and product profitability to recommend how NVIDIA should position its GPUs.',
        href: 'https://drive.google.com/file/d/1BSr3DFrlnaNbDKIA5Gq_NCSYLkAL2Vta/view?usp=sharing',
      },
      {
        mark: 'amazon',
        image: 'images/amazon.jpg',
        alt: 'Amazon',
        imageClass: 'proj-card-img--white',
        title: 'Amazon — UX Research & Design',
        description:
          'Turned interviews and surveys into Figma and Canva wireframes for product discovery, checkout, and international delivery.',
        href: 'https://drive.google.com/file/d/1KLoCiJRojKa7AU94XJsgMSGwK66XNUIl/view?usp=sharing',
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
          'Planned a $100K media budget for a launch combining creator partnerships and community stories.',
        href: 'https://drive.google.com/file/d/1NJ1XdJiLb0HEAWQ5WdNtgJs6Vr_k_7Wu/view?usp=sharing',
      },
      {
        mark: 'usc',
        image: 'images/usc.jpg',
        alt: 'USC Marshall Presidential Dashboard',
        imageClass: 'proj-card-img--usc',
        title: 'Social Media Influencer Strategy',
        description:
          'Built a dashboard in Python and R to compare posting frequency and engagement across six years of presidential social media data.',
        href: 'https://drive.google.com/file/d/1F8OIUPnpUCyrOXRpKaKPphgz8h-ur0Ru/view?usp=sharing',
      },
    ],
  },
]
