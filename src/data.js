// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit text, links and projects in this file — the components
//  read from it, so you rarely need to touch anything else.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Augustine Onyekachi Adimora',
  shortName: 'Augustine Adimora',
  logo: 'augustine',
  title: 'Senior Full-Stack Engineer',
  location: 'Lagos, Nigeria',
  timezone: 'Africa/Lagos',
  timezoneLabel: 'Lagos, UTC+1',
  status: 'Open to senior full-stack and frontend roles · remote or relocation',
  headline: 'I build the frontends people trust with their money.',
  intro:
    "I'm Augustine Adimora, a Senior Full-Stack Engineer in Lagos with a frontend focus. For 7+ years I've shipped web and mobile products in React, Next.js, TypeScript and React Native, backed by APIs I build in Node.js and Express. Today I own the frontend for four payment apps at Payfixy.",
  photo: 'augustine.jpg', // file in /public
  resume: 'Augustine-Adimora-CV.pdf', // file in /public
  email: 'fitzgeraldkachi@gmail.com',
  phone: '+234 903 927 8115',
  linkedin: 'https://www.linkedin.com/in/fitzgerald-kachi/',
  github: 'https://github.com/geraldkachi',
}

export const stats = [
  { value: '7+', label: 'years shipping, since 2019' },
  { value: '25+', label: 'web and mobile apps built' },
  { value: '4', label: 'payment apps I own at Payfixy' },
  { value: '10+', label: 'live products you can click into' },
]

export const clients = [
  'Payfixy', 'MAG Group', 'iOneC', 'OliverMead', 'Purplegate', 'StartHub', 'Codevillage',
  'Techinnover', 'Evercare', 'Arvofinance', 'Lunar Fortis', 'BookMolly', 'The Love Box', 'Vollie',
]

export const currentRole = {
  company: 'Payfixy, a MAG Group company',
  meta: 'Senior Frontend Engineer · Sep 2024 – now',
  title: 'Taking a CBN-licensed payments product live',
  text:
    'I was moved from iOneC to Payfixy because the product needed a strong pair of hands to reach launch. I own the frontend lifecycle across four apps, from technical design to release.',
  apps: [
    { name: 'Admin console', text: 'Data-heavy internal dashboard for operations and client management, with role-based access.' },
    { name: 'Merchant portal', text: 'Self-service onboarding, transactions and payment management for businesses.' },
    { name: 'Payment widget', text: "The embeddable checkout that runs inside merchants' sites. It's the product that earns the revenue." },
    { name: 'Developer docs', text: "Documentation portal for Payfixy's APIs and SDKs." },
  ],
}

