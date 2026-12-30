export const email = 'hua-chen.chang.2026@marshall.usc.edu'

export const navItems = [
  { id: 'about', label: 'About', mobileLabel: '01 ABOUT' },
  { id: 'work', label: 'Work', mobileLabel: '02 EXPERIENCE' },
  { id: 'projects', label: 'Projects', mobileLabel: '03 SELECTED PROJECTS' },
  { id: 'contact', label: 'Contact', mobileLabel: '04 GET IN TOUCH' },
] as const

export type LinkIcon = 'linkedin' | 'instagram'

type WorkBase = {
  company: string
  role: string
  date: string
  bullets: string[]
  skills: string[]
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
    company: 'Sonia AI (Y Combinator W24)',
    role: 'Growth Intern',
    date: 'June 2026 – August 2026',
    bullets: [
      'Synthesized user feedback through an AI-assisted workflow to identify recurring pain points, retention drivers, and growth opportunities, translating insights into product prioritization and go-to-market recommendations.',
      'Optimized lifecycle engagement through AI-powered behavioral triggers and customer segmentation, increasing email click-through rate by 13% and identifying opportunities to improve activation and retention.',
      'Analyzed acquisition channels, funnel conversion, CAC, and LTV signals using GA4 and growth data to identify conversion bottlenecks and inform budget allocation and growth strategy.',
      'Scaled creator-led acquisition through content experimentation and paid boosting, generating 94K+ Instagram views and 32K unique viewers in 60 days, with 90.6% of views coming from non-followers.',
    ],
    skills: ['Growth Strategy', 'Lifecycle Marketing', 'Customer Segmentation', 'GA4', 'Creator Marketing'],
  },
  {
    action: 'links',
    company: 'USC Marshall',
    role: 'Marketing Analyst',
    date: 'Sep 2025 – Present',
    bullets: [
      'Grew Instagram reach by 254% and LinkedIn impressions by 410% by using performance insights to guide content strategy, posting cadence, and storytelling angles.',
      'Supported prospective student engagement by building email drip campaigns aligned with the admissions journey and audience needs.',
      'Created cross-channel content tracking to optimize messaging across social, email, and digital platforms.',
    ],
    skills: ['Email Drip Campaigns', 'Social Media Analytics', 'Content Strategy', 'Canva'],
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
    company: 'Hua Nan Bank',
    role: 'CRM Strategy & Podcast Host',
    date: 'Sep 2024 – Jul 2025',
    bullets: [
      'Improved campaign conversion performance by 43% by developing SQL-based customer segmentation and targeted CRM strategies.',
      'Turned customer insights into CRM campaigns and branded content that connected financial products with audience needs.',
      "Hosted the bank's annual podcast, averaging 45K views per episode, by translating financial topics into accessible stories.",
    ],
    skills: ['CRM Strategy', 'SQL', 'Customer Segmentation', 'Campaign Optimization'],
    image: 'images/hua-nan-podcast.jpg',
    imageAlt: 'Hua Nan Bank Podcast',
    ariaLabel: 'Hua Nan Bank podcast',
    href: 'https://www.youtube.com/watch?v=_-GCjdsZFXQ&t=92s',
    cta: 'View Podcast',
  },
  {
    action: 'media',
    company: 'Eastern Broadcasting Co.',
    role: 'TV Reporter & Anchor',
    date: 'Jul 2022 – Jul 2024',
    bullets: [
      'Delivered live financial and market news to 210K+ viewers by translating complex business topics into clear, audience-friendly stories.',
      'Interviewed business leaders and C-suite executives across finance, technology, and business to uncover timely industry insights.',
      'Built an AI-powered news monitoring workflow to identify fast-moving trends and support real-time reporting decisions.',
    ],
    skills: ['Broadcast Journalism', 'Executive Interviews', 'Financial Reporting', 'AI News Monitoring'],
    image: 'images/eastern-broadcasting.jpg',
    imageAlt: 'Eastern Broadcasting Co TV Clip',
    ariaLabel: 'Eastern Broadcasting news clip',
    href: 'https://youtube.com/playlist?list=PLn-5AXjKVhYbgSlM5RlC2W45BCBl5dRUH&si=yZ7HTF6fLKmsKM5a',
    cta: 'View My Work',
  },
]

export type Project = {
  image: string
  alt: string
  imageClass?: string
  tag: string
  title: string
  description: string
  href: string
}

export const projectGroups: { label: string; projects: Project[] }[] = [
  {
    label: 'Tech Marketing',
    projects: [
      {
        image: 'images/chatgpt.jpg',
        alt: 'ChatGPT',
        imageClass: 'proj-card-img--white',
        tag: 'AI Platform · Customer Research',
        title: 'ChatGPT — Customer Loyalty & Subscription Behavior Analysis',
        description:
          'Designed customer research to study generational differences in AI tool subscription loyalty. Developed survey instruments and focus group guides covering user behavior, switching barriers, and subscription motivations.',
        href: 'https://drive.google.com/file/d/1J-k5lgfbHvhb-cCuS-oXKmxgTTwUmICY/view?usp=sharing',
      },
      {
        image: 'images/nvidia.jpg',
        alt: 'NVIDIA',
        imageClass: 'proj-card-img--white',
        tag: 'B2B · High-Tech Marketinging Strategy',
        title: 'NVIDIA — Integrated Marketing Plan',
        description:
          'Developed an executive-ready GTM plan for NVIDIA GPUs by mapping semiconductor value-chain risks, analyzing marketing metrics and product-level P&L, and translating market intelligence into roadmap and positioning recommendations.',
        href: 'https://drive.google.com/file/d/1BSr3DFrlnaNbDKIA5Gq_NCSYLkAL2Vta/view?usp=sharing',
      },
      {
        image: 'images/amazon.jpg',
        alt: 'Amazon',
        imageClass: 'proj-card-img--white',
        tag: 'UX Research',
        title: 'Amazon — UX Research & Design',
        description:
          "Evaluated Amazon's international membership shopping journey through interviews, surveys, and customer journey mapping, then translated key friction points into Figma and Canva wireframes to improve discovery, checkout, and cross-border delivery clarity.",
        href: 'https://drive.google.com/file/d/1KLoCiJRojKa7AU94XJsgMSGwK66XNUIl/view?usp=sharing',
      },
    ],
  },
  {
    label: 'Paid Media & Content Strategy',
    projects: [
      {
        image: 'images/unwell.jpg',
        alt: 'Unwell',
        tag: 'Social Media GTM · Paid Media',
        title: 'Unwell — GTM Strategy',
        description:
          'Built a go-to-market strategy positioning Unwell as a functional beverage brand for real life, combining creator-led growth, community storytelling, and a $100K media budget plan.',
        href: 'https://drive.google.com/file/d/1NJ1XdJiLb0HEAWQ5WdNtgJs6Vr_k_7Wu/view?usp=sharing',
      },
      {
        image: 'images/usc.jpg',
        alt: 'USC Marshall Presidential Dashboard',
        imageClass: 'proj-card-img--usc',
        tag: 'Content Strategy · Organic Media',
        title: 'Social Media Influencer Strategy',
        description:
          'Analyzed six years of presidential social media data with Python, R, and AI to build a reusable analytics dashboard and content framework connecting audience engagement, posting cadence, and creative strategy.',
        href: 'https://drive.google.com/file/d/1F8OIUPnpUCyrOXRpKaKPphgz8h-ur0Ru/view?usp=sharing',
      },
    ],
  },
]
