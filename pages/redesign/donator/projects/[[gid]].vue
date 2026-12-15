<script lang="ts" setup>
// Проекты: все, группа (?group=), раздел (/projects/<gid>). Быстрые фильтры, полный поиск в шторке, «По проектам / Все фото», «Показать ещё / Все»
import { DN_KITCHEN, DN_ORIG, dnFilter, dnGroups, dnImg, dnPath, dnProjects, dnQueryKeys, dnSection, dnSections, dnSelectFields, dnShapes, type DnQuery } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'
import DnCard from '~/components/redesign/donator/DnCard.vue'
import DnFinder from '~/components/redesign/donator/DnFinder.vue'
import DnIcon from '~/components/redesign/donator/DnIcon.vue'

const route = useRoute()
const router = useRouter()
const ui = useDnUi()

const gid = computed(() => Number(route.params.gid) || 0)
const sec = computed(() => (gid.value ? dnSection(gid.value) : undefined))
if (gid.value && !sec.value) throw createError({ statusCode: 404, statusMessage: 'Раздел не найден', fatal: true })
const group = computed(() => dnGroups.find((g) => g.key === route.query.group) ?? (gid.value ? dnGroups.find((g) => g.links.some((l) => l.gid === gid.value)) : undefined))

const title = computed(() => (sec.value ? sec.value.n.replace('Пленочные', 'Плёночные') : route.query.group && group.value ? group.value.n : 'Проекты'))
useSeoMeta({ title: () => `${title.value} — Донатор | Концепт редизайна` })

const scope = computed(() => {
  if (gid.value) return dnProjects.filter((p) => p.gid === gid.value)
  if (route.query.group && group.value) {
    const ids = group.value.links.map((l) => l.gid)
    return dnProjects.filter((p) => ids.includes(p.gid))
  }
  return dnProjects
})
const secs = computed(() => {
  const ids = route.query.group && group.value ? [...new Set(group.value.links.map((l) => l.gid))] : dnSections.map((s) => s.gid)
  return dnSections.filter((s) => ids.includes(s.gid))
})
const totals = computed(() => {
  const list = gid.value ? [sec.value!] : secs.value
  return { n: list.reduce((a, s) => a + s.count, 0), ph: list.reduce((a, s) => a + s.photos, 0) }
})

const allN = computed(() => {
  const ids = group.value ? [...new Set(group.value.links.map((l) => l.gid))] : secs.value.map((s) => s.gid)
  return dnSections.filter((s) => ids.includes(s.gid)).reduce((a, s) => a + s.count, 0)
})
const origUrl = computed(() => (gid.value ? `${DN_ORIG}projects/?gid=${gid.value}` : `${DN_ORIG}projects/`))

const query = computed<DnQuery>(() => dnQueryKeys(route.query))
const setQuery = (q: DnQuery) => {
  const keep = Object.fromEntries(Object.entries(route.query).filter(([k]) => ['group', 'view'].includes(k)))
  router.replace({ query: { ...keep, ...q } })
}
const toggle = (k: string, v: string) => setQuery({ ...query.value, [k]: query.value[k] === v ? '' : v })
const list = computed(() => dnFilter(scope.value, query.value))
const active = computed(() => Object.keys(query.value).length)

// Быстрые фильтры: форма — у кухонь, материал фасадов — у всех
const isKitchen = computed(() => !gid.value || DN_KITCHEN.includes(gid.value) || route.query.group === 'kitchen')
const fKey = `p${dnSelectFields.indexOf('Материал фасадов')}`
const facades = computed(() => {
  const c = new Map<string, number>()
  dnFilter(scope.value, { ...query.value, [fKey]: '' }).forEach((p) => {
    const v = p.params['Материал фасадов']
    if (v) c.set(v, (c.get(v) ?? 0) + 1)
  })
  return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
})
const shapeCount = (s: string) => dnFilter(scope.value, { ...query.value, shape: s }).length

// «По проектам / Все фото»
const view = computed(() => (route.query.view === 'photos' ? 'photos' : 'projects'))
const setView = (v: string) => router.replace({ query: { ...route.query, view: v === 'photos' ? 'photos' : undefined } })
const photos = computed(() => list.value.flatMap((p) => p.pics.map((img) => ({ img, p }))))
const openPhoto = (k: number) => {
  ui.gallery.value = { pics: photos.value.map((x) => x.img), i: k, cap: `(${photos.value[k].p.num}) ${photos.value[k].p.title}` }
}

const PAGE = 12
const shown = ref(PAGE)
watch(() => route.fullPath, () => (shown.value = PAGE))
const items = computed(() => (view.value === 'photos' ? photos.value.length : list.value.length))

