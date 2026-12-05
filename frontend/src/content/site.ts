/**
 * All page copy and data lives here.
 *
 * ⚠ PLACEHOLDER CONTENT. Course names, prices, dates, stats, instructors and
 * testimonials below are stand-ins so the design can be reviewed. Replace
 * every value marked with "TODO" before running ads.
 */

export type Course = {
  id: string
  name: string
  tag: string
  duration: string
  mode: string
  schedule: string
  price: string
  priceNote: string
  description: string
  outcomes: string[]
  image: string
  imageAlt: string
}

export const site = {
  name: 'Eskee Walker Academy',
  parent: 'An EskeeWalker Strategies initiative',
  tagline: 'Learn skills that get you hired.',

  // TODO: real contact details
  phone: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  email: 'academy@eskeewalkerstrategies.com',
  address: 'Jaipur, Rajasthan · Online batches across India',
  hours: 'Mon–Sat, 10:00–19:00',

  nav: [
    { label: 'Courses', href: '#courses' },
    { label: 'Why us', href: '#why' },
    { label: 'How it works', href: '#how' },
    { label: 'Mentors', href: '#mentors' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    chips: [
      { icon: 'calendar', text: 'Next batch starts soon' }, // TODO: real date
      { icon: 'clock', text: '6 to 12 week courses' },
      { icon: 'star', text: 'Rated 4.8/5 by students' }, // TODO: real rating
    ],
    headline: 'Learn skills that actually get you ',
    headlineAccent: 'hired.',
    image: '/images/hero.jpg',
    imageAlt: 'Students collaborating around laptops in the Eskee Walker Academy studio in Jaipur',
    floats: [
      { icon: 'users', strong: 'Batches of 20', text: 'Personal feedback, every week' },
      { icon: 'briefcase', strong: 'Placement support', text: '40+ hiring partners' }, // TODO
      { icon: 'play', strong: 'Free demo class', text: 'Before you pay anything' },
    ],
    proof: { strong: '500+ learners trained', text: 'across Jaipur and online' }, // TODO
    lead:
      'Practical, mentor-led courses in marketing, content and AI tools. Small batches, real client projects and a portfolio you can show on day one of your job search.',
    points: [
      'Live classes with working professionals, not recorded lectures',
      'Real briefs from EskeeWalker Strategies client work',
      'Placement support and interview preparation included',
      'Flexible EMI options and a free counselling call to start',
    ],
  },

  // TODO: real numbers only. Remove any stat you cannot back up.
  stats: [
    { value: '500+', label: 'Students trained' },
    { value: '92%', label: 'Course completion rate' },
    { value: '40+', label: 'Hiring partners' },
    { value: '4.8/5', label: 'Average student rating' },
  ],

  courses: <Course[]>[
    {
      id: 'digital-marketing',
      name: 'Digital Marketing & Growth',
      tag: 'Flagship',
      duration: '12 weeks',
      mode: 'Online + Jaipur classroom',
      schedule: 'Weekday evenings',
      price: '₹24,999',
      priceNote: 'EMI from ₹2,499/month',
      description:
        'Meta and Google Ads, SEO, analytics and funnel building. You will run a live campaign with a real budget before you graduate.',
      outcomes: ['Run paid campaigns end to end', 'Read and act on analytics', 'Build a growth portfolio'],
      image: '/images/course-marketing.jpg',
      imageAlt: 'Laptop showing marketing analytics dashboards on a desk',
    },
    {
      id: 'content-video',
      name: 'Content Creation & Video Editing',
      tag: 'Most popular',
      duration: '8 weeks',
      mode: 'Online',
      schedule: 'Weekend batches',
      price: '₹18,999',
      priceNote: 'EMI from ₹1,899/month',
      description:
        'Scripting, shooting on a phone, editing in Premiere and CapCut, and packaging content for Instagram, YouTube and LinkedIn.',
      outcomes: ['Edit short and long-form video', 'Write hooks and scripts that hold attention', 'Publish a 10-piece portfolio'],
      image: '/images/course-video.jpg',
      imageAlt: 'Creator studio with camera, ring light and a laptop editing timeline',
    },
    {
      id: 'ai-for-business',
      name: 'AI Tools for Business',
      tag: 'New',
      duration: '6 weeks',
      mode: 'Online',
      schedule: 'Weekday evenings',
      price: '₹14,999',
      priceNote: 'One-time payment',
      description:
        'Use ChatGPT, Claude and automation tools to do real work faster: research, writing, reporting and simple workflows for any role.',
      outcomes: ['Prompt and verify AI output confidently', 'Automate repetitive tasks', 'Build an AI-assisted workflow for your job'],
      image: '', // rendered as a drawn network graphic
      imageAlt: 'Abstract network of connected nodes',
    },
    {
      id: 'brand-strategy',
      name: 'Brand & Social Media Strategy',
      tag: 'For founders',
      duration: '6 weeks',
      mode: 'Online + Jaipur classroom',
      schedule: 'Weekend batches',
      price: '₹16,999',
      priceNote: 'EMI from ₹1,699/month',
      description:
        'Positioning, content calendars and channel strategy, taught through the frameworks EskeeWalker Strategies uses with paying clients.',
      outcomes: ['Write a positioning statement', 'Plan 90 days of content', 'Present a strategy deck'],
      image: '/images/course-brand.jpg',
      imageAlt: 'Team planning a strategy with sticky notes on a wall',
    },
  ],

  // Tools and skills shown in the scrolling strip under the hero
  tools: [
    'Meta Ads', 'Google Ads', 'SEO', 'Google Analytics', 'Premiere Pro', 'CapCut', 'DaVinci Resolve',
    'ChatGPT', 'Claude', 'Canva', 'Figma', 'Notion', 'Make.com', 'WhatsApp Business', 'LinkedIn', 'YouTube Studio',
  ],

  audience: [
    {
      icon: 'sprout',
      title: 'Students and freshers',
      body: 'Finish college with a portfolio and a skill employers are actually hiring for, not just a degree.',
    },
    {
      icon: 'rocket',
      title: 'Working professionals',
      body: 'Switch into marketing, content or strategy roles, or add AI tools to the job you already have.',
    },
    {
      icon: 'trophy',
      title: 'Founders and business owners',
      body: 'Stop outsourcing what you do not understand. Run your own growth, content and brand with confidence.',
    },
  ],

  learn: {
    image: '/images/community.jpg',
    imageAlt: 'A mentor leading a workshop for a small group of learners',
    float: { icon: 'users', strong: 'Learn online, meet offline', text: 'Monthly meetups in Jaipur' },
    points: [
      { title: 'Live, not recorded', body: 'Every session is live with a mentor. Recordings are a backup, not the product.' },
      { title: 'Real client briefs', body: 'Assignments come from EskeeWalker Strategies client work, with names changed.' },
      { title: 'Feedback on everything', body: 'Each submission gets a personal review. You always know what to fix and why.' },
      { title: 'A portfolio on day one', body: 'You graduate with live projects, a case study and a recognised certificate.' },
    ],
  },

  why: [
    {
      title: 'Taught by people who do the work',
      body: 'Every mentor runs campaigns, edits content or builds strategy for real clients every week. You learn what works now, not what worked in a 2019 syllabus.',
    },
    {
      title: 'Small batches, real feedback',
      body: 'Batches are capped at 20 so every assignment gets a personal review. You will know exactly what to fix and why.',
    },
    {
      title: 'A portfolio, not just a certificate',
      body: 'You graduate with live projects, a case study and a certificate from EskeeWalker Strategies that hiring managers recognise.',
    },
  ],

  steps: [
    { title: 'Fill the form', body: 'Takes under a minute. Tell us which course you are curious about.' },
    { title: 'Free counselling call', body: 'A mentor calls you within 24 hours to understand your goals and suggest the right fit.' },
    { title: 'Attend a demo class', body: 'Sit in on a live session before you pay anything. No pressure, no obligation.' },
    { title: 'Enroll and start', body: 'Reserve your seat, choose EMI or full payment, and join the next batch.' },
  ],

  // TODO: real mentors
  mentors: [
    {
      name: 'Mentor name',
      role: 'Lead mentor · Marketing',
      years: '10+ yrs',
      photo: '', // TODO: /images/mentor-1.jpg
      bio: 'Ten years running performance campaigns for D2C and services brands. Leads the Digital Marketing & Growth track.',
    },
    {
      name: 'Mentor name',
      role: 'Mentor · Content & video',
      years: '7+ yrs',
      photo: '',
      bio: 'Editor and creator with work published across YouTube and Instagram for national brands.',
    },
    {
      name: 'Mentor name',
      role: 'Mentor · Strategy & AI',
      years: '8+ yrs',
      photo: '',
      bio: 'Brand strategist at EskeeWalker Strategies. Teaches the frameworks used in live client engagements.',
    },
  ],

  // TODO: real testimonials with permission to publish
  pullQuote: {
    quote: 'I came in with zero marketing background. Three months later I was running ads for a real client, and I had an offer before the course ended.',
    name: 'Student name',
    meta: 'Digital Marketing & Growth · placed as Performance Marketing Associate',
  },
  testimonials: [
    {
      quote: 'I had zero marketing background. Within three months I was running ads for a real client and got placed before the course ended.',
      name: 'Student name',
      meta: 'Digital Marketing & Growth, 2025 batch',
    },
    {
      quote: 'The feedback on every assignment is what made the difference. Nobody else reviews your work like this.',
      name: 'Student name',
      meta: 'Content Creation & Video Editing',
    },
    {
      quote: 'As a founder, the brand strategy course paid for itself in the first month. I finally have a content plan I actually follow.',
      name: 'Student name',
      meta: 'Brand & Social Media Strategy',
    },
  ],

  faq: [
    {
      q: 'Do I need any prior experience?',
      a: 'No. Every course starts from the fundamentals. If you can use a laptop and a phone, you can start.',
    },
    {
      q: 'Are classes live or recorded?',
      a: 'Live. Recordings are shared afterwards so you can revise, but the teaching, feedback and projects all happen live.',
    },
    {
      q: 'What does placement support include?',
      a: 'Portfolio review, mock interviews, a referral to our hiring partners and help with your resume and LinkedIn. We do not guarantee a job, and anyone who does is not being honest with you.',
    },
    {
      q: 'Can I pay in installments?',
      a: 'Yes. EMI options are available on most courses. Your counsellor will walk you through them on the call.',
    },
    {
      q: 'What if I miss a class?',
      a: 'You get the recording the same day and can book a short catch-up with your mentor.',
    },
    {
      q: 'Is there a refund policy?',
      a: 'Attend the free demo class first. If you enroll and change your mind within the first week, you get a full refund.',
    },
  ],

  quick: {
    title: 'Get a free counselling call',
    sub: 'A mentor calls you within 24 hours',
    submit: 'Request callback',
  },

  form: {
    title: 'Book a free counselling call',
    subtitle: 'A mentor will call you within 24 hours. No spam, no pressure.',
    submit: 'Request a callback',
    note: 'By submitting you agree to be contacted by Eskee Walker Academy about your enquiry.',
    successTitle: 'You are on the list.',
    successBody: 'Thanks. A mentor will call you within 24 hours. Keep your phone handy.',
  },

  cta: {
    headline: 'Still deciding? Talk to a mentor ',
    headlineAccent: 'first.',
    stickyStrong: 'Free counselling call',
    stickyText: 'Next batch starting soon · limited seats', // TODO
    lead: 'Tell us where you are and where you want to be. We will suggest the right course, or tell you honestly if none of them fit.',
  },

  footer: {
    legal: '© 2026 EskeeWalker Strategies. All rights reserved.',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Refund policy', href: '#' },
    ],
  },
}

export type Site = typeof site
