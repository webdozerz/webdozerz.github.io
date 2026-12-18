<script setup lang="ts">
import { contacts, jobs as jobsRu, petProjects as petProjectsRu, profile as profileRu, skills as skillsRu } from '~/data/profile'
import { jobsEn, petProjectsEn, profileEn, skillsEn } from '~/data/profile.en'

type Line = { kind: 'in' | 'out' | 'err' | 'accent', text: string, href?: string }

const ui = useHomeUi()
const { terminalOpen } = ui
const router = useRouter()
const { en, t } = useLocale()

const profile = en.value ? profileEn : profileRu
const jobs = en.value ? jobsEn : jobsRu
const skills = en.value ? skillsEn : skillsRu
// Ссылки у пет-проектов есть только в русских данных, тексты берём по языку.
const petProjects = petProjectsRu.map((project, i) => ({ ...project, ...(en.value ? petProjectsEn[i] : {}) }))

const PROMPT = 'guest@andryushov:~$'
const pages: Record<string, string> = {
  resume: t('/resume', '/resume/en'),
  effort: '/effort',
  ipr: '/ipr',
  redesign: '/redesign',
  cases: '/cases/',
}

const lines = ref<Line[]>([])
const value = ref('')
const history = ref<string[]>([])
const historyIndex = ref(-1)
const input = ref<HTMLInputElement>()
const screen = ref<HTMLElement>()

const out = (text: string, kind: Line['kind'] = 'out', href?: string) => lines.value.push({ kind, text, href })

function greet() {
  lines.value = []
  out(t('andryushov.sh — интерактивное резюме', 'andryushov.sh — interactive resume'), 'accent')
  out(t('Введите help, чтобы увидеть команды. Tab дополняет, ↑ листает историю, Esc закрывает.', 'Type help to see the commands. Tab completes, ↑ browses history, Esc closes.'))
}

