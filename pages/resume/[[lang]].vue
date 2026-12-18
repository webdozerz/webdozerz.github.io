<script setup lang="ts">
import '~/assets/scss/home.scss'
import { contacts, education, jobs, petProjects, profile, siteUrl, skills, stats } from '~/data/profile'
import { educationEn, jobsEn, petProjectsEn, profileEn, skillsEn, statsEn } from '~/data/profile.en'

// Резюме одной страницей: /resume — на русском, /resume/en — на английском.
// Кнопка скачивает PDF своего языка — его собирает `npm run resume:pdf` из этой же страницы.
definePageMeta({ validate: route => !route.params.lang || route.params.lang === 'en' })

const route = useRoute()
const en = route.params.lang === 'en'

const data = en
  ? { profile: profileEn, stats: statsEn, jobs: jobsEn, petProjects: petProjectsEn, skills: skillsEn, education: educationEn }
  : { profile, stats, jobs, petProjects, skills, education }

const t = en
  ? {
      back: '← Website',
      pdf: 'Download PDF',
      pdfHref: '/resume-en.pdf',
      format: 'Work format',
      about: 'About',
      experience: 'Experience',
      pet: 'Pet projects',
      skills: 'Skills',
      education: 'Education',
    }
  : {
      back: '← На сайт',
      pdf: 'Скачать PDF',
      pdfHref: '/resume.pdf',
      format: 'Формат работы',
      about: 'О себе',
      experience: 'Опыт работы',
      pet: 'Пет-проекты',
      skills: 'Навыки',
      education: 'Образование',
    }

const pageUrl = `${siteUrl}${en ? '/resume/en' : '/resume'}`

