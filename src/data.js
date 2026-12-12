// All site content lives here. Edit this file to update the portfolio.

export const RESUME_URL = `${import.meta.env.BASE_URL}Syeda-Aiman-Rashid-Resume.pdf`

export const profile = {
  name: 'Syeda Aiman Rashid',
  short: 'Aiman',
  role: 'Software Engineer at CloudAsset',
  location: 'Karachi, Pakistan',
  email: 'syedaaimanr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/syedaaimanrashid/',
}

export const stats = [
  { value: 3, label: 'years of software engineering experience' },
  { value: 1000, suffix: '+', label: 'localized strings (English ↔ Urdu)' },
  { display: 'Gold', gold: true, label: 'medalist, 1st position in BS Software Engineering' },
  { display: '3.58', label: 'CGPA, BS Software Engineering' },
]

export const facts = [
  ['Based in', 'Karachi, Pakistan'],
  ['Currently', 'Software Engineer, CloudAsset'],
  ['Focus', 'React · Next.js · Spring Boot · PostgreSQL'],
  ['Domains', 'Banking · E‑commerce · Case management'],
  ['Education', 'MS CS & IT, NED University · BS Software Engineering, University of Karachi'],
  ['Languages', 'English · Urdu'],
]

export const experience = [
  {
    title: 'Software Engineer',
    company: 'CloudAsset',
    when: 'Dec 2024 — Present',
    summary: 'I own client-facing banking and e‑commerce web applications from development through to production releases.',
    points: [
      'Took ownership of client-facing banking and e‑commerce web applications built with React.js, Next.js, TypeScript, Redux Toolkit, Tailwind CSS, Ant Design and Material UI, from development to production releases.',
      'Managed an Internet Banking platform with customer-facing banking features.',
      'Enabled bilingual (English/Urdu) experiences with 1,000+ localized strings across multiple projects.',
      'Delivered key e‑commerce payment and checkout features, including E‑Wallet, discounts and return & refund flows.',
      'Optimized e‑commerce admin workflows with faster search, clearer payment status and a responsive layout, improving usability by ~25%.',
      'Resolved critical production bugs and added fallback handling to prevent crashes and improve overall reliability.',
      'Optimized application performance through code splitting, reusable components and minimized unnecessary network requests.',
      'Managed and prepared releases across QA, UAT and production through CI/CD pipelines, structured branching and merge conflict resolution.',
      'Proactively spotted improvement opportunities and applied best practices to keep the codebase clean and maintainable.',
      'Collaborated with designers, developers, QA and product teams through sprint planning and daily stand-ups to deliver high-quality software.',
    ],
    tech: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Ant Design', 'Material UI', 'PrimeReact', 'Firebase', 'CI/CD'],
  },
  {
    title: 'Software Engineer',
    company: 'Freelance',
    when: 'Jan 2024 — Dec 2024 · Remote, UAE client',
    summary: 'I built two full React.js applications for a client in the UAE.',
    points: [
      'Built a case management dashboard with separate client and admin panels.',
      'Connected real-time APIs so data and interactions update live.',
      'Kept the code responsive, modular and component-based, using Git branching and pull requests.',
      'Followed accessibility standards and tested across browsers for a global user base.',
    ],
    tech: ['React.js', 'REST APIs', 'Git'],
  },
  {
    title: 'Web Development Intern',
    company: 'Brainwave Matrix Solutions',
    when: 'Sep 2024 — Oct 2024',
    points: [
      'Built a responsive landing page for a clothing brand in React.js.',
      'Designed and built the frontend of an e‑commerce website.',
    ],
  },
  {
    title: 'UI/UX Design Intern',
    company: 'CodSoft',
    when: 'Sep 2023 — Oct 2023',
    points: [
      'Designed a simple mobile app sign-up flow and a restaurant menu interface.',
      'Designed a responsive web layout for Snaptastic.',
    ],
    tech: ['Figma', 'Balsamiq'],
  },
]

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'banking', label: 'Banking' },
  { id: 'ecommerce', label: 'E‑commerce' },
  { id: 'personal', label: 'Personal & freelance' },
]