// status: 'live' or 'soon' (shows "Pre-launch")
// The first app link is also where the project title points.
export const projects = [
  {
    name: 'Lunar Fortis', category: 'Marketplace', status: 'live',
    role: 'Built all three apps: customer, merchant and admin',
    description: 'Booking marketplace in Lagos for armed security escorts, luxury car rentals and short-let apartments, with vetted providers and upfront pricing.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    apps: [
      { label: 'Customer app', url: 'https://lunafortis.com/' },
      { label: 'Merchant app', url: 'https://lunafortis.com/merchant/' },
    ],
  },
  {
    name: 'BookMolly', category: 'Marketplace', status: 'live',
    role: 'Sole engineer: built the whole product',
    description: 'Booking and upfront-payment platform for salons, spas, clinics, consultants and tutors. It includes reminders, deposits, multi-location support and calendar sync.',
    stack: ['Next.js', 'React', 'TypeScript', 'Payments'],
    apps: [
      { label: 'Website', url: 'https://www.bookmolly.com/' },
      { label: 'Business app', url: 'https://business.bookmolly.com/' },
      { label: 'Customer app', url: 'https://customer.bookmolly.com/sign-in' },
    ],
  },
  {
    name: 'The Love Box', category: 'Commerce', status: 'live',
    role: 'Sole full-stack engineer: product, build and deployment',
    description: 'E-commerce store for a Lagos gift brand. It offers same-day delivery, build-your-own gift boxes, corporate gifting and Paystack checkout.',
    stack: ['Next.js', 'React + Vite', 'Node.js', 'Express', 'MongoDB', 'Paystack'],
    apps: [
      { label: 'Storefront', url: 'https://www.theloveboxgifts.com/' },
      { label: 'Admin studio', url: 'https://the-love-box-admin.vercel.app/' },
    ],
  },
  {
    name: 'AcademiaFlow', category: 'Edtech', status: 'soon',
    role: 'Built all five role-based apps',
    description: 'Multi-tenant school management SaaS, with separate apps for students, teachers, school admins and the platform owner.',
    stack: ['React', 'Next.js', 'TypeScript', 'Multi-tenant'],
    apps: [
      { label: 'Website', url: 'https://academia-flow-website.vercel.app/' },
      { label: 'Student', url: 'https://academia-flow-student.vercel.app/' },
      { label: 'Teacher', url: 'https://academia-flow-teacher.vercel.app/' },
      { label: 'School admin', url: 'https://academia-flow-school-admin.vercel.app/' },
      { label: 'Super admin', url: 'https://academiaflow-super-admin.vercel.app/login' },
    ],
  },
  {
    name: 'Vollie', category: 'Fintech', status: 'live',
    role: 'Built the marketing website',
    description: 'B2B finance platform for invoicing, multi-level approvals, reimbursements, reconciliation and virtual accounts.',
    stack: ['Next.js', 'React', 'Tailwind'],
    apps: [{ label: 'Website', url: 'https://website-tau-seven-54.vercel.app/' }],
  },
  {
    name: 'Arvofinance', category: 'Fintech', status: 'live',
    role: 'Frontend for web and mobile, plus an internal metrics tool',
    description: 'Cross-platform fintech app on a microservice backend, available on the web, iOS and Android.',
    stack: ['React', 'React Native', 'TypeScript'],
    apps: [
      { label: 'Web', url: 'https://www.arvofinance.com/' },
      { label: 'iOS', url: 'https://apps.apple.com/ng/app/arvofinance/id1464504843' },
      { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.arvofinance.arvofinance' },
      { label: 'Metrics tool', url: 'https://pm.arvofinance.com/' },
    ],
  },
  {
    name: 'QuantumSynk', category: 'Company site', status: 'live',
    role: 'Designed and built the company website',
    description: 'Website for a firm that offers custom software, data engineering and analytics.',
    stack: ['Next.js', 'React', 'Tailwind'],
    apps: [{ label: 'Website', url: 'https://quantum-synk.vercel.app/' }],
  },
  {
    name: 'Evercare Self-care', category: 'Health', status: 'live',
    role: 'Frontend at Purplegate Technologies',
    description: 'Patient self-service portal for Evercare Hospital Lagos.',
    stack: ['React'],
    apps: [{ label: 'Portal', url: 'https://selfcare.evercare.ng/' }],
  },
  {
    name: 'ExamPadi', category: 'Edtech', status: 'live',
    role: 'Frontend at Techinnover Analytics',
    description: 'Exam-preparation platform for Nigerian students.',
    stack: ['React', 'React Query'],
    apps: [{ label: 'Website', url: 'https://exampadi.ng/' }],
  },
  {
    name: 'Pass Tickets', category: 'Marketplace', status: 'live',
    role: 'React Native and React, at StartHub and Codevillage',
    description: 'Event ticketing product, built with an international team based in Saudi Arabia.',
    stack: ['React Native', 'React', 'TypeScript', 'PrimeReact'],
    apps: [{ label: 'Website', url: 'https://pass-tickets.com/en-US' }],
  },
  {
    name: 'Dembally', category: 'Marketplace', status: 'live',
    role: 'Full stack at OliverMead',
    description: 'Real-estate platform for buying and selling property.',
    stack: ['Next.js', 'TypeScript', 'Zustand', 'React Query'],
    apps: [{ label: 'Website', url: 'https://dembally.vercel.app/' }],
  },
]