function tomskTime() {
  return new Intl.DateTimeFormat(t('ru-RU', 'en-US'), {
    timeZone: 'Asia/Tomsk',
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date())
}

const commands: Record<string, { help?: string, run: (args: string[]) => void }> = {
  help: {
    help: t('список команд', 'list of commands'),
    run: () => {
      for (const [name, cmd] of Object.entries(commands)) {
        if (cmd.help)
          out(`  ${name.padEnd(12)} ${cmd.help}`)
      }
      out(t('  …и несколько команд без описания.', '  …and a few commands without a description.'), 'accent')
    },
  },
  whoami: {
    help: t('кто я', 'who I am'),
    run: () => out(`${profile.firstName} ${profile.lastName} — ${profile.role.toLowerCase()} (${profile.grade}), ${profile.city}. ${profile.stackLine}.`),
  },
  about: {
    help: t('коротко о работе', 'a short summary of my work'),
    run: () => {
      out(profile.lead)
      out(profile.about)
    },
  },
  experience: {
    help: t('опыт работы', 'work experience'),
    run: () => {
      for (const job of jobs) {
        out(`${job.period.padEnd(20)} ${job.company} — ${job.role}`, 'accent')
        for (const project of job.projects ?? [])
          out(`  · ${project.title}`)
      }
    },
  },
  projects: {
    help: t('пет-проекты', 'side projects'),
    run: () => {
      for (const project of petProjects) {
        const link = project.links[0]
        out(`  ${project.title.padEnd(26)} ${project.kind}`, 'out', link && !link.internal ? link.href : undefined)
      }
    },
  },
  skills: {
    help: t('навыки', 'skills'),
    run: () => {
      for (const row of skills)
        out(`  ${row.area.padEnd(18)} ${row.items}`)
    },
  },
  contact: {
    help: t('как связаться', 'how to get in touch'),
    run: () => {
      out(`  email     ${contacts.email}`, 'out', `mailto:${contacts.email}`)
      out(`  telegram  ${contacts.telegramHandle}`, 'out', contacts.telegram)
      out(`  github    ${contacts.github}`, 'out', contacts.github)
    },
  },
  ls: {
    help: t('файлы и страницы', 'files and pages'),
    run: (args) => {
      if (args.includes('-a') || args.includes('-la'))
        out('.  ..  .secrets  resume.txt  resume/  effort/  ipr/  redesign/  cases/')
      else
        out('resume.txt  resume/  effort/  ipr/  redesign/  cases/')
    },
  },
  cat: {
    help: t('показать файл', 'show a file'),
    run: ([file]) => {
      if (!file) {
        out(t('Пиксель мурчит. Он гуляет по шапке сайта.', 'Pixel is purring. He is walking along the site header.'))
      }
      else if (file === 'resume.txt') {
        commands.whoami.run([])
        out(t('Полная версия: open resume, PDF: andryushov.me/resume.pdf', 'Full version: open resume, PDF: andryushov.me/resume.pdf'))
      }
      else if (file === '.secrets') {
        out(t('1. Первый коммит в этот репозиторий — сентябрь 2018.', '1. The first commit to this repository was in September 2018.'))
        out(t('2. Попробуйте Konami-код на странице: ↑↑↓↓←→←→BA.', '2. Try the Konami code on the page: ↑↑↓↓←→←→BA.'))
      }
      else {
        out(`cat: ${file ?? ''}: ${t('нет такого файла', 'no such file')}`, 'err')
      }
    },
  },
  open: {
    help: t('открыть страницу: open effort', 'open a page: open effort'),
    run: ([name]) => {
      const path = pages[(name ?? '').replace(/\/$/, '')]
      if (!path)
        return out(`open: ${t('страница не найдена. Есть', 'page not found. Available')}: ${Object.keys(pages).join(', ')}`, 'err')
      terminalOpen.value = false
      router.push(path)
    },
  },
  theme: {
    help: 'theme light | dark',
    run: ([mode]) => {
      if (mode === 'light' || mode === 'dark')
        ui.setTheme(mode)
      else
        ui.toggleTheme()
      out(`${t('Тема', 'Theme')}: ${ui.theme.value === 'dark' ? t('тёмная', 'dark') : t('светлая', 'light')}`)
    },
  },
  date: {
    help: t('время в Томске', 'time in Tomsk'),
    run: () => out(tomskTime()),
  },
  echo: { run: args => out(args.join(' ')) },
  clear: { help: t('очистить экран', 'clear the screen'), run: () => (lines.value = []) },
  history: { run: () => history.value.forEach((cmd, i) => out(`  ${String(i + 1).padStart(3)}  ${cmd}`)) },
  exit: { help: t('закрыть консоль', 'close the console'), run: () => (terminalOpen.value = false) },
  sudo: {
    run: (args) => {
      const rest = args.join(' ')
      if (/rm\s+-rf/.test(rest))
        return out(t('Отказано. Это продакшен, тут так не принято.', 'Permission denied. This is production, we don\'t do that here.'), 'err')
      if (rest.startsWith('hire')) {
        out(t('[sudo] пароль для guest: ********', '[sudo] password for guest: ********'))
        out(t('Доступ разрешён. Осталось написать в Telegram:', 'Access granted. All that\'s left is to message me on Telegram:'), 'accent')
        out(`  ${contacts.telegram}`, 'out', contacts.telegram)
        return
      }
      out(t('guest не входит в группу sudoers. Попробуйте sudo hire-me.', 'guest is not in the sudoers file. Try sudo hire-me.'), 'err')
    },
  },
  blueprint: { run: () => ui.toggleBlueprint() },
  pet: { help: t('спрятать или позвать кота', 'hide or call the cat'), run: () => ui.togglePet() },
  snow: { run: () => ui.toggleSnow() },
  vim: { run: () => out(t('Не надо. Выйти отсюда проще: exit.', 'Don\'t. It\'s easier to leave here: exit.')) },
  nano: { run: () => commands.vim.run([]) },
  npm: {
    run: ([sub]) => {
      if (sub === 'i' || sub === 'install')
        out('added 1 frontend developer, 0 vulnerabilities')
      else
        out(t('npm: попробуйте npm install', 'npm: try npm install'), 'err')
    },
  },
  git: {
    run: ([sub]) => {
      if (sub !== 'log')
        return out(t('git: доступна только команда log', 'git: only the log command is available'), 'err')
      out(t('a1f3c9e feat(terminal): pro-терминал на dockview', 'a1f3c9e feat(terminal): pro terminal built on dockview'))
      out(t('7b20d4e feat(admin): автообновление таблиц с учётом видимости вкладки', '7b20d4e feat(admin): auto-refresh tables based on tab visibility'))
      out(t('c94e1aa ci: тесты в 3 параллельных шардах', 'c94e1aa ci: tests in 3 parallel shards'))
      out(t('e05b7f2 chore(starter-kit): скиллы для AI-агентов', 'e05b7f2 chore(starter-kit): skills for AI agents'))
      out(t('…ещё около 3 000 коммитов за год', '…and about 3,000 more commits over the year'))
    },
  },
  coffee: {
    run: () => {
      out('   ( (')
      out('    ) )')
      out('  ........')
      out('  |      |]')
      out('  \\      /')
      out(`   \`----'   ${t('Перерыв на кофе засчитан.', 'Coffee break counted.')}`)
    },
  },
}

function execute() {
  const raw = value.value.trim()
  value.value = ''
  historyIndex.value = -1
  out(`${PROMPT} ${raw}`, 'in')
  if (!raw)
    return
  history.value.push(raw)
  const [name, ...args] = raw.split(/\s+/)
  const command = commands[name!.toLowerCase()]
  if (command)
    command.run(args)
  else
    out(`${t('команда не найдена', 'command not found')}: ${name}. ${t('Введите help.', 'Type help.')}`, 'err')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    execute()
  }
  else if (event.key === 'Escape') {
    terminalOpen.value = false
  }
  else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!history.value.length)
      return
    historyIndex.value = historyIndex.value < 0 ? history.value.length - 1 : Math.max(0, historyIndex.value - 1)
    value.value = history.value[historyIndex.value] ?? ''
  }
  else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (historyIndex.value < 0)
      return
    historyIndex.value += 1
    if (historyIndex.value >= history.value.length) {
      historyIndex.value = -1
      value.value = ''
    }
    else {
      value.value = history.value[historyIndex.value] ?? ''
    }
  }
  else if (event.key === 'Tab') {
    event.preventDefault()
    const matches = Object.keys(commands).filter(name => name.startsWith(value.value.trim()))
    if (matches.length === 1)
      value.value = `${matches[0]} `
    else if (matches.length > 1)
      out(matches.join('  '))
  }
  else if (event.key === 'l' && event.ctrlKey) {
    event.preventDefault()
    lines.value = []
  }
}