// points can be plain strings or { label, text } for a bold lead-in.
export const projects = [
  {
    category: 'banking',
    wide: true,
    kind: 'Banking · CloudAsset',
    title: 'Commercial Bank: Internet Banking, Admin & Website',
    summary: "Features and fixes across four of a commercial bank's digital products.",
    columns: [
      {
        heading: 'Internet Banking',
        points: [
          'Credit Card Bill Payment flow',
          'Updated Change Card PIN flow',
          'Lifetime e‑commerce enablement for debit cards',
          'Faster mini statement API, with correct credit/debit display',
          'Amount validation and mobile inquiry for 1‑Bill',
        ],
      },
      {
        heading: 'Admin Portal',
        points: [
          'Global app versioning settings',
          'RaastID column and filter on the IFT report',
          'Waiting on the API no longer counts as inactive time',
          'Report downloads managed in Redux',
        ],
      },
      {
        heading: 'Website & Account Opening',
        points: [
          'Remittance Tracker page built on Firebase',
          'Fixed Google Translate language switching across the site',
          'SEO for key pages; branch data converted from Excel to JSON',
          '250+ English/Urdu localization strings',
        ],
      },
    ],
    tech: ['React', 'Redux Toolkit', 'Firebase', 'i18n', 'PrimeReact'],
  },
  {
    category: 'ecommerce',
    kind: 'E‑commerce · CloudAsset',
    title: 'E‑commerce Storefront',
    summary: 'Shopping features for a live e‑commerce store, from wishlists to checkout payments.',
    points: [
      { label: 'Wishlist:', text: 'heart toggles, a management page, plus "Add All to Cart" and "Add to Cart & Remove"' },
      { label: 'E‑Wallet:', text: 'pay in full or in part from the wallet, alone or combined with another method at checkout' },
      { label: 'Return & Refund:', text: 'request flow with live status updates' },
    ],
    more: [
      { label: 'Discounts:', text: 'calculation logic shown across checkout and order summaries' },
      { label: 'Notify Me:', text: 'emails shoppers when an out-of-stock product is back' },
      'Redesigned login, signup and forgot-password, with a new reset flow',
      'Cookie consent with preferences, newsletter signup, FAQ and footer',
    ],
    tech: ['Next.js', 'TypeScript', 'RTK Query', 'Tailwind'],
  },
  {
    category: 'ecommerce',
    kind: 'Admin tooling · CloudAsset',
    title: 'E‑commerce Admin Panel',
    summary: 'Stability and usability work for the team running the store, improving admin usability by ~25%.',
    points: [
      'Reworked the sidebar so it never covers content, using a responsive layout and z-index fixes',
      'Fixed order details not loading on refresh by correcting hydration, data fetching and routing',
      'Added data fallbacks so screens never go blank or crash when the API returns partial data',
      'Category and brand search, payment status on delivery orders, and an Operations flow',
    ],
    tech: ['Next.js', 'Ant Design', 'Redux'],
  },
  {
    category: 'personal',
    kind: 'Freelance · UAE',
    title: 'Case Management Dashboard',
    summary: 'Two React applications for a UAE client: a client portal and an admin panel for managing cases end to end.',
    points: [
      { label: 'Two apps, two audiences:', text: 'a client panel where users follow their own cases, and an admin panel where the team manages every case' },
      { label: 'Role-based access:', text: 'each role sees only the screens and actions meant for it' },
      { label: 'Live data:', text: 'real-time API integration, so case updates appear without a page reload' },
      { label: 'Built to grow:', text: 'a shared library of reusable, modular components used across both apps' },
      { label: 'Works for everyone:', text: 'responsive on every screen size, built to accessibility standards and tested across browsers' },
      { label: 'Clean delivery:', text: 'Git branching and pull-request reviews, working remotely with the client and shipping on time' },
    ],
    tech: ['React.js', 'REST APIs', 'Responsive UI', 'Accessibility', 'Git'],
  },
  {
    category: 'personal',
    kind: 'Final Year Project',
    title: 'Healthcare Management System',
    summary: 'I built the complete React frontend of a hospital management platform that brings admins, patients and doctors into one system.',
    points: [
      { label: 'Three roles, one platform:', text: 'separate dashboards and workflows for admins, patients and doctors, each showing only what that role needs' },
      { label: 'For doctors:', text: 'screens to manage patient records and keep track of appointments in one place' },
      { label: 'For patients:', text: 'simple, accessible screens that make booking and following up on care easy' },
      { label: 'For admins:', text: 'tools that cut down routine administrative work' },
      { label: 'Design first:', text: 'planned the user flows and layouts before building, so every screen stays clear and consistent' },
      { label: 'Solid foundation:', text: 'reusable React components and a responsive layout across devices' },
    ],
    tech: ['React.js', 'JavaScript', 'Role-based UI', 'Responsive UI', 'UI/UX'],
  },
  {
    category: 'personal',
    kind: 'Side project',
    title: 'React Text‑to‑Speech',
    summary: "A small React app that reads typed text aloud using the browser's speech synthesis.",
    tech: ['React.js', 'Web Speech API'],
  },
  {
    category: 'personal',
    kind: 'Internship',
    title: 'Clothing Brand Landing & Store',
    summary: 'A responsive landing page and e‑commerce frontend built at Brainwave Matrix Solutions.',
    tech: ['React.js', 'Responsive CSS'],
  },
]

