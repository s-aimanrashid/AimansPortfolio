// Answers visitor questions from the portfolio data. Runs entirely in the
// browser: no API key, no server, nothing a visitor types leaves the page.
import { profile, experience, projects, skills, education, awards, certifications, RESUME_URL } from '../data'

const first = profile.short
const current = experience[0]
const freelance = experience.find((e) => e.company === 'Freelance')
const interns = experience.filter((e) => /intern/i.test(e.title))
const allTech = [...new Set([...skills.flatMap((s) => s.items), ...experience.flatMap((e) => e.tech || []), ...projects.flatMap((p) => p.tech || [])])]

const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Resume (PDF)', href: RESUME_URL },
]

const norm = (s) => s.toLowerCase().replace(/[‑–—]/g, '-').replace(/[^a-z0-9+#./\s-]/g, ' ').replace(/\s+/g, ' ').trim()
// Whole-word match (plural allowed), so "hi" never matches "hiring".
const has = (q, words) => words.reduce((n, w) => n + (new RegExp(`(^|[^a-z0-9])${w.replace(/[.+#]/g, '\\$&')}(s|es)?(?=$|[^a-z0-9])`).test(q) ? 1 : 0), 0)

// Tech names a visitor might type, mapped to how they appear in the data.
const techAliases = {
  react: 'React.js', reactjs: 'React.js', 'react.js': 'React.js', next: 'Next.js', nextjs: 'Next.js', 'next.js': 'Next.js',
  typescript: 'TypeScript', ts: 'TypeScript', javascript: 'JavaScript', js: 'JavaScript', java: 'Java',
  spring: 'Spring Boot', 'spring boot': 'Spring Boot', springboot: 'Spring Boot', postgres: 'PostgreSQL', postgresql: 'PostgreSQL',
  sql: 'PostgreSQL', redux: 'Redux Toolkit', 'rtk query': 'RTK Query', tailwind: 'Tailwind CSS', 'ant design': 'Ant Design', antd: 'Ant Design',
  'material ui': 'Material UI', mui: 'Material UI', primereact: 'PrimeReact', firebase: 'Firebase', figma: 'Figma', balsamiq: 'Balsamiq',
  git: 'Git', jira: 'Jira', python: 'Python', 'react native': 'React Native', 'power bi': 'Power BI', html: 'HTML5', css: 'CSS3',
  'ci/cd': 'CI/CD', cicd: 'CI/CD', i18n: 'i18n', scrum: 'Agile / Scrum', agile: 'Agile / Scrum', kafka: 'Kafka',
}

function techAnswer(q) {
  const keys = Object.keys(techAliases).filter((k) => has(q, [k]))
  // "react native" should not also count as "react".
  const found = keys.filter((k) => !keys.some((o) => o !== k && o.includes(k))).map((k) => techAliases[k])
  const names = [...new Set(found)]
  if (!names.length) return null
  const parts = names.map((name) => {
    if (name === 'Kafka') {
      const c = certifications.find((x) => /kafka/i.test(x.title))
      return `${name}: she has a ${c.title} certificate from ${c.place}, but hasn't used it on a production project yet.`
    }
    if (!allTech.includes(name)) return `${name}: not something listed in her experience.`
    const where = [
      ...experience.filter((e) => (e.tech || []).includes(name)).map((e) => (e.company === 'Freelance' ? 'freelance work' : e.company)),
      ...projects.filter((p) => (p.tech || []).some((t) => t.startsWith(name.replace('.js', '')))).map((p) => p.title),
    ]
    const group = skills.find((s) => s.items.includes(name))
    if (group?.group === 'Also familiar') return `${name}: familiar with it, though it isn't her main stack.`
    return where.length
      ? `${name}: yes. She has used it in ${[...new Set(where)].slice(0, 3).join(', ')}.`
      : `${name}: yes, it's part of her ${group ? group.group.toLowerCase() : ''} skill set.`
  })
  return { text: parts.join('\n'), follow: ['What projects has she built?', 'What is her full tech stack?'] }
}

// Site copy is written in first person; the assistant talks about her.
const third = (t) => t.replace(/^I own\b/, 'She owns').replace(/^I built\b/, 'She built').replace(/^I /, 'She ')
const project = (re) => projects.find((p) => re.test(p.title))
const pointText = (p) => (typeof p === 'string' ? p : `${p.label} ${p.text}`)
const projectAnswer = (p) => ({
  text: `${p.title} (${p.kind}). ${third(p.summary)}`,
  list: p.columns ? p.columns.map((c) => `${c.heading}: ${c.points.slice(0, 3).join('; ')}`) : (p.points || []).slice(0, 4).map(pointText),
  follow: ['What other projects has she built?', 'What tech does she use?'],
})

const intents = [
  {
    keys: ['hire', 'hiring', 'available', 'availability', 'open to', 'opportunity', 'opportunities', 'remote', 'onsite', 'on-site', 'relocate', 'looking', 'notice', 'job offer', 'vacancy'],
    answer: () => ({ text: `Yes, she's open to software engineering roles, both remote and on-site, across React/Next.js and Java Spring Boot. The quickest way to reach her is email or LinkedIn.`, links: contactLinks }),
  },
  {
    keys: ['current', 'currently', 'now', 'cloudasset', 'job', 'role', 'position', 'company', 'working', 'abhi'],
    answer: () => ({
      text: `She is a ${current.title} at ${current.company} (${current.when}). ${third(current.summary)}`,
      list: current.points.slice(1, 6),
      follow: ['What banking work has she done?', 'What e-commerce features did she build?'],
    }),
  },
  {
    keys: ['experience', 'years', 'how long', 'career', 'worked', 'history', 'saal', 'tajurba'],
    answer: () => ({
      text: `She has 3 years of software engineering experience:`,
      list: experience.map((e) => `${e.title}, ${e.company === 'Freelance' ? 'Freelance' : e.company} (${e.when})`),
      follow: ['Tell me about her freelance work', 'What does she do at CloudAsset?'],
    }),
  },
  {
    keys: ['freelance', 'uae', 'client', 'case management', 'dashboard'],
    answer: () => ({ ...projectAnswer(project(/case management/i)), text: `${freelance.when.split(' · ')[0]}, remote. She built two React.js applications for a UAE client: a client portal and an admin panel for managing cases end to end.` }),
  },
  {
    keys: ['intern', 'internship', 'internships', 'brainwave', 'codsoft'],
    answer: () => ({ text: 'Her internships:', list: interns.map((e) => `${e.title} at ${e.company} (${e.when}): ${e.points[0]}`), follow: ['What is her current job?'] }),
  },
  {
    keys: ['bank', 'banking', 'internet banking', 'admin portal', 'remittance', 'raast', 'card'],
    answer: () => projectAnswer(projects[0]),
  },
  {
    keys: ['ecommerce', 'e-commerce', 'store', 'shop', 'checkout', 'wallet', 'e-wallet', 'wishlist', 'refund', 'payment', 'payments'],
    answer: () => {
      const s = project(/storefront/i), a = project(/admin panel/i)
      return { text: `${s.summary} She also improved the store's admin panel, ${a.summary.charAt(0).toLowerCase()}${a.summary.slice(1)}`, list: [...s.points, ...s.more.slice(0, 2)].map(pointText), follow: ['What banking work has she done?', 'What tech does she use?'] }
    },
  },
  {
    keys: ['healthcare', 'hospital', 'fyp', 'final year', 'medical', 'doctor'],
    answer: () => projectAnswer(project(/healthcare/i)),
  },
  {
    keys: ['speech', 'text to speech', 'tts'],
    answer: () => projectAnswer(project(/speech/i)),
  },
  {
    keys: ['project', 'projects', 'built', 'build', 'portfolio', 'work samples', 'made', 'banaya'],
    answer: () => ({ text: 'Here are the projects on her portfolio:', list: projects.map((p) => `${p.title} (${p.kind})`), follow: ['Tell me about the banking project', 'Tell me about the e-commerce work', 'What was her final year project?'] }),
  },
  {
    keys: ['skill', 'skills', 'stack', 'tech', 'technologies', 'tools', 'languages do', 'framework', 'frameworks', 'know'],
    answer: () => ({ text: 'Her skills:', list: skills.map((s) => `${s.group}: ${s.items.join(', ')}`), follow: ['Does she know Spring Boot?', 'What projects has she built?'] }),
  },
  {
    keys: ['design', 'designer', 'ui/ux', 'ux', 'ui', 'wireframe', 'prototype'],
    answer: () => {
      const c = interns.find((e) => /ui\/ux/i.test(e.title))
      return { text: `Yes. She did a ${c.title} role at ${c.company} (${c.when}) using Figma and Balsamiq, holds Google's Foundations of UX Design certificate, and plans user flows and layouts before building.`, list: c.points, follow: ['What projects has she built?'] }
    },
  },
  {
    keys: ['backend', 'back-end', 'full stack', 'fullstack', 'server', 'database', 'api', 'apis'],
    answer: () => ({ text: `On the backend she works with ${skills.find((s) => s.group === 'Backend').items.join(', ')}. Most of her production work is frontend (React, Next.js), connected to REST APIs, so she is comfortable across the stack.`, follow: ['What is her full tech stack?'] }),
  },
  {
    keys: ['education', 'degree', 'university', 'study', 'studied', 'cgpa', 'gpa', 'ms', 'bs', 'masters', 'bachelor', 'ned', 'karachi university', 'ubit', 'padhai', 'school', 'college'],
    answer: () => ({ text: 'Her education:', list: education.map((e) => `${e.title}, ${e.place}${e.meta ? ` (${e.meta.join(', ')})` : ''}`), follow: ['What awards has she won?', 'What certifications does she have?'] }),
  },
  {
    keys: ['gold', 'medal', 'medalist', 'award', 'awards', 'achievement', 'achievements', 'honor', 'first position', '1st', 'topper', 'laptop'],
    answer: () => ({ text: 'Yes. She is a Gold Medalist with 1st position in BS Software Engineering at the University of Karachi (2024). Her awards:', list: awards.map((a) => `${a.title}, ${a.place} (${a.meta.join(', ')})`), follow: ['What is her education?'] }),
  },
  {
    keys: ['certification', 'certifications', 'certificate', 'certificates', 'certified', 'course', 'courses', 'coursera', 'udemy', 'google'],
    answer: () => ({ text: `She has ${certifications.length} certifications:`, list: certifications.map((c) => `${c.title}, ${c.place}${c.meta ? ` (${c.meta[0]})` : ''}`), follow: ['What are her skills?'] }),
  },
  {
    keys: ['contact', 'email', 'mail', 'reach', 'linkedin', 'phone', 'number', 'message', 'connect', 'rabta'],
    answer: () => ({ text: `You can reach ${first} at ${profile.email} or on LinkedIn.`, links: contactLinks }),
  },
  {
    keys: ['resume', 'cv', 'pdf', 'download'],
    answer: () => ({ text: 'You can open her resume here:', links: [{ label: 'Resume (PDF)', href: RESUME_URL }] }),
  },
  {
    keys: ['where', 'location', 'based', 'city', 'country', 'pakistan', 'kahan'],
    answer: () => ({ text: `She's based in ${profile.location} and is open to remote roles as well as on-site ones.`, follow: ['Is she open to work?'] }),
  },
  {
    keys: ['urdu', 'english', 'language', 'languages', 'localization', 'localisation', 'bilingual', 'translate'],
    answer: () => ({ text: 'She speaks English and Urdu, and has built bilingual (English/Urdu) experiences with 1,000+ localized strings across banking and e-commerce projects.' }),
  },
  {
    keys: ['why', 'strength', 'strengths', 'stand out', 'unique', 'fit', 'should we'],
    answer: () => ({
      text: 'A few reasons she stands out:',
      list: [
        'Ships real features to production for banking and e-commerce clients',
        'Owns work end to end: development, QA/UAT releases and CI/CD',
        'Improved admin usability by ~25% and fixed critical production bugs',
        'Gold Medalist, 1st position in BS Software Engineering',
        'Comfortable on both frontend (React, Next.js) and backend (Spring Boot, PostgreSQL)',
      ],
      links: contactLinks,
    }),
  },
  {
    keys: ['hi', 'hello', 'hey', 'salam', 'assalam', 'aoa', 'good morning', 'good evening'],
    answer: () => ({ text: `Hi! I'm ${first}'s assistant. Ask me about her experience, projects, skills, education or how to reach her.`, follow: ['Who is Aiman?', 'Is she open to work?', 'What are her skills?'] }),
  },
  {
    keys: ['who', 'introduce', 'yourself', 'summary', 'background', 'about her', 'about aiman', 'kaun', 'bare'],
    answer: () => ({
      text: `${profile.name} is a software engineer with 3 years of experience. She currently works at ${current.company}, building banking and e-commerce web apps with React.js, Next.js and TypeScript, and also works with Java Spring Boot and PostgreSQL. She is a Gold Medalist (1st position) in BS Software Engineering from the University of Karachi and is doing her MS at NED University.`,
      follow: ['What does she do at CloudAsset?', 'What projects has she built?', 'How can I contact her?'],
    }),
  },
  {
    keys: ['thanks', 'thank you', 'thx', 'shukriya', 'great', 'nice', 'cool', 'ok', 'okay', 'bye'],
    answer: () => ({ text: `You're welcome! If you'd like to talk to ${first} directly, email or LinkedIn works best.`, links: contactLinks.slice(0, 2) }),
  },
]

export const starters = ['Who is Aiman?', 'Is she open to work?', 'What are her skills?', 'What projects has she built?']

export function answer(input) {
  const q = norm(input)
  if (!q) return null
  let best = null
  let bestScore = 0
  for (const it of intents) {
    const score = has(q, it.keys)
    if (score > bestScore) { best = it; bestScore = score }
  }
  // A direct "does she know X" question is answered with the tech check.
  const tech = techAnswer(q)
  if (tech && best?.keys.includes('hire')) {
    const h = best.answer()
    return { ...h, text: `${h.text}\n${tech.text}` }
  }
  if (tech && (bestScore <= 1 || /\b(know|use|used|work with|experience (in|with)|familiar|does she|can she|aata)\b/.test(q))) return tech
  if (best) return best.answer()
  return {
    text: `I can only answer questions about ${first}'s work. Try asking about her experience, projects, skills, education or how to contact her.`,
    follow: starters,
  }
}
