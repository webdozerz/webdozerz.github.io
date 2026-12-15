<script lang="ts" setup>
import { DN_ORIG, dnContacts, dnGroups, dnImg, dnMenu, dnPath, dnSearch, dnSection, dnShort, dnTel } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'
import DnIcon from '~/components/redesign/donator/DnIcon.vue'
import DnLogo from '~/components/redesign/donator/DnLogo.vue'

const route = useRoute()
const router = useRouter()
const ui = useDnUi()

useSeoMeta({
  title: 'Донатор — кухни и мебель на заказ в Мытищах | Концепт редизайна',
  description:
    'Концепт редизайна donator.ru: кухни, шкафы-купе и мебель на заказ от производителя в Мытищах. 480 проектов с номерами и параметрами, материалы с образцами, порядок заказа и оплаты.',
  ogTitle: 'Донатор — концепт редизайна',
  ogDescription: 'Выберите форму кухни и фасады — и листайте настоящие проекты «Донатора» с планом сверху и размерами стен. Назовите номер консультанту.',
  ogImage: 'https://andryushov.me/redesign/donator/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Jura:wght@700&display=swap' },
  ],
})

const year = new Date().getFullYear()
const isOn = (to: string) => route.path.replace(/\/$/, '').startsWith(dnPath(to).replace(/\/$/, ''))
const groupOn = (key: string) => {
  if (!route.path.includes('/projects')) return false
  if (route.query.group === key) return true
  const gid = Number(route.params.gid)
  return !!gid && dnGroups.find((g) => g.key === key)?.links.some((l) => l.gid === gid)
}

// Липкая шапка: строка с адресом и телефонами уезжает, строка «знак · меню · поиск · телефон» остаётся
const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => {
  stick.value = strip.value?.offsetHeight ?? 0
}

// Выпадашки групп закрываются после клика, пока курсор не уйдёт
const quiet = ref(false)

// Поиск с подсказками: номер проекта, название, материалы, новости
const q = ref('')
const qInput = ref<HTMLInputElement | null>(null)
const found = computed(() => (q.value.trim().length > 1 ? dnSearch(q.value) : null))
const foundN = computed(() => (found.value ? found.value.projects.length + found.value.mats.length + found.value.news.length : 0))
const openSearch = () => {
  ui.menu.value = false
  ui.search.value = !ui.search.value
  if (ui.search.value) nextTick(() => qInput.value?.focus())
}
const submitSearch = () => {
  const s = q.value.trim()
  if (!s) return
  ui.search.value = false
  router.push({ path: dnPath('/search'), query: { q: s } })
}

// Просмотр фото
const g = ui.gallery
const step = (d: number) => {
  const n = g.value.pics.length
  g.value = { ...g.value, i: (g.value.i + d + n) % n }
}
const closeGallery = () => (g.value = { pics: [], i: 0, cap: '' })

watch(
  () => route.fullPath,
  () => {
    ui.menu.value = false
    ui.search.value = false
    ui.filters.value = false
    quiet.value = true
    if (import.meta.client && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  },
)
watch([ui.menu, ui.filters, () => g.value.pics.length], ([m, f, n]) => {
  if (import.meta.client) document.documentElement.classList.toggle('dn-lock', !!m || !!f || !!n)
})
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    ui.menu.value = false
    ui.search.value = false
    ui.filters.value = false
    closeGallery()
  }
  if (g.value.pics.length && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) step(e.key === 'ArrowRight' ? 1 : -1)
}
onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('dn-lock')
})
</script>