// Шторка «Все параметры»: черновик условий, применяется кнопкой
const draft = ref<DnQuery>({})
const openFilters = () => {
  draft.value = { ...query.value }
  ui.filters.value = true
}
const draftCount = computed(() => dnFilter(scope.value, draft.value).length)
const apply = () => {
  setQuery(draft.value)
  ui.filters.value = false
}
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="dnPath()">Главная</NuxtLink>
      <span v-if="gid || route.query.group"><NuxtLink :to="dnPath('/projects')">Проекты</NuxtLink></span>
      <span v-if="gid && group"><NuxtLink :to="dnPath(`/projects?group=${group.key}`)">{{ group.n }}</NuxtLink></span>
    </nav>
    <div class="dn-plist__head">
      <div>
        <h1 class="dn-title">{{ title }}</h1>
        <p class="dn-lead">
          {{ totals.n }} проектов, {{ totals.ph.toLocaleString('ru-RU') }} фото.
          Назовите номер понравившегося проекта консультанту, по нему подберут материалы и посчитают цену.
        </p>
      </div>
      <NuxtLink :to="dnPath('/projects/search')" class="dn-more">Поиск проектов по 42 параметрам</NuxtLink>
    </div>

    <div class="dn-plist__secs">
      <NuxtLink v-if="route.query.group || gid" :to="dnPath(group && (route.query.group || gid) ? `/projects?group=${group.key}` : '/projects')" class="dn-chip" :class="{ 'is-on': !gid }">
        Все<small>{{ allN }}</small>
      </NuxtLink>
      <NuxtLink v-for="s in secs" :key="s.gid" :to="dnPath(`/projects/${s.gid}`)" class="dn-chip" :class="{ 'is-on': s.gid === gid }">
        {{ s.n.replace('Пленочные', 'Плёночные') }}<small>{{ s.count }}</small>
      </NuxtLink>
    </div>

    <div class="dn-plist__bar">
      <div class="dn-plist__quick">
        <template v-if="isKitchen">
          <button v-for="s in dnShapes" :key="s" type="button" class="dn-chip" :class="{ 'is-on': query.shape === s }" :disabled="!shapeCount(s) && query.shape !== s" @click="toggle('shape', s)">
            {{ s }}
          </button>
          <span class="dn-plist__sep" />
        </template>
        <button v-for="[v, n] in facades" :key="v" type="button" class="dn-chip" :class="{ 'is-on': query[fKey] === v }" @click="toggle(fKey, v)">
          {{ v }}<small>{{ n }}</small>
        </button>
      </div>
      <div class="dn-plist__tools">
        <button type="button" class="dn-btn dn-btn--line dn-btn--sm" @click="openFilters">
          <DnIcon name="filter" /><span class="dn-plist__long">Все параметры</span><span class="dn-plist__short">Фильтр</span><b v-if="active" class="dn-plist__badge">{{ active }}</b>
        </button>
        <div class="dn-seg" role="group" aria-label="Вид">
          <button type="button" :class="{ 'is-on': view === 'projects' }" @click="setView('projects')">По проектам</button>
          <button type="button" :class="{ 'is-on': view === 'photos' }" @click="setView('photos')">Все фото</button>
        </div>
      </div>
    </div>

    <p v-if="active" class="dn-plist__found">
      Нашлось: {{ list.length }}
      <button type="button" @click="setQuery({})">Сбросить условия</button>
    </p>

    <div v-if="!list.length" class="dn-empty">
      <p>По этим условиям проектов нет. Позвоните, и мы сделаем по вашим размерам. Любой проект можно повторить в других материалах.</p>
      <button type="button" class="dn-btn dn-btn--line" @click="setQuery({})">Сбросить условия</button>
    </div>
    <div v-else-if="view === 'projects'" class="dn-grid">
      <DnCard v-for="p in list.slice(0, shown)" :key="p.id" :p="p" />
    </div>
    <div v-else class="dn-photos">
      <button v-for="(x, k) in photos.slice(0, shown * 2)" :key="x.img" type="button" class="dn-photos__item" @click="openPhoto(k)">
        <img :src="dnImg(x.img)" :alt="`Проект ${x.p.num}`" width="300" height="375" loading="lazy" />
        <span>({{ x.p.num }})</span>
      </button>
    </div>

    <div v-if="items > (view === 'photos' ? shown * 2 : shown)" class="dn-plist__more">
      <button type="button" class="dn-btn dn-btn--line" @click="shown += PAGE">Показать ещё</button>
      <button type="button" class="dn-plist__all" @click="shown = items">Все ({{ items }})</button>
    </div>
    <p v-if="!active && view === 'projects' && list.length <= shown && list.length < totals.n" class="dn-plist__note">
      В концепте показано {{ list.length }} из {{ totals.n }}. Остальные проекты раздела
      <a :href="origUrl" target="_blank" rel="noopener">на сайте donator.ru</a>.
    </p>

    <Transition name="dn-fade">
      <div v-if="ui.filters.value" class="dn-sheet" @click.self="ui.filters.value = false">
        <div class="dn-sheet__panel" role="dialog" aria-label="Все параметры">
          <div class="dn-sheet__top">
            <b>Все параметры</b>
            <button type="button" class="dn-bar__icon" aria-label="Закрыть" @click="ui.filters.value = false"><DnIcon name="close" /></button>
          </div>
          <div class="dn-sheet__body">
            <DnFinder v-model="draft" :base="scope" />
          </div>
          <div class="dn-sheet__foot">
            <button type="button" class="dn-btn dn-btn--line" @click="draft = {}">Очистить</button>
            <button type="button" class="dn-btn dn-btn--main" :disabled="!draftCount" @click="apply">Показать {{ draftCount }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss">
.dn {
  .dn-plist {
    &__head {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 32px;
    }

    &__secs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 32px;
    }

    &__bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin: 20px 0 40px;
      padding-top: 20px;
      border-top: 1px solid var(--dn-line);
    }

    &__quick {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      min-width: 0;

      .dn-chip {
        min-height: 38px;
        padding: 0 14px;
        font-size: 14px;
      }
    }

    &__sep {
      width: 1px;
      height: 24px;
      margin: 0 6px;
      background: var(--dn-line);
    }

    &__tools {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: none;

      .dn-icon {
        width: 18px;
        height: 18px;
      }
    }

    &__short {
      display: none;
    }

    &__badge {
      display: grid;
      place-items: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--dn-acc);
      color: #fff;
      font-size: 12px;
    }

    &__found {
      margin: -20px 0 28px;
      color: var(--dn-mute);

      button {
        margin-left: 12px;
        padding: 0;
        border: 0;
        background: none;
        color: var(--dn-acc);
        cursor: pointer;
      }
    }

    &__more {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      margin-top: 56px;
    }

    &__note {
      margin-top: 40px;
      color: var(--dn-mute);
      text-align: center;

      a {
        color: var(--dn-acc);
      }
    }

    &__all {
      padding: 0;
      border: 0;
      background: none;
      color: var(--dn-acc);
      font-weight: 500;
      cursor: pointer;
    }
  }

  .dn-seg {
    display: inline-flex;
    padding: 4px;
    border-radius: 999px;
    background: var(--dn-pale);

    button {
      min-height: 32px;
      padding: 0 14px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      font-size: 14px;
      white-space: nowrap;
      cursor: pointer;

      &.is-on {
        background: #fff;
        font-weight: 500;
      }
    }
  }

  .dn-photos {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 12px;

    &__item {
      position: relative;
      aspect-ratio: 4 / 5;
      padding: 0;
      border: 0;
      border-radius: var(--dn-s);
      overflow: hidden;
      background: var(--dn-pale);
      cursor: zoom-in;

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      span {
        position: absolute;
        left: 8px;
        bottom: 8px;
        padding: 2px 8px;
        border-radius: 999px;
        background: #fff;
        font-size: 12px;
        font-weight: 600;
      }
    }
  }

  .dn-sheet {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: flex;
    justify-content: flex-end;
    background: rgba(29, 33, 37, 0.45);

    &__panel {
      display: grid;
      grid-template-rows: auto 1fr auto;
      width: min(720px, 100%);
      height: 100%;
      background: #fff;
    }

    &__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px;
      border-bottom: 1px solid var(--dn-line);
      font-size: 18px;
    }

    &__body {
      overflow-y: auto;
      padding: 24px;
    }

    &__foot {
      display: flex;
      gap: 12px;
      padding: 16px 24px;
      border-top: 1px solid var(--dn-line);

      .dn-btn--main {
        flex: 1;
      }

      .dn-btn:disabled {
        opacity: 0.5;
        cursor: default;
      }
    }
  }

  @media (max-width: 1199px) {
    .dn-plist__bar {
      flex-direction: column;
      align-items: stretch;
    }

    .dn-plist__tools {
      justify-content: space-between;
    }

    .dn-photos {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @media (max-width: 768px) {
    .dn-plist {
      &__head {
        flex-direction: column;
        align-items: start;
        gap: 16px;
      }

      &__secs,
      &__quick {
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        margin-left: -20px;
        margin-right: -20px;
        padding: 0 20px;
        mask-image: linear-gradient(90deg, #000 85%, transparent);

        &::-webkit-scrollbar {
          display: none;
        }
      }

      &__secs {
        margin-top: 24px;
      }

      &__bar {
        margin-bottom: 28px;
      }

      &__short {
        display: none;
      }

      @media (max-width: 576px) {
        &__long {
          display: none;
        }

        &__short {
          display: inline;
        }
      }

      &__more {
        flex-direction: column;
        gap: 16px;

        .dn-btn {
          width: 100%;
        }
      }
    }

    .dn-photos {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }

    .dn-sheet__body {
      padding: 20px;
    }

    .dn-sheet__foot {
      padding: 12px 20px calc(12px + env(safe-area-inset-bottom));
    }
  }
}
</style>
