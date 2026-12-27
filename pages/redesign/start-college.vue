<script lang="ts" setup>
import { STC_ORIG, stcContacts, stcPath, stcStudentLinks, stcSveden, stcTel } from '~/utils/startCollege'
import { useStcUi, useStcView } from '~/composables/useStartCollege'
import ScIcon from '~/components/redesign/start-college/ScIcon.vue'
import ScForm from '~/components/redesign/start-college/ScForm.vue'

const route = useRoute()
const ui = useStcUi()
const view = useStcView()

useSeoMeta({
  title: 'СтАрт-Колледж — Колледж Социальных Технологий в Томске | Концепт редизайна',
  description: 'Концепт редизайна start-college.ru: ИЗО и черчение, реклама, программирование после 9 и 11 класса. Сроки, стоимость и места видны сразу.',
  ogTitle: 'СтАрт-Колледж — концепт редизайна',
  ogDescription: 'Выберите класс, специальность и форму обучения: циферблат покажет, когда будет диплом и сколько стоит год.',
  ogImage: 'https://andryushov.me/redesign/start-college/og.jpg',
  ogType: 'website',
  robots: 'noindex, nofollow',
})
useHead({
  htmlAttrs: { lang: 'ru' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=TikTok+Sans:wght@400;500;600&display=swap' },
  ],
})

const year = new Date().getFullYear()
const menu = [
  { n: 'Специальности', to: '/specialnosty' },
  {
    n: 'Абитуриенту',
    to: '/abitur',
    sub: [
      { n: 'Приемная комиссия', to: '/abitur#komissiya' },
      { n: 'Документы', to: '/abitur#zayavlenie' },
      { n: 'Контрольные цифры приема', to: '/abitur#mesta' },
      { n: 'Вступительные испытания', to: '/abitur#ispytaniya' },
      { n: 'Стоимость', to: '/abitur#stoimost' },
      { n: 'Общежитие', to: '/abitur#obshchezhitie' },
      { n: 'Приказы о зачислении', to: '/abitur#prikazy' },
    ],
  },
  {
    n: 'Студенту',
    to: '/student',
    sub: [
      { n: 'Личный кабинет', href: stcStudentLinks[0].url },
      { n: 'Электронная библиотека', href: stcStudentLinks[1].url },
      { n: 'Расписание', to: '/student#raspisanie' },
      { n: 'Электронный журнал', to: '/student#jurnal' },
    ],
  },
  { n: 'Курсы', to: '/kursy' },
  { n: 'Контакты', to: '/kontakty' },
]
const isOn = (to: string) => route.path.startsWith(stcPath(to))

const strip = ref<HTMLElement | null>(null)
const stick = ref(0)
const measure = () => (stick.value = strip.value?.offsetHeight ?? 0)
const quiet = ref(false)

const schemes = [
  { id: 'std', n: 'Обычные' },
  { id: 'bw', n: 'Чёрным по белому' },
  { id: 'wb', n: 'Белым по чёрному' },
  { id: 'blue', n: 'Синим по голубому' },
]
const sizes = ['Обычный', 'Крупный', 'Очень крупный']
const resetView = () => (view.value = { size: 0, scheme: 'std', img: true })

const closeAll = () => {
  ui.menu.value = false
  ui.call.value = false
}
watch(
  () => route.fullPath,
  () => {
    closeAll()
    ui.eye.value = false
    quiet.value = true
    if (import.meta.client && document.activeElement instanceof HTMLElement) document.activeElement.blur()
  },
)
watch([ui.menu, ui.call], ([m, c]) => {
  if (import.meta.client) document.documentElement.classList.toggle('stc-lock', m || c)
  if (c) nextTick(() => document.querySelector<HTMLInputElement>('.stc-modal input')?.focus())
})
watch(view, (v) => {
  try {
    localStorage.setItem('stc-view', JSON.stringify(v))
  } catch {}
}, { deep: true })
const onKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  closeAll()
  ui.eye.value = false
}
onMounted(() => {
  document.documentElement.classList.add('stc-html')
  measure()
  window.addEventListener('resize', measure)
  window.addEventListener('keydown', onKey)
  try {
    const s = JSON.parse(localStorage.getItem('stc-view') || 'null')
    if (s) view.value = s
  } catch {}
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure)
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('stc-lock', 'stc-html')
})
</script>