<template>
  <div class="dn" :style="{ '--dn-stick': `${stick}px` }">
    <div class="dn-concept">
      Концепт редизайна. Это не официальный сайт компании, заявки здесь никуда не отправляются.
      <a :href="DN_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="dn-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="dn-strip">
        <div class="dn-wrap dn-strip__in">
          <span class="dn-strip__about">Салон-производство в Мытищах, 300 м от МКАД <i>·</i> {{ dnContacts.hours }}</span>
          <span class="dn-strip__short">Мытищи, 300 м от МКАД · 10–21</span>
          <div class="dn-strip__links">
            <a :href="`mailto:${dnContacts.email}`" class="dn-strip__mail">{{ dnContacts.email }}</a>
            <a :href="dnTel(dnContacts.phones[1])" class="dn-strip__tel2">{{ dnContacts.phones[1] }}</a>
            <a :href="dnTel(dnContacts.phones[0])">{{ dnContacts.phones[0] }}</a>
          </div>
        </div>
      </div>

      <div class="dn-bar">
        <div class="dn-wrap dn-bar__in">
          <button type="button" class="dn-bar__icon dn-bar__burger" aria-label="Меню" @click="ui.menu.value = true"><DnIcon name="menu" /></button>
          <NuxtLink :to="dnPath()" class="dn-logo" aria-label="Донатор — на главную"><DnLogo /></NuxtLink>
          <nav class="dn-nav" aria-label="Разделы сайта">
            <NuxtLink v-for="l in dnMenu" :key="l.to" :to="dnPath(l.to)" :class="{ 'is-on': isOn(l.to) }">{{ l.n }}</NuxtLink>
          </nav>
          <button type="button" class="dn-bar__icon dn-bar__find" :aria-expanded="ui.search.value" aria-label="Поиск" @click="openSearch">
            <DnIcon :name="ui.search.value ? 'close' : 'search'" />
          </button>
          <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--main dn-bar__call" aria-label="Позвонить">
            <DnIcon name="phone" /><span>{{ dnContacts.phones[0] }}</span>
          </a>
        </div>
      </div>

      <div v-if="ui.search.value" class="dn-find">
        <form class="dn-wrap dn-find__in" role="search" @submit.prevent="submitSearch">
          <div class="dn-find__field">
            <DnIcon name="search" />
            <input ref="qInput" v-model="q" type="search" placeholder="Номер проекта, цвет или материал: «245», «венге», «Corian»" aria-label="Поиск по сайту" />
            <button type="submit" class="dn-btn dn-btn--main">Найти</button>
          </div>
          <div v-if="found" class="dn-find__drop">
            <template v-if="foundN">
              <NuxtLink v-for="p in found.projects.slice(0, 5)" :key="p.id" :to="dnPath(`/project/${p.id}`)" class="dn-find__item">
                <img :src="dnImg(p.pics[0])" alt="" width="40" height="50" />
                <span><b>({{ p.num }})</b> {{ dnShort(p.title, 60) }}</span>
                <small>{{ dnSection(p.gid)?.n }}</small>
              </NuxtLink>
              <NuxtLink v-for="m in found.mats.slice(0, 2)" :key="`m${m.gid}`" :to="dnPath(`/materials/${m.gid}`)" class="dn-find__item">
                <img v-if="m.sw[0]" :src="dnImg(m.sw[0].img)" alt="" width="40" height="50" />
                <i v-else />
                <span>{{ m.n }}</span>
                <small>Материалы</small>
              </NuxtLink>
              <button type="submit" class="dn-find__all">Все результаты: {{ foundN }}</button>
            </template>
            <p v-else class="dn-find__none">Ничего не нашлось. Попробуйте номер проекта, «эмаль» или «гардеробная».</p>
          </div>
        </form>
      </div>
    </header>

    <!-- Три группы с главной оригинала: «Кухни / Шкафы-купе / Мебель на заказ» -->
    <div class="dn-band" :class="{ 'is-quiet': quiet }" @mouseleave="quiet = false">
      <div class="dn-wrap dn-band__in">
        <div v-for="gr in dnGroups" :key="gr.key" class="dn-band__item">
          <NuxtLink :to="dnPath(`/projects?group=${gr.key}`)" class="dn-band__link" :class="{ 'is-on': groupOn(gr.key) }">
            <i class="dn-door" :style="{ background: gr.color }" />{{ gr.n }}<DnIcon name="down" class="dn-band__chev" />
          </NuxtLink>
          <div class="dn-band__drop">
            <NuxtLink
              v-for="l in gr.links"
              :key="l.n"
              :to="dnPath(l.door ? `/projects/${l.gid}?door=${l.door}` : `/projects/${l.gid}`)"
            >
              {{ l.n }}<small>{{ dnSection(l.gid)?.count }}</small>
            </NuxtLink>
          </div>
        </div>
        <span class="dn-band__note">Все работы под ключ. Гарантийное обслуживание.</span>
      </div>
    </div>

    <main class="dn-main">
      <NuxtPage />
    </main>

    <footer class="dn-foot">
      <div class="dn-wrap dn-foot__grid">
        <div class="dn-foot__brand">
          <NuxtLink :to="dnPath()" class="dn-logo" aria-label="Донатор — на главную"><DnLogo /></NuxtLink>
          <p>Проектируем, производим, устанавливаем. Все работы под ключ. Гарантийное обслуживание.</p>
          <NuxtLink :to="dnPath('/dilers')" class="dn-foot__invite">Приглашаем к сотрудничеству предпринимателей, архитекторов, дизайнеров, мебельные салоны</NuxtLink>
        </div>
        <nav aria-label="Меню в подвале">
          <h3>Компания</h3>
          <NuxtLink v-for="l in dnMenu" :key="l.to" :to="dnPath(l.to)">{{ l.n }}</NuxtLink>
          <NuxtLink :to="dnPath('/vacancies')">Вакансии</NuxtLink>
          <NuxtLink :to="dnPath('/news')">Новости</NuxtLink>
        </nav>
        <nav aria-label="Проекты в подвале">
          <h3>Проекты</h3>
          <NuxtLink v-for="l in dnGroups[0].links" :key="l.n" :to="dnPath(`/projects/${l.gid}`)">{{ l.n }}</NuxtLink>
          <NuxtLink :to="dnPath('/projects/86')">Шкафы-купе</NuxtLink>
          <NuxtLink :to="dnPath('/projects?group=order')">Мебель на заказ</NuxtLink>
          <NuxtLink :to="dnPath('/projects/search')">Поиск проектов</NuxtLink>
        </nav>
        <div class="dn-foot__contacts">
          <h3>Контакты</h3>
          <a v-for="t in dnContacts.phones" :key="t" :href="dnTel(t)" class="dn-foot__tel">{{ t }}</a>
          <a :href="`mailto:${dnContacts.email}`">{{ dnContacts.email }}</a>
          <span>{{ dnContacts.address }}</span>
          <span>{{ dnContacts.hours }}</span>
        </div>
      </div>
      <div class="dn-wrap dn-foot__low">
        <span>© Компания «Донатор», 1998–{{ year }}</span>
        <NuxtLink :to="dnPath('/map')">Карта сайта</NuxtLink>
        <a href="http://www.kuhni.ru" target="_blank" rel="noopener">Поиск кухни</a>
        <span>Концепт редизайна. Тексты, фотографии проектов и товарный знак принадлежат компании «Донатор».</span>
      </div>
    </footer>

    <!-- M21: нижняя панель на телефоне -->
    <nav class="dn-tabs" aria-label="Быстрые ссылки">
      <NuxtLink :to="dnPath('/projects')" :class="{ 'is-on': isOn('/projects') || isOn('/project/') }"><DnIcon name="grid" />Проекты</NuxtLink>
      <NuxtLink :to="dnPath('/materials')" :class="{ 'is-on': isOn('/materials') }"><DnIcon name="swatch" />Материалы</NuxtLink>
      <NuxtLink :to="dnPath('/cost')" :class="{ 'is-on': isOn('/cost') }"><DnIcon name="coin" />Про цену</NuxtLink>
      <a :href="dnTel(dnContacts.phones[0])"><DnIcon name="phone" />Позвонить</a>
    </nav>

    <!-- Меню на телефоне -->
    <Transition name="dn-fade">
      <div v-if="ui.menu.value" class="dn-drawer" @click.self="ui.menu.value = false">
        <div class="dn-drawer__panel" role="dialog" aria-label="Меню">
          <div class="dn-drawer__top">
            <b>Меню</b>
            <button type="button" class="dn-bar__icon" aria-label="Закрыть" @click="ui.menu.value = false"><DnIcon name="close" /></button>
          </div>
          <nav class="dn-drawer__menu">
            <NuxtLink v-for="l in dnMenu" :key="l.to" :to="dnPath(l.to)">{{ l.n }}</NuxtLink>
            <NuxtLink :to="dnPath('/news')">Новости</NuxtLink>
          </nav>
          <div v-for="gr in dnGroups" :key="gr.key" class="dn-drawer__group">
            <h3><i class="dn-door" :style="{ background: gr.color }" />{{ gr.n }}</h3>
            <nav>
              <NuxtLink v-for="l in gr.links" :key="l.n" :to="dnPath(l.door ? `/projects/${l.gid}?door=${l.door}` : `/projects/${l.gid}`)">
                {{ l.n }}
              </NuxtLink>
            </nav>
          </div>
          <div class="dn-drawer__contacts">
            <a v-for="t in dnContacts.phones" :key="t" :href="dnTel(t)">{{ t }}</a>
            <a :href="`mailto:${dnContacts.email}`">{{ dnContacts.email }}</a>
            <span>{{ dnContacts.hours }}</span>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Просмотр фото (fancybox оригинала) -->
    <div v-if="g.pics.length" class="dn-gal" role="dialog" aria-label="Фото проекта" @click.self="closeGallery">
      <figure class="dn-gal__fig">
        <img :src="dnImg(g.pics[g.i])" :alt="g.cap" />
        <figcaption>
          <span>{{ g.cap }}</span><b>{{ g.i + 1 }} / {{ g.pics.length }}</b>
        </figcaption>
      </figure>
      <button v-if="g.pics.length > 1" type="button" class="dn-gal__arrow is-prev" aria-label="Предыдущее фото" @click="step(-1)"><DnIcon name="left" /></button>
      <button v-if="g.pics.length > 1" type="button" class="dn-gal__arrow is-next" aria-label="Следующее фото" @click="step(1)"><DnIcon name="right" /></button>
      <button type="button" class="dn-gal__x" aria-label="Закрыть" @click="closeGallery"><DnIcon name="close" /></button>
    </div>
  </div>