// Leave url empty ('') for items with no link
export const earlier = [
  { name: 'Ikoojo Clothing', note: 'E-commerce, hand-coded React', url: 'https://ikoojo-clothing.herokuapp.com/' },
  { name: 'Umoyanet', note: 'Internet service provider site', url: 'https://www.umoyanet.com/' },
  { name: 'Meta Reverse', note: 'Next.js 13 demo', url: 'https://next13-playapp-eta.vercel.app/' },
  { name: 'Isunatech', note: 'Organisation website', url: 'https://isunatech.org/' },
  { name: 'Out n About St Andrews', note: 'Android app', url: 'https://play.google.com/store/apps/details?id=net.alphacipher.outnabout' },
  { name: 'Uber and Airbnb clones', note: 'React Native practice builds', url: '' },
]

export const story =
  "My early projects were plain hand-written code, with music in my headphones for hours. I'd watch each screen come together piece by piece. That's still how I like to work: deep focus and careful detail, and shipping it right."

export const experience = [
  { when: 'Sep 2024 – now', title: 'Senior Frontend Engineer', company: 'Payfixy (MAG Group)', text: 'I own the frontend for four apps (admin console, merchant portal, embeddable payment widget and developer docs) and took the product to launch.' },
  { when: '2023 – Sep 2024', title: 'Frontend Engineer', company: 'iOneC', text: 'I was brought in to build a payments product for MAG Group through to production. That work led to my move to Payfixy.' },
  { when: '2023 – now', title: 'Independent Engineer', company: 'Freelance and contract', text: 'I build complete multi-app platforms for clients: Lunar Fortis, BookMolly, The Love Box, AcademiaFlow, Vollie and QuantumSynk.' },
  { when: 'May 2022 – Sep 2023', title: 'Full Stack Developer', company: 'OliverMead', text: 'Web apps in React, Next.js and TypeScript, mobile apps in React Native, and the in-house component library. I also delivered Dembally.' },
  { when: 'Aug 2021 – Aug 2022', title: 'React Developer', company: 'Purplegate Technologies', text: 'Websites, web apps and admin dashboards, including the Evercare Hospital self-care portal.' },
  { when: 'Oct 2021 – 2022', title: 'React Native Developer', company: 'Codevillage', text: 'The Pass Tickets mobile app, built in React Native and TypeScript.' },
  { when: 'Oct 2021 – Jan 2022', title: 'Frontend Engineer, React & React Native', company: 'StartHub (Saudi Arabia, remote)', text: 'Responsive UI and API integration for Pass Tickets, as part of an international team.' },
  { when: 'May 2021 – Nov 2021', title: 'React & React Native Developer', company: 'Techinnover Analytics', text: 'ExamPadi and an Edo State government project. I used React Query and Context, and contributed to the shared components.' },
]

export const skills = [
  { group: 'Frontend', items: 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind, Vue, Angular, Vite' },
  { group: 'State & data', items: 'Zustand, TanStack Query, Context API, REST APIs' },
  { group: 'Mobile', items: 'React Native for iOS and Android, Flutter' },
  { group: 'Backend', items: 'Node.js, Express (primary), NestJS, Go, Python, MongoDB' },
  { group: 'Payments', items: 'Paystack, embeddable checkout widgets, merchant tooling' },
  { group: 'Delivery', items: 'Git, GitHub, Vercel, Netlify, Heroku, design systems' },
]

export const about = [
  "I'm an introvert, and I do my best work in long stretches of deep focus. I write things down and think before I build. I'd rather show a working product than talk about one.",
  "I'm full-stack, and most of my years have gone into the frontend. I care about interfaces that are fast, accessible and easy to maintain: clean component architecture, shared design systems and UI that matches the design to the pixel. On the backend I build APIs in Node.js and Express with MongoDB, so I can own a feature from the database to the screen.",
  "Away from the screen I'm usually at the gym, watching UFC, or reading about business and science.",
]

export const certificates = [
  { name: 'React (Basic) — verified', issuer: 'HackerRank certificate', url: 'https://www.hackerrank.com/certificates/9c5893395fe5' },
]