<template>
  <div class="stc" :class="[`is-${view.scheme}`, `is-size${view.size}`, { 'is-noimg': !view.img }]">
    <div class="stc-concept">
      Концепт редизайна. Это не официальный сайт колледжа, заявки здесь никуда не отправляются.
      <a :href="STC_ORIG" target="_blank" rel="noopener">Оригинал</a>
    </div>

    <header class="stc-head" :style="{ top: `-${stick}px` }">
      <div ref="strip" class="stc-strip">
        <div class="stc-wrap stc-strip__in">
          <NuxtLink :to="stcPath('/sveden')">Сведения об образовательной организации</NuxtLink>
          <div class="stc-strip__side">
            <button type="button" :aria-expanded="ui.eye.value" @click="ui.eye.value = !ui.eye.value"><ScIcon name="eye" /><span>Версия для слабовидящих</span></button>
            <button type="button" class="stc-strip__call" @click="ui.call.value = true">Перезвоните мне</button>
            <a :href="stcTel(stcContacts.phone)" class="stc-strip__tel">{{ stcContacts.phone }}</a>
          </div>
        </div>
      </div>

      <div class="stc-bar">
        <div class="stc-wrap stc-header__row">
          <NuxtLink :to="stcPath()" class="stc-logo" aria-label="СтАрт-Колледж, на главную">
            <img :src="stcImg('logo.png')" alt="" width="60" height="60" />
            <span>Колледж Социальных Технологий</span>
          </NuxtLink>
          <nav class="stc-nav" :class="{ 'is-quiet': quiet }" aria-label="Разделы сайта" @mouseleave="quiet = false">
            <div v-for="m in menu" :key="m.n" class="stc-nav__item">
              <NuxtLink :to="stcPath(m.to)" :class="{ 'is-on': isOn(m.to) }">{{ m.n }}</NuxtLink>
              <div v-if="m.sub" class="stc-nav__drop">
                <template v-for="s in m.sub" :key="s.n">
                  <a v-if="'href' in s" :href="s.href" target="_blank" rel="noopener">{{ s.n }}</a>
                  <NuxtLink v-else :to="stcPath(s.to)">{{ s.n }}</NuxtLink>
                </template>
              </div>
            </div>
          </nav>
          <a :href="stcStudentLinks[0].url" target="_blank" rel="noopener" class="stc-btn stc-btn--line stc-bar__in">Вход</a>
          <NuxtLink :to="stcPath('/abitur')" class="stc-btn stc-btn--main stc-bar__go">Поступить</NuxtLink>
          <button type="button" class="stc-round stc-bar__burger" aria-label="Меню" @click="ui.menu.value = true"><ScIcon name="menu" /></button>
        </div>
      </div>
    </header>

    <section v-if="ui.eye.value" class="stc-eye" aria-label="Настройки версии для слабовидящих">
      <div class="stc-wrap stc-eye__in">
        <div>
          <b>Размер</b>
          <button v-for="(s, i) in sizes" :key="s" type="button" :aria-pressed="view.size === i" @click="view.size = i">{{ s }}</button>
        </div>
        <div>
          <b>Цвета</b>
          <button v-for="s in schemes" :key="s.id" type="button" :aria-pressed="view.scheme === s.id" @click="view.scheme = s.id">{{ s.n }}</button>
        </div>
        <div>
          <b>Изображения</b>
          <button type="button" :aria-pressed="view.img" @click="view.img = true">Показывать</button>
          <button type="button" :aria-pressed="!view.img" @click="view.img = false">Скрыть</button>
        </div>
        <div>
          <button type="button" @click="resetView">Вернуть обычную версию</button>
          <button type="button" @click="ui.eye.value = false">Закрыть настройки</button>
        </div>
      </div>
    </section>

    <main class="stc-main">
      <NuxtPage />
    </main>

    <footer class="stc-foot">
      <div class="stc-wrap stc-foot__grid">
        <div class="stc-foot__brand">
          <img :src="stcImg('logo.png')" alt="СтАрт-Колледж" width="112" height="112" />
          <p>Широкий выбор программ и курсов, разработанных практиками и экспертами.</p>
        </div>
        <nav aria-label="Карта сайта">
          <h2>Карта сайта</h2>
          <NuxtLink v-for="m in menu" :key="m.n" :to="stcPath(m.to)">{{ m.n }}</NuxtLink>
          <NuxtLink :to="stcPath('/sveden')">Сведения об образовательной организации</NuxtLink>
          <NuxtLink :to="stcPath('/sveden/standarty')">Образовательные стандарты</NuxtLink>
        </nav>
        <div class="stc-foot__contacts">
          <h2>Наши контакты</h2>
          <a :href="stcTel(stcContacts.phone)" class="stc-foot__tel">{{ stcContacts.phone }}</a>
          <a :href="`mailto:${stcContacts.email}`">{{ stcContacts.email }}</a>
          <span>Приемная комиссия: {{ stcContacts.priemAddress }}</span>
          <span>{{ stcContacts.priemHours }}</span>
          <div class="stc-foot__soc">
            <a :href="stcContacts.vk" target="_blank" rel="noopener">ВКонтакте</a>
            <a :href="stcContacts.tg" target="_blank" rel="noopener">Telegram</a>
          </div>
        </div>
      </div>
      <div class="stc-wrap stc-foot__low">
        <p>
          <a :href="stcContacts.licenseUrl" target="_blank" rel="noopener">Лицензия на образовательную деятельность {{ stcContacts.license }}</a>, выдана Департаментом образования Томской области.
        </p>
        <p>
          © {{ year }} АНО СПО «СтАрт-Колледж».
          <a :href="`${STC_ORIG}politica`" target="_blank" rel="noopener">Политика конфиденциальности</a>
          <a :href="`${STC_ORIG}soglasya-obrabotka-dannyi`" target="_blank" rel="noopener">Согласие на обработку данных</a>
        </p>
        <p>Концепт редизайна. Тексты, фотографии и товарный знак принадлежат колледжу.</p>
      </div>
    </footer>

    <nav class="stc-tabs" aria-label="Быстрые ссылки">
      <NuxtLink :to="stcPath('/specialnosty')" :class="{ 'is-on': isOn('/specialnosty') }"><ScIcon name="cap" />Специальности</NuxtLink>
      <NuxtLink :to="stcPath('/abitur')" :class="{ 'is-on': isOn('/abitur') }"><ScIcon name="form" />Поступить</NuxtLink>
      <NuxtLink :to="stcPath('/student')" :class="{ 'is-on': isOn('/student') }"><ScIcon name="book" />Студенту</NuxtLink>
      <button type="button" @click="ui.call.value = true"><ScIcon name="phone" />Звонок</button>
    </nav>

    <div v-if="ui.menu.value" class="stc-drawer" role="dialog" aria-modal="true" aria-label="Меню">
      <div class="stc-drawer__top">
        <img :src="stcImg('logo.png')" alt="СтАрт-Колледж" width="52" height="52" />
        <button type="button" class="stc-round" aria-label="Закрыть меню" @click="ui.menu.value = false"><ScIcon name="close" /></button>
      </div>
      <nav>
        <template v-for="m in menu" :key="m.n">
          <details v-if="m.sub">
            <summary>{{ m.n }}<ScIcon name="down" /></summary>
            <NuxtLink :to="stcPath(m.to)" @click="ui.menu.value = false">Весь раздел</NuxtLink>
            <template v-for="s in m.sub" :key="s.n">
              <a v-if="'href' in s" :href="s.href" target="_blank" rel="noopener">{{ s.n }}</a>
              <NuxtLink v-else :to="stcPath(s.to)" @click="ui.menu.value = false">{{ s.n }}</NuxtLink>
            </template>
          </details>
          <NuxtLink v-else :to="stcPath(m.to)" class="stc-drawer__link" @click="ui.menu.value = false">{{ m.n }}</NuxtLink>
        </template>
        <details>
          <summary>Сведения об образовательной организации<ScIcon name="down" /></summary>
          <NuxtLink v-for="s in stcSveden" :key="s.id" :to="stcPath(`/sveden/${s.id}`)" @click="ui.menu.value = false">{{ s.n }}</NuxtLink>
        </details>
      </nav>
      <a :href="stcStudentLinks[0].url" target="_blank" rel="noopener" class="stc-btn stc-btn--line">Вход для студентов</a>
      <a :href="stcTel(stcContacts.phone)" class="stc-drawer__tel">{{ stcContacts.phone }}</a>
      <a :href="`mailto:${stcContacts.email}`">{{ stcContacts.email }}</a>
    </div>

    <div v-if="ui.call.value" class="stc-modal" @click.self="ui.call.value = false">
      <div class="stc-modal__box" role="dialog" aria-modal="true" aria-labelledby="stc-call-h">
        <button type="button" class="stc-round stc-modal__x" aria-label="Закрыть" @click="ui.call.value = false"><ScIcon name="close" /></button>
        <h2 id="stc-call-h" class="stc-h3">Остались вопросы?</h2>
        <p>Оставляйте свой телефон, мы вам перезвоним. Или позвоните сами: <a :href="stcTel(stcContacts.phone)">{{ stcContacts.phone }}</a></p>
        <ScForm />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.stc-html {
  scroll-padding-top: 110px;
}