</template>

<style lang="scss">
.dn {
  --dn-ink: #1d2125;
  --dn-mute: #5e666d;
  --dn-acc: #13775a;
  --dn-acc-d: #0e5f47;
  --dn-pale: #edf2f0;
  --dn-line: #e1e7e5;
  --dn-r: 20px;
  --dn-panel: 32px;
  --dn-s: 12px;
  --dn-bar: 76px;
  min-height: 100vh;
  background: #fff;
  color: var(--dn-ink);
  font-family: 'Inter Tight', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;

  :where(h1, h2, h3) {
    margin: 0;
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: -0.01em;
    color: var(--dn-ink);
  }

  :where(p) {
    margin: 0;
  }

  :where(a) {
    color: inherit;
    text-decoration: none;
  }

  :where(b, strong) {
    font-weight: 600;
  }

  :where(img) {
    display: block;
    max-width: 100%;
    height: auto;
  }

  :where(button) {
    font: inherit;
    color: inherit;
  }

  * {
    box-sizing: border-box;
  }

  ::selection {
    background: #cfe5db;
  }

  scrollbar-color: #c3ccc9 transparent;

  .dn-icon {
    width: 22px;
    height: 22px;
    flex: none;
  }

  .dn-wrap {
    max-width: 1400px;
    margin: 0 auto;
    padding-left: 40px;
    padding-right: 40px;
  }

  .dn-concept {
    padding: 8px 16px;
    background: var(--dn-ink);
    color: #eef1f0;
    font-size: 13px;
    text-align: center;

    a {
      margin-left: 6px;
      color: #fff;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  /* --- кнопки и чипы --- */
  .dn-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 50px;
    padding: 0 26px;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 15px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.2s, color 0.2s, border-color 0.2s;

    &--main {
      background: var(--dn-acc);
      color: #fff;

      &:hover {
        background: var(--dn-acc-d);
      }
    }

    &--line,
    &--line:focus,
    &--line:active {
      background: #fff;
      border: 1px solid var(--dn-line);
      color: var(--dn-ink);
    }

    &--line:hover {
      border-color: var(--dn-ink);
    }

    &--soft {
      background: var(--dn-pale);
      color: var(--dn-ink);

      &:hover {
        background: #e2e9e6;
      }
    }

    &--sm {
      min-height: 40px;
      padding: 0 18px;
      font-size: 14px;
    }
  }

  .dn-chip,
  .dn-chip:focus {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 42px;
    padding: 0 18px;
    border: 1px solid var(--dn-line);
    border-radius: 999px;
    background: #fff;
    color: var(--dn-ink);
    font-size: 15px;
    white-space: nowrap;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, color 0.2s;

    small {
      color: var(--dn-mute);
      font-size: 13px;
    }
  }

  .dn-chip:hover {
    border-color: var(--dn-ink);
  }

  .dn-chip.is-on {
    background: var(--dn-ink);
    border-color: var(--dn-ink);
    color: #fff;

    small {
      color: #c6cecb;
    }
  }

  .dn-chip:disabled {
    opacity: 0.4;
    cursor: default;
    border-color: var(--dn-line);
  }

  .dn-door {
    display: inline-block;
    flex: none;
    width: 10px;
    height: 16px;
    border-radius: 2px;
    box-shadow: inset 0 0 0 1px rgba(29, 33, 37, 0.35);
  }

  /* --- шапка --- */
  .dn-head {
    position: sticky;
    z-index: 40;
    background: #fff;
    border-bottom: 1px solid var(--dn-line);
  }

  .dn-strip {
    border-bottom: 1px solid var(--dn-line);
    font-size: 13px;
    color: var(--dn-mute);

    &__in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      min-height: 40px;
    }

    &__about i {
      margin: 0 6px;
      font-style: normal;
    }

    &__short {
      display: none;
    }

    &__links {
      display: flex;
      gap: 24px;
      white-space: nowrap;

      a:hover {
        color: var(--dn-acc);
      }

      a:last-child {
        color: var(--dn-ink);
        font-weight: 500;
      }
    }
  }

  .dn-bar {
    &__in {
      display: flex;
      align-items: center;
      gap: 28px;
      height: var(--dn-bar);
    }

    &__icon {
      display: grid;
      place-items: center;
      flex: none;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--dn-ink);
      cursor: pointer;

      &:hover {
        background: var(--dn-pale);
      }
    }

    &__burger {
      display: none;
    }

    &__find {
      margin-left: auto;
    }

    &__call {
      min-height: 46px;
      padding: 0 20px;

      .dn-icon {
        width: 18px;
        height: 18px;
      }
    }
  }

  .dn-logo {
    display: block;
    flex: none;

    svg {
      display: block;
      width: 162px;
      height: auto;
    }
  }

  .dn-nav {
    display: flex;
    flex: none;
    gap: 4px;

    a {
      padding: 8px 12px;
      border-radius: 999px;
      font-size: 15px;
      white-space: nowrap;
      transition: background 0.2s;

      &:hover {
        background: var(--dn-pale);
      }

      &.is-on {
        background: var(--dn-pale);
        font-weight: 500;
      }
    }
  }

  .dn-find {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    padding: 20px 0 28px;
    background: #fff;
    border-bottom: 1px solid var(--dn-line);
    box-shadow: 0 22px 54px rgba(29, 33, 37, 0.14);

    &__in {
      position: relative;
    }

    &__field {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 6px 6px 20px;
      border: 1px solid var(--dn-line);
      border-radius: 999px;

      input {
        flex: 1;
        width: 0;
        min-width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        font: inherit;
        font-size: 16px;
      }
    }

    &__drop {
      display: grid;
      gap: 4px;
      margin-top: 12px;
    }

    &__item {
      display: grid;
      grid-template-columns: 40px minmax(0, 1fr) auto;
      align-items: center;
      gap: 14px;
      padding: 8px 12px;
      border-radius: var(--dn-s);

      &:hover {
        background: var(--dn-pale);
      }

      img,
      i {
        width: 40px;
        height: 50px;
        object-fit: cover;
        border-radius: 8px;
        background: var(--dn-pale);
      }

      span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      small {
        color: var(--dn-mute);
        font-size: 13px;
      }
    }

    &__all {
      justify-self: start;
      margin: 8px 12px 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--dn-acc);
      font-weight: 500;
      cursor: pointer;
    }

    &__none {
      padding: 8px 12px;
      color: var(--dn-mute);
    }
  }

  /* --- полоса групп --- */
  .dn-band {
    position: relative;
    z-index: 30;
    border-bottom: 1px solid var(--dn-line);

    &__in {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 56px;
    }

    &__item {
      position: relative;

      &:hover .dn-band__drop,
      &:focus-within .dn-band__drop {
        opacity: 1;
        visibility: visible;
        transform: none;
      }
    }

    &.is-quiet .dn-band__drop {
      opacity: 0 !important;
      visibility: hidden !important;
    }

    &__link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 8px 14px;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 500;
      white-space: nowrap;

      &:hover,
      &.is-on {
        background: var(--dn-pale);
      }
    }

    &__chev {
      width: 16px !important;
      height: 16px !important;
      margin-left: -4px;
      color: var(--dn-mute);
    }

    &__drop {
      position: absolute;
      left: 0;
      top: 100%;
      display: grid;
      min-width: 280px;
      margin-top: 6px;
      padding: 10px;
      border: 1px solid var(--dn-line);
      border-radius: var(--dn-r);
      background: #fff;
      box-shadow: 0 2px 6px rgba(29, 33, 37, 0.08), 0 22px 54px rgba(29, 33, 37, 0.16);
      opacity: 0;
      visibility: hidden;
      transform: translateY(4px);
      transition: opacity 0.15s, transform 0.15s, visibility 0.15s;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        top: -10px;
        height: 10px;
      }

      a {
        display: flex;
        justify-content: space-between;
        gap: 24px;
        padding: 9px 12px;
        border-radius: var(--dn-s);
        font-size: 15px;
        white-space: nowrap;

        &:hover {
          background: var(--dn-pale);
        }

        small {
          color: var(--dn-mute);
          font-size: 13px;
        }
      }
    }

    &__note {
      margin-left: auto;
      font-size: 14px;
      color: var(--dn-mute);
      white-space: nowrap;
    }
  }

  .dn-main {
    min-height: 50vh;
    padding-bottom: 120px;
  }

  /* --- общие блоки страниц --- */
  .dn-sec {
    padding-top: 112px;
  }

  .dn-top {
    padding-top: 32px;
  }

  .dn-h2 {
    font-size: 36px;
  }

  .dn-shead {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 40px;

    p {
      max-width: 36em;
      margin-top: 12px;
      color: var(--dn-mute);
    }
  }

  .dn-more {
    flex: none;
    color: var(--dn-acc);
    font-weight: 500;
    white-space: nowrap;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }

  .dn-crumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 8px;
    margin-bottom: 20px;
    font-size: 14px;
    color: var(--dn-mute);

    a:hover {
      color: var(--dn-acc);
    }

    span::before {
      content: '/';
      margin-right: 8px;
    }
  }

  .dn-title {
    font-size: 48px;
    line-height: 1.08;
    letter-spacing: -0.02em;
  }

  .dn-lead {
    max-width: 40em;
    margin-top: 16px;
    font-size: 18px;
    line-height: 1.55;
    color: var(--dn-mute);
  }

  .dn-panel {
    padding: 56px;
    border-radius: var(--dn-panel);
    background: var(--dn-pale);
  }

  .dn-prose {
    max-width: 46em;

    p + p,
    ul + p,
    p + ul {
      margin-top: 14px;
    }

    p {
      line-height: 1.65;
    }
  }

  ul.dn-list {
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      position: relative;
      padding-left: 22px;
      line-height: 1.5;

      &::before {
        content: '';
        position: absolute;
        left: 2px;
        top: 0.62em;
        width: 8px;
        height: 2px;
        background: var(--dn-acc);
      }
    }
  }

  .dn-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 24px;
  }

  /* K35 */
  .dn-card {
    display: grid;
    grid-template-rows: auto auto auto 1fr;
    align-content: start;
    min-width: 0;

    &__ph {
      position: relative;
      display: block;
      aspect-ratio: 4 / 5;
      border-radius: var(--dn-r);
      overflow: hidden;
      background: var(--dn-pale);

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s;
      }
    }

    &:hover img {
      transform: scale(1.03);
    }

    &__num {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-top: 16px;
      font-size: 18px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;

      small {
        font-size: 13px;
        font-weight: 400;
        color: var(--dn-mute);
      }
    }

    &__t {
      margin-top: 6px;
      min-height: 2.8em;
      font-size: 15px;
      line-height: 1.4;
    }

    &:hover &__t {
      color: var(--dn-acc);
    }

    &__meta {
      margin-top: 8px;
      font-size: 13px;
      color: var(--dn-mute);
    }
  }

  /* план сверху */
  .dn-plan {
    display: block;
    overflow: visible;

    &__run {
      fill: var(--dn-pale);
      stroke: #9db2ab;
    }

    &__wall {
      fill: none;
      stroke: var(--dn-ink);
      stroke-linecap: square;
    }

    &__dim {
      fill: var(--dn-ink);
      font-family: 'Inter Tight', sans-serif;
      font-variant-numeric: tabular-nums;
    }
  }

  /* таблица параметров */
  .dn-params {
    display: grid;
    margin: 0;

    div {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
      gap: 16px;
      padding: 11px 0;
      border-bottom: 1px solid var(--dn-line);
      font-size: 15px;
    }

    dt {
      color: var(--dn-mute);
    }

    dd {
      margin: 0;
    }
  }

  /* зоны выезда и оплата — нужны главной, «С чего начать?» и «Про цену» */
  .dn-zones {
    display: grid;
    gap: 0;

    div {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 24px;
      padding: 16px 0;
      border-bottom: 1px solid var(--dn-line);
    }

    b {
      font-weight: 600;
      white-space: nowrap;
    }
  }

  .dn-pay {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0 16px;

    &__bar {
      grid-column: 1 / -1;
      display: flex;
      gap: 6px;
      margin-bottom: 14px;

      i {
        flex-basis: 0;
        height: 14px;
        border-radius: 999px;
        background: var(--dn-acc);

        &:nth-child(2) {
          background: #5d9f86;
        }

        &:nth-child(3) {
          background: #b7d6c9;
        }
      }
    }

    b {
      display: block;
      font-size: 28px;
      font-weight: 500;
    }

    span {
      display: block;
      margin-top: 4px;
      font-size: 14px;
      color: var(--dn-mute);
    }
  }

  .dn-map {
    position: relative;
    min-height: 360px;
    border-radius: var(--dn-r);
    overflow: hidden;
    background: var(--dn-pale);

    iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }

    &__pin {
      position: absolute;
      left: 16px;
      top: 16px;
      padding: 10px 16px;
      border-radius: 999px;
      background: #fff;
      font-size: 14px;
      font-weight: 500;
    }
  }

  .dn-empty {
    padding: 48px;
    border-radius: var(--dn-panel);
    background: var(--dn-pale);
    text-align: center;
    color: var(--dn-mute);

    .dn-btn {
      margin-top: 20px;
    }
  }

  /* --- подвал --- */
  .dn-foot {
    padding: 72px 0 40px;
    background: var(--dn-pale);
    font-size: 15px;

    &__grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
      gap: 40px;
    }

    &__brand p {
      max-width: 22em;
      margin-top: 20px;
      color: var(--dn-mute);
    }

    &__invite {
      display: block;
      max-width: 24em;
      margin-top: 16px;
      color: var(--dn-acc);

      &:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    h3 {
      margin-bottom: 16px;
      font-size: 15px;
      font-weight: 600;
    }

    nav,
    &__contacts {
      display: grid;
      align-content: start;
      gap: 10px;

      a:hover {
        color: var(--dn-acc);
      }
    }

    &__contacts span {
      color: var(--dn-mute);
    }

    &__tel {
      font-weight: 500;
    }

    &__low {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 28px;
      margin-top: 56px;
      font-size: 13px;

      &::before {
        content: '';
        flex: 0 0 100%;
        height: 1px;
        margin-bottom: 16px;
        background: var(--dn-line);
      }
      color: var(--dn-mute);

      a:hover {
        color: var(--dn-acc);
      }

      span:last-child {
        flex-basis: 100%;
      }
    }
  }

  .dn-tabs {
    display: none;
  }

  /* --- меню на телефоне --- */
  .dn-drawer {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(29, 33, 37, 0.45);

    &__panel {
      width: min(400px, 100%);
      height: 100%;
      overflow-y: auto;
      padding: 16px 24px 40px;
      background: #fff;
    }

    &__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 18px;
    }

    &__menu {
      display: grid;

      a {
        padding: 12px 0;
        border-bottom: 1px solid var(--dn-line);
        font-size: 18px;
      }
    }

    &__group {
      margin-top: 28px;

      h3 {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
        font-size: 16px;
        font-weight: 600;
      }

      nav {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 16px;

        a {
          padding: 4px 0;
          color: var(--dn-mute);
        }
      }
    }

    &__contacts {
      display: grid;
      gap: 8px;
      margin-top: 32px;

      a {
        font-weight: 500;
      }

      span {
        color: var(--dn-mute);
      }
    }
  }

  .dn-fade-enter-active,
  .dn-fade-leave-active {
    transition: opacity 0.2s;
  }

  .dn-fade-enter-from,
  .dn-fade-leave-to {
    opacity: 0;
  }

  /* --- просмотр фото --- */
  .dn-gal {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    padding: 40px 96px;
    background: rgba(17, 20, 23, 0.94);

    &__fig {
      display: grid;
      gap: 14px;
      margin: 0;
      max-height: 100%;

      img {
        max-width: min(1100px, 100%);
        max-height: calc(100vh - 140px);
        width: auto;
        height: auto;
        border-radius: var(--dn-s);
      }

      figcaption {
        display: flex;
        justify-content: space-between;
        gap: 20px;
        color: #e1e7e5;
        font-size: 14px;

        b {
          font-weight: 500;
          white-space: nowrap;
        }
      }
    }

    &__arrow,
    &__x {
      position: absolute;
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      cursor: pointer;

      &:hover {
        background: rgba(255, 255, 255, 0.24);
      }
    }

    &__arrow {
      top: 50%;
      transform: translateY(-50%);

      &.is-prev {
        left: 24px;
      }

      &.is-next {
        right: 24px;
      }
    }

    &__x {
      top: 20px;
      right: 24px;
    }
  }

  /* --- адаптив --- */
  @media (max-width: 1520px) {
    .dn-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @media (max-width: 1400px) {
    .dn-bar__in {
      gap: 20px;
    }

    .dn-nav a {
      padding: 8px 9px;
    }

    .dn-strip__tel2 {
      display: none;
    }
  }

  @media (max-width: 1199px) {
    .dn-bar__call {
      width: 46px;
      padding: 0;

      span {
        display: none;
      }
    }

    .dn-nav {
      gap: 0;

      a {
        padding: 8px 7px;
        font-size: 14px;
      }
    }

    .dn-logo svg {
      width: 140px;
    }

    .dn-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .dn-band__note {
      display: none;
    }

    .dn-foot__grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 989px) {
    .dn-nav {
      display: none;
    }

    .dn-bar__burger {
      display: grid;
      margin-left: -10px;
    }

    .dn-bar__in {
      gap: 12px;
    }

    .dn-strip__mail {
      display: none;
    }

    .dn-title {
      font-size: 40px;
    }
  }

  @media (max-width: 768px) {
    --dn-bar: 64px;
    --dn-panel: 24px;

    .dn-wrap {
      padding-left: 20px;
      padding-right: 20px;
    }

    .dn-strip {
      &__about {
        display: none;
      }

      &__short {
        display: inline;
        white-space: nowrap;
      }

      &__in {
        min-height: 34px;
        gap: 12px;
      }
    }

    .dn-bar__call {
      display: none;
    }

    .dn-logo svg {
      width: 128px;
    }

    .dn-band {
      &__in {
        overflow-x: auto;
        scrollbar-width: none;
        min-height: 52px;
        mask-image: linear-gradient(90deg, #000 88%, transparent);

        &::-webkit-scrollbar {
          display: none;
        }
      }

      &__drop,
      &__chev {
        display: none !important;
      }

      &__link {
        font-size: 14px;
        padding: 7px 12px;
      }
    }

    .dn-sec {
      padding-top: 64px;
    }

    .dn-top {
      padding-top: 20px;
    }

    .dn-h2 {
      font-size: 28px;
    }

    .dn-title {
      font-size: 32px;
    }

    .dn-lead {
      font-size: 16px;
    }

    .dn-shead {
      flex-direction: column;
      align-items: start;
      margin-bottom: 28px;
    }

    .dn-panel {
      padding: 28px 20px;
    }

    .dn-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 32px 14px;
    }

    .dn-card {
      &__num {
        margin-top: 12px;
        font-size: 16px;
      }

      &__t {
        font-size: 14px;
      }
    }

    .dn-main {
      padding-bottom: 80px;
    }

    .dn-foot {
      padding: 48px 0 96px;

      &__grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 32px;
      }
    }

    .dn-pay b {
      font-size: 22px;
    }

    .dn-tabs {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 50;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
      background: #fff;
      border-top: 1px solid var(--dn-line);

      a {
        display: grid;
        justify-items: center;
        gap: 2px;
        padding: 6px 0;
        font-size: 12px;
        color: var(--dn-mute);

        &.is-on {
          color: var(--dn-acc);
        }
      }
    }

    .dn-gal {
      padding: 64px 12px;

      &__arrow {
        top: auto;
        bottom: 16px;
        transform: none;

        &.is-prev {
          left: calc(50% - 64px);
        }

        &.is-next {
          right: calc(50% - 64px);
        }
      }

      &__x {
        top: 10px;
        right: 10px;
      }
    }
  }

  @media (max-width: 375px) {
    .dn-strip__short {
      font-size: 12px;
    }

    .dn-grid {
      gap: 28px 12px;
    }
  }
}

