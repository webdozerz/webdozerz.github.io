// English content for /en and /resume/en. Mirrors data/profile.ts — keep both in sync.
import type { Job, PetProject, SketchKind } from './profile'
import { yearsOfExperience } from './profile'

export const profileEn = {
  firstName: 'Ilya',
  lastName: 'Andryushov',
  role: 'Frontend Developer',
  grade: 'Senior',
  city: 'Tomsk, Russia',
  workFormat: 'remote, hybrid or on-site',
  stackLine: 'Vue 3 · Nuxt · TypeScript',
  focusLabel: 'Among my projects:',
  focus: ['crypto exchange trading terminals', 'financial admin panels', 'multilingual SSR websites', 'Telegram Mini Apps'],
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
        points: [
          "Lead frontend developer: 82% of commits in a 90k-line project.",
          "Built the Pro trading terminal on Dockview: drag-and-drop panels (order book, chart, order form, trades), saved layouts, a dark theme and a separate mobile terminal.",
          "Integrated the TradingView Charting Library with a custom WebSocket datafeed and kept the order book in sync in real time.",
          "Implemented fiat and crypto deposits and withdrawals (IBAN, SWIFT, Travel Rule), KYC/KYB via Sumsub, Google sign-in with 2FA.",
          "Built a UI kit of 31 components on top of PrimeVue with design tokens; the interface is in English and Arabic with RTL support.",
        ],
        sketch: 'terminal',
        case: {
          task: "Trading platform for a spot exchange: a simple mode for beginners and a professional terminal for traders.",
          role: "Lead frontend developer: UI kit, terminal, wallet, account security.",
          decision: "A terminal of drag-and-drop Dockview panels with saved layouts; the order book, trades and TradingView chart run on three Socket.IO channels; order amounts are calculated with BigNumber, free of rounding errors.",
          result: "Pro and Lite modes, a mobile terminal, four order types, KYC/KYB and fiat payments in one interface, in two languages with RTL.",
        },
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
        points: [
          "Main developer: 68% of commits in a project with 95 routes and about 3,100 automated tests.",
          "Added 2FA confirmation for sensitive administrator actions and table auto-refresh without extra re-renders, aware of tab visibility.",
          "Set up CI: tests in 3 parallel shards, type checking, a pre-push hook that runs tests for changed files.",
        ],
        sketch: 'admin',
        case: {
          task: "The exchange back office for operations, AML and finance teams: request review, risks, fees, policies.",
          role: "Main developer of the dashboard and the AML, policies and finance modules; set up CI.",
          decision: "Sensitive administrator actions are confirmed with 2FA and a stated reason; tables update in real time but don't re-render without changes and don't poll the server from a background tab.",
          result: "95 routes and about 3,100 automated tests; CI runs them in three parallel shards and checks types before merge.",
        },
      },
      {
        title: 'Crypto exchange service',
        period: 'Nov 2025 — Feb 2026',
        stack: ['Vue 3', 'vite-ssg', 'Pinia', 'TanStack Query', 'Socket.IO'],
        highlights: [
          'Built the client app and the admin panel from scratch in **4 months**: author of **90%** of commits',
          'Implemented exchange with a locked rate and timer, order statuses over WebSocket, **3** languages',
        ],
        points: [
          "Lead frontend developer (90% of commits): the client app and admin panel from scratch in 4 months.",
          "A prerendered landing page, an exchange widget with a locked rate, a step-by-step exchange with order statuses over WebSocket.",
          "Authentication with 2FA (TOTP, email) and token refresh, KYC via Sumsub, transaction history with filters and export.",
        ],
        sketch: 'exchange',
        case: {
          task: "An instant crypto and fiat exchange service with an admin panel, from scratch.",
          role: "Lead frontend developer: the client app and the whole admin panel.",
          decision: "The rate is locked for the deal with a timer and a warning when it changes; order status arrives over WebSocket; the landing page is prerendered for search.",
          result: "From an empty repository to the client app and admin panel in 4 months; three languages, including Arabic.",
        },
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
        points: [
          "Set up the project on the Starter Kit and moved it to Nuxt 4; main author on the team (about 60% of commits).",
          "Built a library of 38 reusable sections.",
          "Built the CMS integration: content, SEO meta (canonical, hreflang, Open Graph) and Google Analytics are managed from the CMS; 15 languages, including Arabic and Farsi (RTL).",
          "Built the API layer with types generated from OpenAPI and a WebSocket quotes ticker with auto-reconnect.",
        ],
        sketch: 'cms',
        case: {
          task: "A new website for an international Forex/CFD broker in 15 languages, with content run by marketing through a headless CMS.",
          role: "Bootstrapped the project and became the main frontend author on the team.",
          decision: "Pages are assembled from 38 reusable sections, while content, SEO meta and analytics come from the CMS; API types are generated from OpenAPI.",
          result: "Marketing changes pages without developers; the Chinese and UK versions of the site were launched in 1–2 days each.",
        },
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
        points: [
          "Author of 82% of commits: base UI components, an API layer with types generated from OpenAPI, auth, validation, i18n, theme and typography.",
          "A Docker image with nginx that reads its config at startup: one build for all environments. Conventional commits, husky, type checks before commit, an automatic changelog.",
          "16 convention docs and skills for AI agents: building layouts from Figma, connecting a page to the API, the changelog.",
          "4 commercial projects launched on the template, including all of the above.",
        ],
        sketch: 'kit',
        case: {
          task: "So that every new studio project doesn't start from zero and reinvent the architecture.",
          role: "Author of most of the template, conventions and documentation.",
          decision: "Ready UI components, an API layer with generated types, auth and releases out of the box; the Docker image reads its config at startup, so one build serves all environments; rules and skills for AI agents.",
          result: "4 commercial projects have launched on the template, each starting with a ready architecture, CI and a consistent code style.",
        },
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
        points: [
          "Rolled out Claude Code and Cursor across the team: CLAUDE.md, AGENTS.md, rules and skills in every Starter Kit project.",
          "Helped introduce Spec-Driven Development with OpenSpec: the analyst describes a change in the specifications repository, the developer implements their task group with an agent through a design and a plan, spec discrepancies are escalated to the team lead and added to the spec in a separate PR, QA gets acceptance e2e tests from the scenarios.",
          "A VS Code and Cursor extension for this process: task step, blockers, plan progress per PR; branch, agent run, checks and spec updates with one click.",
          "SDD Hub, a desktop app (Electron, React, TypeScript) for the whole team: a board of changes by step from spec to release, a “Waiting for me” tab for each of six roles, cycle times, notifications, running Claude Code for a change in a built-in terminal, auto-update; builds for macOS, Windows and Linux.",
          "A Chrome extension that turns a Confluence spec into Jira epics, stories and tasks via an LLM.",
          "A vacation approval Telegram bot in Python: roles from employee to HR, requests create Jira issues, 64 tests.",
          "A team food ordering Telegram bot: 10 menu parsers, a shared cart, delivery cost splitting.",
        ],
        sketch: 'tools',
        case: {
          task: "Make AI-assisted development predictable and remove routine from the team: turning specs into tasks, working with Jira, approvals.",
          role: "Initiator and author of the tools.",
          decision: "A Spec-Driven Development process: the analyst writes a specification, the developer implements it with an agent through a plan, discrepancies go to the team lead, QA gets tests for the same scenarios; a VS Code extension and the SDD Hub desktop app show where each change stands and run the right commands. Claude Code and Cursor with skills in every project; a Chrome extension turns a Confluence page into Jira tasks via an LLM; Jira right inside VS Code; Telegram bots for vacations and lunches.",
          result: "Agent-written code follows an agreed specification instead of “whatever it comes up with”; a Confluence spec is split into epics and tasks in one click; vacations are approved in Telegram and land in Jira automatically.",
        },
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
        points: [
          "Telegram Mini Apps with an audience of over 1 million users.",
          "Worked on more than 5 cryptocurrency exchanges.",
          "Migrated a project from Vue 2 to Nuxt and TypeScript.",
          "Performance optimization: load time cut by 40%.",
          "Mentoring new hires; planning, assigning tasks, tracking and reporting on projects.",
        ],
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
    points: [
      'Developed web applications for partners and agencies.',
      'Designed and integrated APIs together with backend developers.',
      'Built the responsive version of the corporate website; traffic grew by 30%.',
    ],
  },
]