export const skills = [
  { group: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { group: 'Backend', items: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'] },
  { group: 'State & data', items: ['Redux Toolkit', 'RTK Query', 'REST APIs', 'Firebase', 'i18n'] },
  { group: 'UI libraries', items: ['Tailwind CSS', 'Ant Design', 'Material UI', 'PrimeReact', 'CSS Modules'] },
  { group: 'Design & workflow', items: ['Figma', 'Balsamiq', 'Git', 'CI/CD', 'Jira', 'Agile / Scrum'] },
  { group: 'Also familiar', items: ['Python', 'C', 'React Native', 'Power BI'] },
]

export const education = [
  { title: 'MS Computer Science & Information Technology', place: 'NED University of Engineering and Technology' },
  { title: 'BS Software Engineering', place: 'UBIT, University of Karachi', meta: ['Dec 2020 – Dec 2024', 'CGPA 3.58', 'Gold Medalist · 1st Position'] },
  { title: 'Intermediate (Pre‑Engineering)', place: 'BAMM P.E.C.H.S College for Women', meta: ['2020', '85.82% A+'] },
  { title: 'Matriculation (Computer Science)', place: 'White House Grammar School', meta: ['2018', '89.29% A+'] },
]

export const awards = [
  { title: 'Gold Medalist, 1st Position in BS Software Engineering', place: 'University of Karachi', meta: ['2024'] },
  { title: "PM's Merit-Based Laptop Scheme", place: 'Higher Education Commission', meta: ['2024'] },
  { title: 'Top position, all campuses', place: 'White House Grammar School', meta: ['2018'] },
  { title: 'Highest Achiever', place: 'Adamjee Coaching Centre', meta: ['2018'] },
]

export const certifications = [
  { title: 'Foundations: Data, Data, Everywhere', place: 'Google', meta: ['Jul 2026'], url: 'https://coursera.org/share/9c4247f3e1bb65c1bd120cc6437ff5f8' },
  { title: 'Foundations of User Experience (UX) Design', place: 'Google', meta: ['Jul 2026'], url: 'https://www.coursera.org/account/accomplishments/records/XLQ6YMK7CSXC' },
  { title: 'Kafka Basics', place: 'Great Learning', meta: ['Feb 2026'] },
  { title: 'Introduction to Relational Database and SQL', place: 'Coursera', meta: ['Nov 2025'], url: 'https://coursera.org/share/b64c6b526e17830d987d2b5c41d9926c' },
  { title: 'Power BI for Beginners: Build your First Report', place: 'Coursera', meta: ['Mar 2025'], url: 'https://www.coursera.org/account/accomplishments/records/S1CXOPLGDLGA' },
  { title: 'Software Testing', place: 'Great Learning', meta: ['Jul 2024'] },
  { title: 'Responsive Web Development', place: 'Udemy', meta: ['Jul 2023'], url: 'https://www.udemy.com/certificate/UC-54358774-0160-4be7-acf0-ce3cc62cc319/' },
  { title: 'Fundamentals of Network Security', place: 'Udemy', meta: ['Jul 2023'], url: 'https://www.udemy.com/certificate/UC-c441f607-8d46-40d9-bc5b-67bc211c6204/' },
  { title: 'Front‑End Web Development Bootcamp (JavaScript & React.js)', place: 'DevTown' },
  { title: 'Software Engineering & Java Programming', place: 'NED Academy, NED University' },
]
