<script setup lang="ts">
import { cases } from '~/data/cases'
import { casesEn } from '~/data/profile.en'

// Проекты для заказчиков: сайт уже работает у клиента. Свои проекты — ниже, в HomeProjects.
const { en, t } = useLocale()

const works = cases.map(c => ({
  ...c,
  title: en.value ? casesEn[c.slug]?.title ?? c.title : c.title,
  short: en.value ? casesEn[c.slug]?.short ?? c.short : c.short,
  date: en.value ? casesEn[c.slug]?.date ?? c.date : c.date,
}))

// По умолчанию виден новый сайт; «До» показывает прежний на том же месте.
const before = reactive<Record<string, boolean>>({})
</script>

<template>
  <ul class="works">
    <li v-for="w in works" :key="w.slug" class="work">
      <div class="work__media">
        <NuxtLink :to="`/cases/${w.slug}/`" class="work__shot" tabindex="-1" aria-hidden="true">
          <img :src="`/cases/${w.slug}/after-home-d.webp`" alt="" width="1440" height="900" loading="lazy" decoding="async">
          <img
            :src="`/cases/${w.slug}/before-home-d.webp`"
            alt=""
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
            class="work__old"
            :class="{ 'work__old--on': before[w.slug] }"
          >
        </NuxtLink>
        <div class="work__switch" role="group" :aria-label="t(`Вид сайта ${w.site}`, `${w.site} version`)">
          <button type="button" :aria-pressed="!!before[w.slug]" @click="before[w.slug] = true">
            {{ t('До', 'Before') }}
          </button>
          <button type="button" :aria-pressed="!before[w.slug]" @click="before[w.slug] = false">
            {{ t('После', 'After') }}
          </button>
        </div>
      </div>

      <div class="work__body">
        <span class="work__date mono">{{ w.date }}</span>
        <h3 class="work__title">
          {{ w.title }}
        </h3>
        <p class="work__text">
          {{ w.short }}
        </p>
        <div class="work__links">
          <NuxtLink :to="`/cases/${w.slug}/`" class="work__link">
            {{ t('Читать кейс', 'Read the case (in Russian)') }} →
          </NuxtLink>
          <a :href="`https://${w.site}/`" target="_blank" rel="noopener" class="work__link">{{ w.site }} ↗</a>
        </div>
      </div>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.works {
  display: grid;
  gap: 56px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.work {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  align-items: center;
  gap: 32px;

  &__media {
    position: relative;
  }

  &__shot {
    position: relative;
    display: block;
    border: 1px solid var(--h-line);
    border-radius: 14px;
    background: var(--h-raised);
    overflow: hidden;
    transition: border-color 0.2s;

    &:hover {
      border-color: var(--h-line-strong);
    }

    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  &__shot &__old {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.2s ease-out;

    &--on {
      opacity: 1;
    }
  }

  &__switch {
    display: inline-flex;
    margin-top: 12px;
    padding: 3px;
    border: 1px solid var(--h-line);
    border-radius: 9px;
    background: var(--h-surface);

    button {
      height: 30px;
      padding: 0 12px;
      border: 0;
      border-radius: 6px;
      background: none;
      color: var(--h-muted);
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;

      &:hover {
        color: var(--h-text);
      }

      &[aria-pressed='true'] {
        background: var(--h-raised);
        color: var(--h-text);
        box-shadow: 0 1px 0 var(--h-line);
      }
    }
  }

  &__date {
    color: var(--h-muted);
    font-size: 12px;
  }

  &__title {
    margin: 10px 0 0;
    font-size: 22px;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }

  &__text {
    margin: 12px 0 0;
    color: var(--h-text-soft);
    font-size: 15px;
    line-height: 1.55;
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 18px;
    margin-top: 18px;
    font-size: 14px;
  }

  &__link {
    color: var(--h-text);
    text-decoration: underline;
    text-decoration-color: var(--h-line-strong);
    text-underline-offset: 4px;
    transition: text-decoration-color 0.2s, color 0.2s;

    &:hover {
      color: var(--h-accent);
      text-decoration-color: currentColor;
    }
  }
}

@media (max-width: 700px) {
  .works {
    gap: 44px;
  }

  .work {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;

    &__switch button {
      height: 38px;
      padding: 0 16px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .work__shot .work__old {
    transition: none;
  }
}
</style>
