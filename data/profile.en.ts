// English version of the resume (/resume/en). Mirrors data/profile.ts — keep both in sync.
import type { Job, PetProject } from './profile'
import { yearsOfExperience } from './profile'

export const profileEn = {
  firstName: 'Ilya',
  lastName: 'Andryushov',
  role: 'Frontend Developer',
  grade: 'Senior',
  city: 'Tomsk, Russia',
  workFormat: 'remote, hybrid or on-site',
  stackLine: 'Vue 3 · Nuxt · TypeScript',
  leadIntro: 'I own complex frontends end to end: from architecture and the UI kit to API integration and real-time data.',
  lead: 'In recent years: crypto exchange trading terminals, financial admin panels, multilingual SSR websites and Telegram Mini Apps.',
  about: 'On my projects I am responsible for the starter template, UI kit, API layer with generated types, WebSocket real-time, tests and CI. I write code together with AI agents from agreed specifications and help the team work the same way. I mentor new developers and plan the work on the project.',
}

export const statsEn = [
  { value: `${yearsOfExperience()}+`, label: 'years of commercial development' },
  { value: '1M+', label: 'Telegram Mini Apps users' },
  { value: '5+', label: 'crypto exchanges in my portfolio' },
  { value: '4', label: 'commercial projects built on my Starter Kit' },
]

export const jobsEn: Job[] = [
  {
    company: 'Crypton Studio',
    role: 'Frontend Developer',
    period: 'Jan 2022 — present',
    place: 'Tomsk',
    summary: 'Custom software studio: crypto exchanges, fintech services, multilingual websites and internal tools.',
    projects: [
      {
        title: 'Crypto exchange, client platform',
        period: '2026',
        stack: ['Vue 3', 'TypeScript', 'Pinia', 'TanStack Query', 'Socket.IO', 'PrimeVue 4', 'TradingView', 'Dockview'],
        highlights: [
          'Led the trading platform frontend: author of **82%** of commits in a **90k**-line codebase',
          'Built a Pro terminal from drag-and-drop Dockview panels and a separate mobile terminal',
          'Integrated TradingView and a real-time order book over **3** Socket.IO channels',
          'Implemented **4** order types (Limit, Market, Stop-Limit, OCO) with precise BigNumber arithmetic',
          'Built a UI kit of **31** components; the interface ships in **2** languages with RTL, KYC/KYB via Sumsub',
        ],
        points: [],
      },
      {
        title: 'Crypto exchange, admin panel',
        period: '2026',
        stack: ['Vue 3', 'TypeScript', 'TanStack Query', 'ECharts', 'Vitest'],
        highlights: [
          'Built the dashboard and the AML, policies and finance modules in a **95**-route panel',
          'Split the CI run of **~3,100** automated tests into **3** parallel shards and added type checking',
          'Added 2FA confirmation for sensitive administrator actions',
        ],
        points: [],
      },
      {
        title: 'Crypto exchange service',
        period: 'Nov 2025 — Feb 2026',
        stack: ['Vue 3', 'vite-ssg', 'Pinia', 'TanStack Query', 'Socket.IO'],
        highlights: [
          'Built the client app and the admin panel from scratch in **4 months**: author of **90%** of commits',
          'Implemented exchange with a locked rate and timer, order statuses over WebSocket, **3** languages',
        ],
        points: [],
      },
      {
        title: 'International broker website',
        period: 'Jul — Sep 2026',
        stack: ['Nuxt 4', 'SSR', 'TypeScript', 'Payload CMS', 'TanStack Query', 'vue-i18n'],
        highlights: [
          'Bootstrapped the project on Nuxt 4 and became the main frontend author: **~60%** of the team\'s commits',
          'Built a library of **38** sections; content, SEO and analytics are managed from the CMS',
          'Supported **15** languages with RTL; launched the Chinese and UK versions in **1–2 days** each',
        ],
        points: [],
      },
      {
        title: 'Company Starter Kit',
        period: 'Oct 2025 — Jul 2026',
        stack: ['Vue 3', 'Vite', 'PrimeVue 4', 'TanStack Query', 'Docker'],
        highlights: [
          'Wrote **82%** of the template: UI components, API layer with generated types, Docker, releases',
          'Launched **4** commercial projects on the template',
          'The Docker image reads its config at startup: **one** build for all environments instead of a rebuild per environment',
          'Documented the conventions in **16** docs and skills for AI agents',
        ],
        points: [],
      },
      {
        title: 'AI-assisted development and internal tools',
        period: '2025 — 2026',
        stack: ['Claude Code', 'Cursor', 'OpenSpec', 'Electron', 'LLM API', 'VS Code API', 'Python', 'aiogram', 'PostgreSQL'],
        highlights: [
          'Rolled out Claude Code and Cursor across the team: rules and skills in every project',
          'Helped introduce Spec-Driven Development with OpenSpec: specification, plan, AI-assisted code and acceptance tests',
          'Built a VS Code and Cursor extension that walks the developer through the process steps and runs the agent, checks and spec updates with one click',
          'Created SDD Hub, an Electron and React desktop app: a board of every project change from spec to release, a role-based “Waiting for me” tab, notifications and Claude Code in a built-in terminal',
          'Built an LLM-powered Confluence → Jira Chrome extension and a Jira extension for VS Code',
          'Wrote Telegram bots: vacation approvals (PostgreSQL, **64** tests, Jira) and team food orders (**10** menu parsers)',
        ],
        points: [],
      },
      {
        title: 'Earlier projects',
        period: '2022 — 2025',
        stack: ['Vue 2', 'Nuxt', 'TypeScript', 'Telegram Mini Apps'],
        highlights: [
          'Built Telegram Mini Apps with an audience of **1M+** users',
          'Worked on **5+** cryptocurrency exchanges',
          'Migrated a project from Vue 2 to Nuxt and TypeScript',
          'Cut load time by **40%**',
          'Mentored new hires; planned and assigned tasks, reported on projects',
        ],
        points: [],
      },
    ],
  },
  {
    company: 'Astana Prom Design',
    role: 'Frontend Developer',
    period: 'Jan 2020 — Jan 2022',
    place: 'Astana',
    highlights: [
      'Developed web applications for partners and agencies',
      'Designed and integrated APIs together with backend developers',
      'Built the responsive version of the corporate website; traffic grew by **30%**',
    ],
  },
]