.stc-lock {
  overflow: hidden;
}

.stc {
  --stc-bg: #fff;
  --stc-ink: #17192a;
  --stc-mute: #5b6072;
  --stc-acc: #2f3bd6;
  --stc-acc-d: #232da8;
  --stc-on: #fff;
  --stc-pale: #f1f3fa;
  --stc-line: #e0e4ef;
  --stc-panel: 32px;
  --stc-r: 20px;
  --stc-gap: 120px;
  min-height: 100vh;
  background: var(--stc-bg);
  color: var(--stc-ink);
  font-family: 'TikTok Sans', system-ui, sans-serif;
  font-size: 17px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;

  &.is-bw {
    --stc-ink: #000;
    --stc-mute: #000;
    --stc-acc: #000;
    --stc-acc-d: #333;
    --stc-pale: #fff;
    --stc-line: #000;
  }

  &.is-wb {
    --stc-bg: #000;
    --stc-ink: #fff;
    --stc-mute: #fff;
    --stc-acc: #fff;
    --stc-acc-d: #ddd;
    --stc-on: #000;
    --stc-pale: #000;
    --stc-line: #fff;
  }

  &.is-blue {
    --stc-bg: #9dd1ff;
    --stc-ink: #06315c;
    --stc-mute: #06315c;
    --stc-acc: #06315c;
    --stc-acc-d: #04223f;
    --stc-pale: #9dd1ff;
    --stc-line: #06315c;
  }

  &.is-size1 .stc-main {
    zoom: 1.18;
  }

  &.is-size2 .stc-main {
    zoom: 1.4;
  }

  &:is(.is-bw, .is-wb, .is-blue) :is(img, .stc-mark, .stc-dial svg) {
    filter: grayscale(1);
  }

  &:is(.is-bw, .is-wb, .is-blue) :is(.stc-panel, .stc-card, .stc-seg) {
    box-shadow: inset 0 0 0 1px var(--stc-line);
  }

  &.is-noimg .stc-main img {
    visibility: hidden;
  }

  :where(h1, h2, h3) {
    margin: 0;
    font-weight: 500;
    line-height: 1.12;
    letter-spacing: -0.015em;
    text-wrap: balance;
  }

  :where(p, dl, dd, ul, ol) {
    margin: 0;
  }

  :where(ul, ol) {
    padding: 0;
    list-style: none;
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

  :where(button, input) {
    font: inherit;
    color: inherit;
  }

  *,
  ::before,
  ::after {
    box-sizing: border-box;
  }

  :focus-visible {
    outline: 2px solid var(--stc-acc);
    outline-offset: 3px;
  }

  ::selection {
    background: #d5d9fb;
  }

  .stc-icon {
    flex: none;
    width: 22px;
    height: 22px;
  }

  .stc-wrap {
    max-width: 1400px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 40px;
    padding-right: 40px;
  }

  .stc-h1 {
    font-size: clamp(34px, 4.4vw, 64px);
    line-height: 1.04;
    letter-spacing: -0.03em;
  }

  .stc-h2 {
    font-size: clamp(28px, 3.2vw, 44px);
    letter-spacing: -0.025em;
  }

  .stc-h3 {
    font-size: clamp(21px, 1.9vw, 26px);
  }

  .stc-lead {
    max-width: 640px;
    font-size: clamp(17px, 1.4vw, 20px);
    line-height: 1.45;
    color: var(--stc-mute);
  }

  .stc-text {
    max-width: 720px;

    p + p {
      margin-top: 14px;
    }
  }

  .stc-sec {
    margin-top: var(--stc-gap);
  }

  .stc-sechead {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 16px 32px;
    margin-bottom: 40px;
  }

  .stc-page {
    padding-top: 56px;
  }

  .stc-link {
    color: var(--stc-acc);
    font-weight: 500;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 5px;

    &:hover {
      color: var(--stc-acc-d);
    }
  }

  .stc-concept {
    padding: 8px 16px;
    background: #17192a;
    color: #eceef6;
    font-size: 13px;
    text-align: center;

    a {
      margin-left: 6px;
      color: #fff;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  .stc-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 52px;
    padding: 0 28px;
    border: 1px solid transparent;
    border-radius: 999px;
    background: none;
    font-size: 16px;
    font-weight: 500;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s, color 0.2s;

    &--main {
      background: var(--stc-acc);
      color: var(--stc-on);

      &:hover {
        background: var(--stc-acc-d);
      }
    }

    &--line {
      border-color: color-mix(in srgb, var(--stc-ink) 24%, transparent);

      &:hover {
        border-color: var(--stc-ink);
      }
    }

    &--white {
      background: var(--stc-on);
      color: var(--stc-acc);

      &:hover {
        background: var(--stc-pale);
      }
    }
  }

  .stc-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .stc-round {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    flex: none;
    border: 0;
    border-radius: 50%;
    background: var(--stc-pale);
    cursor: pointer;
  }

  .stc-panel {
    padding: 48px;
    border-radius: var(--stc-panel);
    background: var(--stc-pale);
  }

  /* --- шапка --- */
  .stc-head {
    position: sticky;
    z-index: 20;
    background: var(--stc-bg);
  }

  .stc-strip {
    border-bottom: 1px solid var(--stc-line);
    font-size: 14px;

    &__in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      min-height: 42px;
    }

    a:hover,
    button:hover {
      color: var(--stc-acc);
    }

    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 32px;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
    }

    .stc-icon {
      width: 20px;
      height: 20px;
    }

    &__side {
      display: flex;
      align-items: center;
      gap: 28px;
    }

    &__tel {
      font-weight: 600;
      white-space: nowrap;
    }
  }

  .stc-bar {
    border-bottom: 1px solid var(--stc-line);
  }

  .stc-header__row {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 80px;
  }

  .stc-logo {
    display: flex;
    align-items: center;
    gap: 14px;

    span {
      max-width: 130px;
      font-size: 14px;
      font-weight: 500;
      line-height: 1.2;
    }
  }

  .stc-nav {
    display: flex;
    gap: 4px;
    margin: 0 auto;

    &__item {
      position: relative;
    }

    &__item > a {
      display: block;
      padding: 12px 15px;
      border-radius: 999px;
      font-weight: 500;
      white-space: nowrap;

      &:hover {
        color: var(--stc-acc);
      }

      &.is-on {
        background: var(--stc-pale);
      }
    }

    &__drop {
      position: absolute;
      top: calc(100% + 10px);
      left: 0;
      display: grid;
      min-width: 270px;
      padding: 10px;
      border: 1px solid var(--stc-line);
      border-radius: var(--stc-r);
      background: var(--stc-bg);
      box-shadow: 0 2px 6px rgb(23 25 42 / 6%), 0 22px 54px rgb(23 25 42 / 16%);
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.15s, visibility 0.15s;

      &::before {
        content: '';
        position: absolute;
        inset: -12px 0 auto;
        height: 12px;
      }

      a {
        padding: 9px 14px;
        border-radius: 12px;
        font-size: 16px;
        white-space: nowrap;

        &:hover {
          background: var(--stc-pale);
        }
      }
    }

    &:not(.is-quiet) .stc-nav__item:is(:hover, :focus-within) .stc-nav__drop {
      opacity: 1;
      visibility: visible;
    }
  }

  .stc-bar__in,
  .stc-bar__go {
    min-height: 46px;
    padding: 0 22px;
  }

  .stc-bar__burger {
    display: none;
  }

  /* --- версия для слабовидящих --- */
  .stc-eye {
    position: relative;
    z-index: 10;
    border-bottom: 1px solid var(--stc-line);

    &__in {
      display: flex;
      flex-wrap: wrap;
      gap: 14px 40px;
      padding-top: 18px;
      padding-bottom: 18px;
      font-size: 18px;

      > div {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
    }

    button {
      min-height: 42px;
      padding: 0 16px;
      border: 1px solid var(--stc-ink);
      border-radius: 999px;
      background: none;
      cursor: pointer;

      &[aria-pressed='true'] {
        background: var(--stc-ink);
        color: var(--stc-bg);
      }
    }
  }

  /* --- формы --- */
  .stc-form {
    &__row {
      display: flex;
      gap: 10px;
    }

    &__agree,
    &__err {
      margin-top: 12px;
      font-size: 14px;
      color: var(--stc-mute);

      a {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    &__err {
      color: #b3261e;
    }

    &__ok {
      padding: 18px 24px;
      border-radius: var(--stc-r);
      background: var(--stc-pale);
      color: var(--stc-ink);
      font-weight: 500;
    }
  }

  .stc-field {
    position: relative;
    flex: 1;
    min-width: 0;

    span {
      position: absolute;
      top: 9px;
      left: 24px;
      font-size: 12px;
      color: #5b6072;
    }

    input {
      width: 100%;
      height: 60px;
      padding: 20px 24px 4px;
      border: 1px solid #c9cedd;
      border-radius: 999px;
      background: #fff;
      color: #17192a;
      font-size: 17px;

      &::placeholder {
        color: #767c90;
      }

      &:focus {
        border-color: var(--stc-acc);
        outline: none;
      }
    }

    &.is-err input {
      border-color: #b3261e;
    }
  }

  .stc-form .stc-btn {
    min-height: 60px;
  }

  /* --- документы и таблицы --- */
  .stc-docs {
    border-top: 1px solid var(--stc-line);

    a {
      display: block;
      padding: 15px 0;
      border-bottom: 1px solid var(--stc-line);

      &:hover {
        color: var(--stc-acc);
      }
    }
  }

  .stc-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;

    th {
      padding: 0 16px 12px 0;
      font-size: 14px;
      font-weight: 400;
      color: var(--stc-mute);
    }

    td {
      padding: 15px 16px 15px 0;
      border-top: 1px solid var(--stc-line);
      vertical-align: top;
    }

    td a:hover {
      color: var(--stc-acc);
    }

    tfoot td {
      font-weight: 600;
    }
  }

  .stc-places :is(th, td):nth-child(n + 3) {
    width: 130px;
    font-variant-numeric: tabular-nums;
  }

  .stc-rows > div {
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    gap: 4px 32px;
    padding: 16px 0;
    border-top: 1px solid var(--stc-line);

    dt {
      color: var(--stc-mute);
    }

    dd {
      overflow-wrap: anywhere;
    }
  }

  /* --- страница с боковым меню --- */
  .stc-side {
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr);
    align-items: start;
    gap: 80px;
    margin-top: 56px;

    &__nav {
      position: sticky;
      top: 104px;
      display: grid;
      gap: 2px;
      max-height: calc(100vh - 124px);
      margin-left: -16px;
      overflow: auto;
      scrollbar-width: thin;

      a {
        padding: 7px 16px;
        border-radius: 14px;
        font-size: 15px;
        line-height: 1.3;

        &:hover {
          color: var(--stc-acc);
        }

        &.is-on {
          background: var(--stc-pale);
          font-weight: 500;
        }
      }
    }

    &__body > section + section {
      margin-top: 72px;
    }

    &__body .stc-h2 {
      margin-bottom: 24px;
      font-size: clamp(25px, 2.4vw, 34px);
    }

    &__body .stc-h3 {
      margin: 40px 0 16px;
    }
  }

  /* --- подвал --- */
  .stc-foot {
    margin-top: var(--stc-gap);
    padding: 72px 0 40px;
    border-top: 1px solid var(--stc-line);

    &__grid {
      display: grid;
      grid-template-columns: 1fr 1.2fr 1.2fr;
      gap: 40px 64px;
    }

    &__brand p {
      max-width: 270px;
      margin-top: 20px;
    }

    h2 {
      margin-bottom: 8px;
      font-size: 20px;
    }

    nav,
    &__contacts {
      display: grid;
      align-content: start;
      gap: 10px;
    }

    a:hover {
      color: var(--stc-acc);
    }

    &__tel {
      font-size: 24px;
      font-weight: 500;
    }

    &__soc {
      display: flex;
      gap: 20px;
      font-weight: 500;
    }

    &__low {
      display: grid;
      gap: 8px;
      margin-top: 56px;
      font-size: 14px;
      color: var(--stc-mute);

      a {
        margin-right: 12px;
        text-decoration: underline;
        text-underline-offset: 3px;
      }

      p:first-child a {
        margin-right: 0;
      }
    }
  }

  .stc-tabs {
    display: none;
  }

  /* --- меню на телефоне и окно звонка --- */
  .stc-drawer {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 12px 20px 32px;
    background: var(--stc-bg);
    overflow: auto;

    &__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    summary,
    &__link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 15px 0;
      border-bottom: 1px solid var(--stc-line);
      font-size: 21px;
      font-weight: 500;
      line-height: 1.25;
      list-style: none;
      cursor: pointer;

      &::-webkit-details-marker {
        display: none;
      }
    }

    details[open] summary .stc-icon {
      transform: rotate(180deg);
    }

    details a {
      display: block;
      padding: 10px 0 10px 16px;
    }

    &__tel {
      font-size: 22px;
      font-weight: 500;
    }
  }

  .stc-modal {
    position: fixed;
    inset: 0;
    z-index: 70;
    display: grid;
    place-items: center;
    padding: 20px;
    background: rgb(23 25 42 / 55%);
    overflow: auto;

    &__box {
      position: relative;
      width: 100%;
      max-width: 560px;
      padding: 44px;
      border-radius: var(--stc-panel);
      background: var(--stc-bg);

      > p {
        margin: 12px 0 24px;

        a {
          font-weight: 500;
          white-space: nowrap;
        }
      }
    }

    &__x {
      position: absolute;
      top: 20px;
      right: 20px;
    }
  }
}