html.dn-lock {
  overflow: hidden;
}
</style>

<style lang="scss">
.dn {
  .dn-ghead {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
    font-size: 22px;
  }

  .dn-tiles {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
  }

  .dn-tile {
    display: grid;
    align-content: start;
    gap: 4px;

    &__ph {
      position: relative;
      display: block;
      aspect-ratio: 4 / 5;
      margin-bottom: 12px;
      border-radius: var(--dn-r);
      overflow: hidden;
      background: var(--dn-pale);

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s;
      }
    }

    &:hover img {
      transform: scale(1.03);
    }

    b {
      font-size: 18px;
      font-weight: 500;
    }

    &:hover b {
      color: var(--dn-acc);
    }

    small {
      font-size: 14px;
      color: var(--dn-mute);
    }

    &--wide .dn-tile__ph {
      aspect-ratio: 16 / 10;
    }
  }

  .dn-groups {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 24px;
    margin-top: 64px;
  }

  .dn-order {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 32px;

    a {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 13px 0;
      border-bottom: 1px solid var(--dn-line);

      &:hover span {
        color: var(--dn-acc);
      }
    }

    small {
      color: var(--dn-mute);
      font-size: 14px;
      font-variant-numeric: tabular-nums;
    }
  }

  .dn-howto {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 72px;

    h3 {
      margin-bottom: 20px;
      font-size: 20px;
    }

    &__side {
      padding-top: 8px;

    }

    &__credit {
      margin: 24px 0 48px;
      color: var(--dn-mute);
    }

    .dn-btn {
      margin-top: 36px;
    }
  }

  ol.dn-steps {
    display: grid;
    gap: 18px;
    margin: 32px 0 0;
    padding: 0;
    list-style: none;
    counter-reset: dnstep;

    li {
      display: grid;
      gap: 2px;
      padding-left: 36px;
      position: relative;
      counter-increment: dnstep;

      &::before {
        content: counter(dnstep);
        position: absolute;
        left: 0;
        top: 0;
        color: var(--dn-acc);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
    }

    b {
      font-weight: 500;
    }

    span {
      color: var(--dn-mute);
      font-size: 15px;
    }
  }

  .dn-price {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 72px;
    align-items: start;

    &__q {
      font-size: 44px;
      line-height: 1.12;
      font-weight: 500;
      letter-spacing: -0.02em;
    }

    &__side p {
      font-size: 17px;
      line-height: 1.6;
      color: var(--dn-mute);
    }

    &__btns {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 28px;
    }
  }

  .dn-newsrow {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .dn-newsitem {
    display: grid;
    align-content: start;
    gap: 10px;
    padding: 32px;
    border-radius: var(--dn-r);
    background: var(--dn-pale);
    transition: background 0.2s;

    &:hover {
      background: #e4ebe8;
    }

    time {
      font-size: 14px;
      color: var(--dn-mute);
    }

    b {
      font-size: 19px;
      font-weight: 500;
      line-height: 1.3;
    }

    span {
      color: var(--dn-mute);
      font-size: 15px;
    }
  }

  .dn-contact {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
    gap: 56px;
    align-items: stretch;

    &__addr {
      margin-top: 20px;
      font-size: 18px;
    }

    &__hours {
      display: grid;
      gap: 4px;
      margin-top: 20px;

      b {
        font-weight: 500;
      }

      span {
        color: var(--dn-mute);
        font-size: 15px;
      }
    }

    &__tels {
      display: grid;
      gap: 6px;
      margin: 24px 0 32px;
      font-size: 20px;
      font-weight: 500;

      a:hover {
        color: var(--dn-acc);
      }
    }
  }

  @media (max-width: 1199px) {
    .dn-tiles {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .dn-howto,
    .dn-price {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
    }

    .dn-newsrow {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }
  }

  @media (max-width: 989px) {
    .dn-groups,
    .dn-contact {
      grid-template-columns: minmax(0, 1fr);
      gap: 48px;
    }
  }

  @media (max-width: 768px) {
    .dn-tiles {
      gap: 24px 14px;
    }

    .dn-tile b {
      font-size: 16px;
    }

    .dn-tile small {
      font-size: 13px;
    }

    .dn-order {
      grid-template-columns: minmax(0, 1fr);
    }

    .dn-price__q {
      font-size: 30px;
    }

    .dn-newsitem {
      padding: 24px;
    }

    .dn-howto .dn-btn,
    .dn-price__btns .dn-btn {
      width: 100%;
    }
  }
}
</style>

<!-- Блоки страниц: нужны нескольким страницам, поэтому здесь, а не в самих страницах -->
<style lang="scss">
.dn {
  .dn-info {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: 72px;
    align-items: start;
    margin-top: 40px;

    &.dn-sec {
      margin-top: 0;
    }

    h2 {
      margin: 36px 0 14px;
      font-size: 22px;
    }

    &__big {
      font-size: 22px;
      line-height: 1.45 !important;
    }

    &__btns {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 36px;
    }

    &__side {
      display: grid;
      align-content: start;
      gap: 0;
      padding: 40px;

      h2 {
        margin: 32px 0 16px;
        font-size: 20px;

        &:first-child {
          margin-top: 0;
        }
      }

      p {
        color: var(--dn-mute);
      }

      .dn-btn {
        justify-self: start;
        margin-top: 20px;
      }

      .dn-pay + .dn-more {
        margin-top: 28px;
      }
    }

    &__note {
      margin-top: 28px;
    }
  }

  .dn-deal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    margin-top: 48px;

    &__card {
      padding: 44px;

      h2 {
        font-size: 24px;
      }

      p {
        margin-top: 16px;
        line-height: 1.6;
      }
    }

    &__reward {
      display: block;
      margin-top: 12px;
      font-size: 40px;
      font-weight: 500;
      color: var(--dn-acc);
    }

    &__note {
      color: var(--dn-mute);
    }

    &__pics {
      display: grid;
      grid-template-columns: 0.7fr 1fr;
      gap: 16px;
      align-items: start;

      button {
        display: grid;
        gap: 10px;
        padding: 0;
        border: 0;
        background: none;
        text-align: left;
        cursor: zoom-in;
      }

      img {
        width: 100%;
        border-radius: var(--dn-s);
      }

      span {
        font-size: 13px;
        color: var(--dn-mute);
      }
    }
  }

  .dn-contact--page {
    margin-top: 40px;
  }

  .dn-qr {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0;
    border: 0;
    background: none;
    text-align: left;
    color: var(--dn-mute);
    font-size: 14px;
    cursor: zoom-in;

    img {
      width: 88px;
      height: 88px;
      image-rendering: pixelated;
    }
  }

  .dn-routes {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin-top: 32px;

    &__item {
      display: grid;
      align-content: start;
      gap: 10px;
      padding: 28px;
      border-radius: var(--dn-r);
      background: var(--dn-pale);

      b {
        font-weight: 500;
        font-size: 18px;
      }

      p {
        color: var(--dn-mute);
        font-size: 15px;
      }

      a {
        color: var(--dn-acc);
        font-size: 15px;
      }
    }
  }

  .dn-facts {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin-top: 40px;

    div {
      display: grid;
      align-content: start;
      gap: 6px;
      padding-top: 20px;
      border-top: 1px solid var(--dn-line);
    }

    b {
      font-size: 40px;
      font-weight: 500;
      color: var(--dn-acc);
    }

    span {
      color: var(--dn-mute);
      font-size: 15px;
    }
  }

  .dn-vac {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;

    &__h {
      margin-bottom: 20px;
      font-size: 24px;
    }

    &__alien {
      margin-top: 24px;
      font-size: 18px;
    }

    &__stage {
      display: grid;
      grid-row: span 7;
      grid-template-rows: subgrid;
      align-content: start;
      gap: 0;
      padding: 36px;
      border-radius: var(--dn-r);
      background: var(--dn-pale);

      h2 {
        font-size: 22px;
      }

      h3 {
        margin: 24px 0 12px;
        font-size: 16px;
        font-weight: 600;
      }

      ul.dn-list {
        gap: 6px;
        font-size: 15px;
      }
    }

    &__pay {
      display: block;
      margin-top: 12px;
      font-size: 20px;
      font-weight: 500;
      color: var(--dn-acc);
    }

    &__note {
      margin-top: 8px;
      font-size: 15px;
      color: var(--dn-mute);
    }

    &__warn {
      margin-top: 32px;
      max-width: 44em;
      color: var(--dn-mute);
    }
  }

  .dn-faq {
    details {
      border-bottom: 1px solid var(--dn-line);

      &[open] summary::after {
        transform: rotate(45deg);
      }
    }

    summary {
      position: relative;
      padding: 16px 40px 16px 0;
      font-weight: 500;
      cursor: pointer;
      list-style: none;

      &::-webkit-details-marker {
        display: none;
      }

      &::after {
        content: '+';
        position: absolute;
        right: 6px;
        top: 12px;
        font-size: 22px;
        font-weight: 400;
        color: var(--dn-acc);
        transition: transform 0.2s;
      }
    }

    details p {
      padding-bottom: 18px;
      color: var(--dn-mute);
    }
  }

  .dn-newsyear {
    display: grid;
    grid-template-columns: 160px minmax(0, 1fr);
    gap: 32px;
    margin-top: 56px;

    h2 {
      font-size: 28px;
      color: var(--dn-mute);
    }
  }

  .dn-newsline {
    display: grid;
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 24px;
    padding: 20px 0;
    border-bottom: 1px solid var(--dn-line);

    time {
      color: var(--dn-mute);
    }

    span {
      display: grid;
      gap: 4px;
    }

    b {
      font-weight: 500;
      font-size: 18px;
    }

    &:hover b {
      color: var(--dn-acc);
    }

    small {
      color: var(--dn-mute);
      font-size: 15px;
    }
  }

  .dn-post {
    max-width: 860px;

    > time {
      display: block;
      margin-bottom: 12px;
      color: var(--dn-mute);
    }

    &__text {
      margin-top: 28px;
    }

    &__pics {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 12px;
      margin-top: 36px;

      button {
        padding: 0;
        border: 0;
        border-radius: var(--dn-s);
        overflow: hidden;
        background: var(--dn-pale);
        cursor: zoom-in;
        aspect-ratio: 4 / 3;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    &__nav {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      margin: 56px 0 24px;

      a {
        display: grid;
        gap: 4px;
        padding: 20px 24px;
        border-radius: var(--dn-r);
        background: var(--dn-pale);

        &:hover {
          color: var(--dn-acc);
        }

        &.is-next {
          grid-column: 2;
          text-align: right;
        }
      }

      small {
        color: var(--dn-mute);
        font-size: 13px;
      }
    }
  }

  .dn-sitemap {
    columns: 3 280px;
    column-gap: 48px;
    margin-top: 40px;

    > div {
      display: grid;
      gap: 6px;
      margin-bottom: 40px;
      break-inside: avoid;
    }

    h2 {
      margin-bottom: 8px;
      font-size: 20px;
    }

    a {
      font-size: 15px;

      &:hover {
        color: var(--dn-acc);
      }

      &.is-kid {
        padding-left: 16px;
        color: var(--dn-mute);
      }

      small {
        color: var(--dn-mute);
      }
    }
  }

  .dn-res {
    &__form {
      max-width: 720px;
      margin-top: 28px;
    }

    &__sum {
      margin-top: 24px;
      color: var(--dn-mute);
    }

    &__block {
      padding-top: 56px;

      h2 {
        margin-bottom: 28px;

        small {
          font-size: 18px;
          color: var(--dn-mute);
        }
      }
    }

    &__list {
      display: grid;
      gap: 4px;
      max-width: 720px;

      a {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 10px 12px;
        border-radius: var(--dn-s);

        &:hover {
          background: var(--dn-pale);
        }
      }

      img {
        width: 48px;
        height: 64px;
        object-fit: cover;
        border-radius: 8px;
      }

      small {
        margin-left: 8px;
        color: var(--dn-mute);
      }
    }
  }

  .dn-404 {
    max-width: 860px;

    > b {
      display: block;
      margin-bottom: 12px;
      font-size: 64px;
      font-weight: 500;
      color: var(--dn-acc);
    }
  }

  @media (max-width: 1199px) {
    .dn-info,
    .dn-deal {
      grid-template-columns: minmax(0, 1fr);
      gap: 40px;
    }

    .dn-routes,
    .dn-facts {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .dn-vac {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 768px) {
    .dn-info {
      margin-top: 28px;

      &__side {
        padding: 28px 20px;
      }

      &__big {
        font-size: 19px;
      }

      &__btns .dn-btn {
        width: 100%;
      }
    }

    .dn-deal {
      margin-top: 32px;

      &__card {
        padding: 28px 20px;
      }

      &__reward {
        font-size: 32px;
      }

      &__pics {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .dn-routes {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }

    .dn-facts b {
      font-size: 32px;
    }

    .dn-vac__stage {
      padding: 28px 20px;
    }

    .dn-newsyear {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      margin-top: 40px;
    }

    .dn-newsline {
      grid-template-columns: minmax(0, 1fr);
      gap: 6px;
    }

    .dn-post__nav {
      grid-template-columns: minmax(0, 1fr);

      a.is-next {
        grid-column: 1;
        text-align: left;
      }
    }
  }
}
</style>