useHomeHead()
useHead({
  htmlAttrs: { lang: en ? 'en' : 'ru' },
  link: [
    { rel: 'canonical', href: pageUrl },
    { rel: 'alternate', hreflang: 'ru', href: `${siteUrl}/resume` },
    { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/resume/en` },
  ],
})
useSeoMeta(en
  ? {
      title: 'Resume — Ilya Andryushov, Frontend Developer',
      description: 'Resume of Ilya Andryushov: Senior Frontend Developer, Vue 3, Nuxt, TypeScript.',
      ogTitle: 'Resume — Ilya Andryushov',
      ogDescription: 'Senior Frontend Developer: Vue 3, Nuxt, TypeScript.',
      ogLocale: 'en_US',
      ogUrl: pageUrl,
    }
  : {
      title: 'Резюме — Илья Андрюшов, Frontend-разработчик',
      description: 'Резюме Ильи Андрюшова: Frontend-разработчик (Senior), Vue 3, Nuxt, TypeScript.',
      ogTitle: 'Резюме — Илья Андрюшов',
      ogDescription: 'Frontend-разработчик (Senior): Vue 3, Nuxt, TypeScript.',
      ogUrl: pageUrl,
    })

const ui = useHomeUi()
onMounted(() => ui.syncTheme())

const site = siteUrl.replace('https://', '')

// «**82%** коммитов» → части текста, где показатели помечены для жирного начертания.
function emphasize(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(part => part.startsWith('**')
    ? { text: part.slice(2, -2), strong: true }
    : { text: part, strong: false })
}
</script>

<template>
  <div class="home resume-page">
    <div class="resume-page__bar">
      <NuxtLink :to="en ? '/en' : '/'" class="resume-page__back">
        {{ t.back }}
      </NuxtLink>
      <div class="resume-page__actions">
        <nav class="resume-page__lang mono" aria-label="Language">
          <NuxtLink to="/resume" :aria-current="en ? undefined : 'page'" :class="{ 'is-active': !en }" hreflang="ru" lang="ru">RU</NuxtLink>
          <NuxtLink to="/resume/en" :aria-current="en ? 'page' : undefined" :class="{ 'is-active': en }" hreflang="en" lang="en">EN</NuxtLink>
        </nav>
        <a :href="t.pdfHref" :download="en ? 'Andryushov-Ilya-Frontend-EN.pdf' : 'Andryushov-Ilya-Frontend.pdf'" class="h-btn h-btn--primary resume-page__print">
          {{ t.pdf }}
        </a>
      </div>
    </div>

    <article class="resume">
      <header class="resume__head">
        <img src="/photo-320.jpg" :alt="`${data.profile.firstName} ${data.profile.lastName}`" class="resume__photo" width="320" height="320">
        <div class="resume__intro">
        <h1 class="resume__name">
          {{ data.profile.firstName }} {{ data.profile.lastName }}
        </h1>
        <p class="resume__role">
          <b>{{ data.profile.grade }} {{ data.profile.role }}</b> · {{ data.profile.stackLine }} · {{ data.profile.city }}
        </p>
        <p class="resume__format">
          {{ t.format }}: {{ data.profile.workFormat }}
        </p>
        <ul class="resume__contacts mono">
          <li><a :href="`mailto:${contacts.email}`">{{ contacts.email }}</a></li>
          <li><a :href="contacts.telegram">t.me/{{ contacts.telegramHandle.slice(1) }}</a></li>
          <li><a :href="contacts.github">github.com/webdozerz</a></li>
          <li><a :href="siteUrl">{{ site }}</a></li>
        </ul>
        </div>
      </header>

      <dl class="resume__stats">
        <div v-for="item in data.stats" :key="item.label" class="resume__stat">
          <dt>{{ item.value }}</dt>
          <dd>{{ item.label }}</dd>
        </div>
      </dl>

      <section class="resume__section">
        <h2 class="resume__h2 mono">
          {{ t.about }}
        </h2>
        <p class="resume__text">
          {{ data.profile.leadIntro }} {{ data.profile.lead }} {{ data.profile.about }}
        </p>
      </section>

      <section class="resume__section">
        <h2 class="resume__h2 mono">
          {{ t.experience }}
        </h2>
        <div v-for="job in data.jobs" :key="job.company" class="resume__job">
          <div class="resume__row">
            <h3 class="resume__h3">
              {{ job.company }} — {{ job.role }}
            </h3>
            <span class="resume__period mono">{{ job.period }} · {{ job.place }}</span>
          </div>
          <p v-if="job.summary" class="resume__summary">
            {{ job.summary }}
          </p>

          <ul v-if="job.highlights || job.points" class="resume__list">
            <li v-for="item in job.highlights ?? job.points" :key="item">
              <template v-for="(part, pi) in emphasize(item)" :key="pi">
                <b v-if="part.strong">{{ part.text }}</b>
                <template v-else>
                  {{ part.text }}
                </template>
              </template>
            </li>
          </ul>

          <div v-for="project in job.projects" :key="project.title" class="resume__project">
            <div class="resume__row">
              <h4 class="resume__h4">
                {{ project.title }}
              </h4>
              <span class="resume__period mono">{{ project.period }}</span>
            </div>
            <p class="resume__stack mono">
              {{ project.stack.join(' · ') }}
            </p>
            <!-- Короткие пункты с показателями; цифры выделены жирным. -->
            <ul v-if="project.highlights" class="resume__list">
              <li v-for="item in project.highlights" :key="item">
                <template v-for="(part, pi) in emphasize(item)" :key="pi">
                  <b v-if="part.strong">{{ part.text }}</b>
                  <template v-else>
                    {{ part.text }}
                  </template>
                </template>
              </li>
            </ul>
            <ul v-else class="resume__list">
              <li v-for="point in project.points" :key="point">
                {{ point }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="resume__section">
        <h2 class="resume__h2 mono">
          {{ t.pet }}
        </h2>
        <ul class="resume__list">
          <li v-for="project in data.petProjects" :key="project.title">
            <strong>{{ project.title }}</strong> ({{ project.kind }}) — {{ project.description }}
          </li>
        </ul>
      </section>

      <section class="resume__section">
        <h2 class="resume__h2 mono">
          {{ t.skills }}
        </h2>
        <dl class="resume__skills">
          <div v-for="row in data.skills" :key="row.area" class="resume__skill">
            <dt>{{ row.area }}</dt>
            <dd>{{ row.items }}</dd>
          </div>
        </dl>
      </section>

      <section class="resume__section">
        <h2 class="resume__h2 mono">
          {{ t.education }}
        </h2>
        <p class="resume__text">
          {{ data.education.place }}, {{ data.education.degree }}, {{ data.education.period }}
        </p>
      </section>
    </article>
  </div>
</template>

<style lang="scss" scoped>
.resume-page {
  min-height: 100vh;
  padding: 0 24px 80px;

  &__bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 860px;
    margin: 0 auto;
    padding: 24px 0;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__lang {
    display: flex;
    padding: 3px;
    border: 1px solid var(--h-line);
    border-radius: 8px;
    font-size: 12px;

    a {
      padding: 5px 10px;
      border-radius: 5px;
      color: var(--h-muted);
      text-decoration: none;
      transition: color 0.2s, background-color 0.2s;

      &:hover {
        color: var(--h-text);
      }

      &.is-active {
        background: var(--h-line);
        color: var(--h-text);
      }
    }
  }

  &__back {
    color: var(--h-muted);
    font-size: 14px;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: var(--h-text);
    }
  }
}

.resume {
  max-width: 860px;
  margin: 0 auto;
  padding: 40px 44px 48px;
  border: 1px solid var(--h-line);
  border-radius: 14px;
  background: var(--h-raised);

  &__head {
    display: flex;
    align-items: center;
    gap: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--h-line);
  }

  &__photo {
    flex-shrink: 0;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    object-fit: cover;
  }

  &__intro {
    min-width: 0;
  }

  &__name {
    margin: 0;
    font-size: clamp(32px, 5vw, 44px);
    font-weight: 600;
    letter-spacing: -0.03em;
  }

  &__role {
    margin: 8px 0 0;
    color: var(--h-text-soft);
    font-size: 16px;

    b {
      color: var(--h-text);
      font-weight: 600;
    }
  }

  &__format {
    margin: 6px 0 0;
    color: var(--h-muted);
    font-size: 14px;
  }

  &__contacts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 18px;
    margin: 14px 0 0;
    padding: 0;
    list-style: none;
    font-size: 13px;

    a {
      color: var(--h-muted);
      text-decoration: none;

      &:hover {
        color: var(--h-accent);
      }
    }
  }

  &__section {
    margin-top: 28px;
  }

  &__h2 {
    margin: 0 0 12px;
    color: var(--h-accent);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  &__text {
    margin: 0;
    color: var(--h-text-soft);
    font-size: 15px;
    line-height: 1.6;
  }

  &__job + &__job {
    margin-top: 22px;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 16px;
  }

  &__h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
  }

  &__h4 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }

  &__period {
    flex-shrink: 0;
    color: var(--h-faint);
    font-size: 12px;
  }

  &__summary {
    margin: 4px 0 0;
    color: var(--h-muted);
    font-size: 14px;
  }

  &__project {
    margin-top: 14px;
    break-inside: avoid;
  }

  &__stack {
    margin: 4px 0 0;
    color: var(--h-faint);
    font-size: 11.5px;
  }

  &__list {
    margin: 8px 0 0;
    padding-left: 18px;
    list-style: disc;

    li::marker {
      color: var(--h-faint);
    }

    color: var(--h-text-soft);
    font-size: 14px;
    line-height: 1.55;

    li + li {
      margin-top: 3px;
    }

    strong,
    b {
      color: var(--h-text);
      font-weight: 600;
    }
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 0;
    padding: 16px 0;
    border-bottom: 1px solid var(--h-line);
  }

  &__stat {
    padding-right: 12px;

    & + & {
      padding-left: 14px;
      border-left: 1px solid var(--h-line);
    }

    dt {
      font-size: 22px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }

    dd {
      margin: 2px 0 0;
      color: var(--h-muted);
      font-size: 12.5px;
      line-height: 1.35;
    }
  }

  &__skills {
    margin: 0;
  }

  &__skill {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 16px;
    padding: 6px 0;
    font-size: 14px;

    dt {
      color: var(--h-muted);
    }

    dd {
      margin: 0;
      color: var(--h-text-soft);
    }
  }
}

@media (max-width: 600px) {
  .resume-page {
    padding: 0 16px 48px;
  }

  .resume {
    padding: 28px 20px 32px;
    border-radius: 10px;

    &__head {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
    }

    &__row {
      flex-direction: column;
      gap: 2px;
    }

    &__skill {
      grid-template-columns: 1fr;
      gap: 2px;
    }

    &__stats {
      grid-template-columns: 1fr 1fr;
      gap: 12px 0;
    }

    &__stat:nth-child(3) {
      padding-left: 0;
      border-left: 0;
    }
  }
}

// Печать в PDF: светлые цвета, без рамок и кнопок, формат A4.
@media print {
  @page {
    size: A4;
    margin: 12mm 13mm 13mm;
  }

  :global(html.home-root),
  :global(body.home-page) {
    background: #fff !important;
  }

  .resume-page {
    --h-text: #111317;
    --h-text-soft: #2d323a;
    --h-muted: #5b616c;
    --h-faint: #7a808a;
    --h-accent: #2f4fe0;
    --h-line: #dfe2e7;

    min-height: 0;
    padding: 0;
    color: var(--h-text);

    &__bar {
      display: none;
    }
  }

  .resume {
    max-width: none;
    padding: 0;
    border: 0;
    background: none;

    &__head {
      gap: 18px;
      padding-bottom: 14px;
    }

    &__photo {
      width: 76px;
      height: 76px;
    }

    &__name {
      font-size: 28px;
    }

    &__role {
      margin-top: 4px;
      font-size: 13.5px;
    }

    &__format {
      margin-top: 3px;
      font-size: 11.5px;
    }

    &__contacts {
      margin-top: 8px;
      font-size: 11px;
    }

    &__section {
      margin-top: 12px;
    }

    &__h2 {
      margin-bottom: 8px;
      font-size: 10.5px;
      break-after: avoid;
    }

    // Заголовки должностей и проектов не отрываются от своих пунктов.
    &__row,
    &__h3 {
      break-after: avoid;
    }

    &__text {
      font-size: 12px;
      line-height: 1.45;
    }

    &__job + &__job {
      margin-top: 10px;
    }

    &__h3 {
      font-size: 14.5px;
    }

    &__h4 {
      font-size: 13px;
    }

    &__period {
      font-size: 10.5px;
    }

    // Кейс проекта целиком на одной странице.
    &__project {
      margin-top: 10px;
      break-inside: avoid;
    }

    &__row,
    &__stack {
      break-after: avoid;
    }

    &__stack {
      font-size: 10px;
    }

    &__list {
      margin-top: 4px;
      font-size: 11.5px;
      line-height: 1.4;

      li + li {
        margin-top: 2px;
      }
    }

    &__skill {
      grid-template-columns: 140px minmax(0, 1fr);
      padding: 1px 0;
      font-size: 11px;
    }

    &__stats {
      padding: 10px 0;
    }

    &__stat {
      dt {
        font-size: 17px;
      }

      dd {
        font-size: 10px;
      }
    }
  }
}
</style>