export const petProjectsEn: PetProject[] = [
  {
    title: 'vue-indexdb-sync',
    kind: 'npm package',
    description: 'Vue 3 and Pinia plugin: stores data offline in IndexedDB and syncs a retry queue once the network is back.',
    stack: ['Vue 3', 'Pinia', 'IndexedDB', 'Vitest'],
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/vue-indexdb-sync' },
      { label: 'GitHub', href: 'https://github.com/webdozerz/vue-indexdb' },
    ],
  },
  {
    title: 'Jira for VS Code',
    kind: 'VS Code extension',
    description: 'Jira Data Center issues right in the editor: tree by status and sprint, comments, worklogs, status changes and a branch from an issue.',
    stack: ['TypeScript', 'VS Code API', 'esbuild', 'Vitest'],
    links: [{ label: 'GitHub', href: 'https://github.com/webdozerz/jira-vscode' }],
  },
  {
    title: 'Confluence → Jira AI',
    kind: 'Chrome extension',
    description: 'Turns a Confluence spec into Jira epics, stories and tasks: an LLM parses the page and returns a task plan as JSON.',
    stack: ['Manifest V3', 'LLM API', 'Jira REST'],
    links: [],
    note: 'Internal tool',
  },
  {
    title: 'PetHub',
    kind: 'Telegram Mini App',
    description: 'A catalog of developers\' pet projects with ratings, comments and an admin panel. Telegram login with signature verification.',
    stack: ['Vue 3', 'Firebase', 'Vercel Functions'],
    links: [{ label: '@petpjhub_bot', href: 'https://t.me/petpjhub_bot' }],
  },
  {
    title: 'MindBalance',
    kind: 'Telegram Mini App',
    description: 'Self-regulation techniques for anxiety and stress, with progress history.',
    stack: ['Vue 3', 'Firebase', 'motion-v'],
    links: [{ label: '@psy_peas_bot', href: 'https://t.me/psy_peas_bot' }],
  },
  {
    title: 'Effort calculator',
    kind: 'Tool',
    description: 'Estimates frontend tasks with complexity and risk factors. Can create issues in Jira.',
    stack: ['Nuxt', 'TypeScript'],
    links: [{ label: 'Open (in Russian)', href: '/effort', internal: true }],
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

export const sketchCaptionsEn: Record<SketchKind, string> = {
  terminal: 'Pro terminal: pairs, chart, order book, order form',
  admin: 'Back office: metrics, trends, request queue',
  exchange: 'Exchange with a locked rate and order statuses',
  cms: 'One CMS — 15 languages, LTR and RTL',
  kit: 'Base UI kit components',
  tools: 'Spec from Confluence → tasks in Jira',
}

// Карточки кейсов на /en: сами страницы кейсов только на русском.
export const casesEn: Record<string, { title: string, short: string, date: string }> = {
  '22bee': {
    title: 'Redesign of the Honey & Combs website',
    short: 'A price list that does the math instead of “leave your phone number”: buyers pick honey varieties, see the weight, wholesale price and total, and send a ready order.',
    date: 'December 2026',
  },
  olimpfish: {
    title: 'Redesign of the Olimp Fish online store',
    short: 'A new design on their existing WordPress and WooCommerce: weight and price are visible right away, while orders, delivery, payment and emails work as before.',
    date: 'November 2026',
  },
}