export const petProjectsEn: Pick<PetProject, 'title' | 'kind' | 'description'>[] = [
  {
    title: 'vue-indexdb-sync',
    kind: 'npm package',
    description: 'Vue 3 and Pinia plugin: stores data offline in IndexedDB and syncs a retry queue once the network is back.',
  },
  {
    title: 'Jira for VS Code',
    kind: 'VS Code extension',
    description: 'Jira Data Center issues right in the editor: tree by status and sprint, comments, worklogs, status changes and a branch from an issue.',
  },
  {
    title: 'Confluence → Jira AI',
    kind: 'Chrome extension',
    description: 'Turns a Confluence spec into Jira epics, stories and tasks: an LLM parses the page and returns a task plan as JSON.',
  },
  {
    title: 'PetHub',
    kind: 'Telegram Mini App',
    description: 'A catalog of developers\' pet projects with ratings, comments and an admin panel. Telegram login with signature verification.',
  },
  {
    title: 'MindBalance',
    kind: 'Telegram Mini App',
    description: 'Self-regulation techniques for anxiety and stress, with progress history.',
  },
  {
    title: 'Effort calculator',
    kind: 'Tool',
    description: 'Estimates frontend tasks with complexity and risk factors. Can create issues in Jira.',
  },
]

export const skillsEn = [
  { area: 'Languages', items: 'TypeScript, JavaScript, HTML, CSS, SCSS; Python for bots and automation' },
  { area: 'Frontend', items: 'Vue 3, Nuxt 3/4 (SSR, SSG), Vue 2, Pinia, Vue Router, TanStack Query, VueUse; React — basic' },
  { area: 'UI and charts', items: 'PrimeVue 4, Tailwind CSS, design tokens, responsive layout, RTL, Figma, TradingView Charting Library, ECharts' },
  { area: 'API and real-time', items: 'REST, OpenAPI with type generation, WebSocket, Socket.IO, headless CMS, Firebase' },
  { area: 'Quality', items: 'Vitest, Vue Test Utils, Jest, ESLint, SonarQube, husky, commitlint' },
  { area: 'Infrastructure and AI', items: 'Vite, Docker, nginx, GitHub Actions; Claude Code, Cursor, MCP, LLM API, OpenSpec' },
  { area: 'Fintech and process', items: 'Sumsub (KYC/KYB), 2FA, role-based access, BigNumber; Jira, Confluence, code review, mentoring, planning' },
]

export const educationEn = {
  place: 'Tomsk Polytechnic University',
  degree: 'BSc in Applied Mathematics and Computer Science',
  period: '2016 — 2020',
}