watch(lines, async () => {
  await nextTick()
  screen.value?.scrollTo({ top: screen.value.scrollHeight })
}, { deep: true })

watch(terminalOpen, async (open) => {
  if (!open)
    return
  if (!lines.value.length)
    greet()
  await nextTick()
  input.value?.focus()
})
</script>

<template>
  <Transition name="terminal">
    <div v-if="terminalOpen" class="overlay" @click.self="terminalOpen = false">
      <div class="terminal mono" role="dialog" :aria-label="t('Консоль', 'Console')" @click="input?.focus()">
        <HomeLetterGlitch />
        <div class="terminal__bar">
          <span>andryushov.sh</span>
          <button type="button" class="terminal__close" :aria-label="t('Закрыть консоль', 'Close the console')" @click.stop="terminalOpen = false">
            esc
          </button>
        </div>
        <div ref="screen" class="terminal__screen">
          <p v-for="(line, i) in lines" :key="i" class="line" :class="`line--${line.kind}`">
            <a v-if="line.href" :href="line.href" target="_blank" rel="noopener">{{ line.text }}</a>
            <template v-else>
              {{ line.text }}
            </template>
          </p>
          <label class="prompt">
            <span class="prompt__label">{{ PROMPT }}</span>
            <input
              ref="input"
              v-model="value"
              class="prompt__input"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              :aria-label="t('Команда', 'Command')"
              @keydown="onKeydown"
            >
          </label>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: var(--h-overlay);
}

.terminal {
  position: relative;
  display: flex;
  flex-direction: column;
  isolation: isolate;
  height: min(460px, 70vh);
  border-bottom: 1px solid var(--h-line-strong);
  background: var(--h-term-bg);
  color: var(--h-term-text);
  font-size: 13px;
  box-shadow: var(--h-shadow);

  &__bar {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    border-bottom: 1px solid var(--h-term-line);
    color: var(--h-term-dim);
    font-size: 12px;
  }

  &__close {
    padding: 2px 6px;
    border: 1px solid var(--h-term-line);
    border-radius: 4px;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;

    &:hover {
      color: var(--h-term-text);
    }
  }

  &__screen {
    position: relative;
    flex-grow: 1;
    padding: 12px 16px 16px;
    overflow-y: auto;
  }
}

.line {
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.6;

  &--in {
    color: var(--h-term-dim);
  }

  &--err {
    color: var(--h-down);
  }

  &--accent {
    color: var(--h-term-accent);
  }

  a {
    color: inherit;
    text-underline-offset: 3px;

    &:hover {
      color: var(--h-term-accent);
    }
  }
}

.prompt {
  display: flex;
  gap: 8px;
  line-height: 1.6;

  &__label {
    flex-shrink: 0;
    color: var(--h-term-accent);
  }

  &__input {
    &:focus-visible {
      outline: none;
    }

    flex-grow: 1;
    min-width: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: inherit;
    caret-color: var(--h-term-accent);
  }
}

.terminal-enter-active,
.terminal-leave-active {
  transition: opacity 0.18s;

  .terminal {
    transition: transform 0.18s ease-out;
  }
}

.terminal-enter-from,
.terminal-leave-to {
  opacity: 0;

  .terminal {
    transform: translateY(-24px);
  }
}

@media (max-width: 600px) {
  .prompt__label {
    display: none;
  }
}
</style>