@media (max-width: 1199px) {
  .stc {
    --stc-gap: 96px;

    .stc-nav,
    .stc-bar__in {
      display: none;
    }

    .stc-bar__burger {
      display: grid;
    }

    .stc-bar__go {
      margin-left: auto;
    }

    .stc-side {
      grid-template-columns: 240px minmax(0, 1fr);
      gap: 48px;
    }
  }
}

@media (max-width: 989px) {
  .stc {
    .stc-side {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
      margin-top: 32px;

      &__nav {
        position: static;
        display: flex;
        max-height: none;
        margin: 0 -20px;
        padding: 0 20px;
        scrollbar-width: none;

        a {
          flex: none;
          max-width: 260px;
          border: 1px solid var(--stc-line);
          border-radius: 20px;
        }
      }
    }

    .stc-foot__grid {
      grid-template-columns: 1fr 1fr;
    }
  }
}

@media (max-width: 768px) {
  .stc {
    --stc-gap: 72px;
    --stc-panel: 26px;
    font-size: 16px;

    .stc-wrap {
      padding-left: 20px;
      padding-right: 20px;
    }

    .stc-strip {
      button.stc-strip__call,
      button span {
        display: none;
      }

      &__in {
        gap: 12px;
        padding-top: 7px;
        padding-bottom: 7px;
      }

      &__side {
        gap: 14px;
      }

      a:first-child {
        line-height: 1.2;
      }
    }

    .stc-header__row {
      height: 68px;
    }

    .stc-btns .stc-btn {
      padding: 0 20px;
    }

    .stc-bar__go {
      display: none;
    }

    .stc-bar__burger {
      margin-left: auto;
    }

    .stc-logo img {
      width: 52px;
      height: 52px;
    }

    .stc-page {
      padding-top: 32px;
    }

    .stc-panel {
      padding: 28px 22px;
    }

    .stc-sechead {
      flex-direction: column;
      align-items: start;
      margin-bottom: 28px;
    }

    .stc-rows > div {
      grid-template-columns: minmax(0, 1fr);
    }

    .stc-foot {
      padding: 48px 0 112px;

      &__grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .stc-tabs {
      position: fixed;
      inset: auto 0 0;
      z-index: 30;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
      border-top: 1px solid var(--stc-line);
      background: var(--stc-bg);

      a,
      button {
        display: grid;
        justify-items: center;
        gap: 3px;
        padding: 6px 0;
        border: 0;
        background: none;
        font-size: 12px;
        line-height: 1.2;
      }

      .is-on {
        color: var(--stc-acc);
      }
    }

    .stc-modal__box {
      padding: 32px 22px;
    }

    .stc-places {
      font-size: 15px;

      :is(th, td):nth-child(n + 2) {
        width: auto;
      }

      th,
      td {
        padding-right: 10px;
      }
    }
  }
}

@media (max-width: 576px) {
  .stc .stc-form__row {
    flex-direction: column;

    .stc-btn {
      width: 100%;
    }

    .stc-field {
      flex: none;
    }
  }
}
</style>
