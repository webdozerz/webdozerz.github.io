<script lang="ts" setup>
// Материалы: дерево оригинала (52 раздела), образцы с подписями и увеличением, описания
import { dnImg, dnMat, dnMatGroup, dnMatTree, dnPath } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'

const route = useRoute()
const ui = useDnUi()
const gid = computed(() => Number(route.params.gid) || 0)
const m = computed(() => (gid.value ? dnMat(gid.value) : undefined))
if (gid.value && !m.value) throw createError({ statusCode: 404, statusMessage: 'Раздел не найден', fatal: true })
useSeoMeta({ title: () => `${m.value?.n ?? 'Материалы'} — Донатор | Концепт редизайна` })

const group = computed(() => (gid.value ? dnMatGroup(gid.value) : undefined))
const parent = computed(() => group.value?.nodes.find((n) => n.kids.includes(gid.value)))
const kids = computed(() => group.value?.nodes.find((n) => n.gid === gid.value)?.kids ?? [])
const zoom = (i: number) => {
  const sw = m.value!.sw
  ui.gallery.value = { pics: sw.map((s) => s.img), i, cap: `${m.value!.n}${sw[i].n ? `: ${sw[i].n}` : ''}` }
}
// Описание: короткие строки — подписи (чертежи, коды), длинные — абзацы
const paras = computed(() => (m.value?.text ?? []).filter((t) => t.length > 60))
const notes = computed(() => (m.value?.text ?? []).filter((t) => t.length <= 60 && !kids.value.some((k) => dnMat(k)?.n === t)))
const open = (g: number) => group.value?.nodes.some((n) => n.gid === g && (n.gid === gid.value || n.kids.includes(gid.value)))
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="dnPath()">Главная</NuxtLink>
      <span v-if="gid"><NuxtLink :to="dnPath('/materials')">Материалы</NuxtLink></span>
      <span v-if="parent"><NuxtLink :to="dnPath(`/materials/${parent.gid}`)">{{ dnMat(parent.gid)?.n }}</NuxtLink></span>
    </nav>

    <template v-if="!m">
      <h1 class="dn-title">Материалы</h1>
      <p class="dn-lead">Фасады, столешницы, искусственный камень, фурнитура и ручки, из которых мы делаем мебель. Образцы можно посмотреть и потрогать в салоне в Мытищах.</p>
      <section v-for="g in dnMatTree" :key="g.n" class="dn-mats__group">
        <h2>{{ g.n }}</h2>
        <div class="dn-mats__grid">
          <div v-for="n in g.nodes" :key="n.gid" class="dn-mats__node">
            <NuxtLink :to="dnPath(`/materials/${n.gid}`)" class="dn-mats__tile">
              <span class="dn-mats__sw">
                <img v-for="s in (dnMat(n.gid)?.sw.length ? dnMat(n.gid)!.sw : n.kids.flatMap((k) => dnMat(k)?.sw ?? [])).slice(0, 4)" :key="s.img" :src="dnImg(s.img)" alt="" width="60" height="80" loading="lazy" />
              </span>
              <b>{{ dnMat(n.gid)?.n }}</b>
            </NuxtLink>
            <nav v-if="n.kids.length" class="dn-mats__kids">
              <NuxtLink v-for="k in n.kids" :key="k" :to="dnPath(`/materials/${k}`)">{{ dnMat(k)?.n }}</NuxtLink>
            </nav>
          </div>
        </div>
      </section>
    </template>

    <div v-else class="dn-mat">
      <aside class="dn-mat__tree" aria-label="Разделы материалов">
        <div v-for="g in dnMatTree" :key="g.n" class="dn-mat__grp">
          <b>{{ g.n }}</b>
          <template v-for="n in g.nodes" :key="n.gid">
            <NuxtLink :to="dnPath(`/materials/${n.gid}`)" :class="{ 'is-on': n.gid === gid }">{{ dnMat(n.gid)?.n }}</NuxtLink>
            <div v-if="n.kids.length && open(n.gid)" class="dn-mat__sub">
              <NuxtLink v-for="k in n.kids" :key="k" :to="dnPath(`/materials/${k}`)" :class="{ 'is-on': k === gid }">{{ dnMat(k)?.n }}</NuxtLink>
            </div>
          </template>
        </div>
      </aside>

      <div class="dn-mat__body">
        <h1 class="dn-title">{{ m.n }}</h1>
        <div v-if="paras.length" class="dn-prose dn-mat__text">
          <p v-for="t in paras" :key="t">{{ t }}</p>
        </div>

        <div v-if="kids.length" class="dn-mat__kids">
          <NuxtLink v-for="k in kids" :key="k" :to="dnPath(`/materials/${k}`)" class="dn-chip">{{ dnMat(k)?.n }}</NuxtLink>
        </div>

        <div v-if="m.sw.length" class="dn-mat__sw">
          <button v-for="(s, i) in m.sw" :key="s.img" type="button" class="dn-mat__item" @click="zoom(i)">
            <span><img :src="dnImg(s.img)" :alt="s.n || m.n" width="200" height="280" loading="lazy" /></span>
            <small v-if="s.n">{{ s.n }}</small>
          </button>
        </div>
        <p v-if="m.count > m.sw.length" class="dn-mat__more">
          Показано {{ m.sw.length }} из {{ m.count }}. Остальные образцы есть в салоне и
          <a :href="`http://donator.ru/materials/?gid=${m.gid}`" target="_blank" rel="noopener">на сайте</a>.
        </p>
        <ul v-if="notes.length && !m.sw.length" class="dn-list dn-mat__notes">
          <li v-for="t in notes.slice(0, 12)" :key="t">{{ t }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.dn {
  .dn-mats {
    &__group {
      padding-top: 72px;

      h2 {
        margin-bottom: 28px;
        font-size: 28px;
      }
    }

    &__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 32px 24px;
    }

    &__node {
      display: grid;
      align-content: start;
      gap: 12px;
    }

    &__tile {
      display: grid;
      gap: 12px;

      b {
        font-size: 17px;
        font-weight: 500;
      }

      &:hover b {
        color: var(--dn-acc);
      }
    }

    &__sw {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      height: 132px;
      padding: 12px;
      border-radius: var(--dn-r);
      background: var(--dn-pale);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
      }
    }

    &__kids {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      font-size: 14px;
      color: var(--dn-mute);

      a:hover {
        color: var(--dn-acc);
      }
    }
  }

  .dn-mat {
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    gap: 64px;
    align-items: start;

    &__tree {
      display: grid;
      gap: 20px;
      font-size: 14px;

      a {
        display: block;
        padding: 5px 10px;
        border-radius: 8px;

        &:hover {
          background: var(--dn-pale);
        }

        &.is-on {
          background: var(--dn-pale);
          font-weight: 500;
          color: var(--dn-acc);
        }
      }
    }

    &__grp {
      display: grid;
      gap: 4px;

      > b {
        margin-bottom: 4px;
        padding-left: 10px;
        font-weight: 600;
      }
    }

    &__sub {
      display: grid;
      gap: 4px;
      margin-left: 12px;
      padding-left: 6px;
      border-left: 1px solid var(--dn-line);
    }

    &__text {
      margin-top: 24px;
      color: var(--dn-ink);
    }

    &__kids {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 28px;
    }

    &__sw {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 24px 16px;
      margin-top: 40px;
    }

    &__item {
      display: grid;
      grid-template-rows: auto 1fr;
      align-content: start;
      gap: 10px;
      min-width: 0;
      width: 100%;
      padding: 0;
      border: 0;
      background: none;
      text-align: left;
      cursor: zoom-in;

      span {
        display: block;
        width: 100%;
        aspect-ratio: 3 / 4;
        padding: 10px;
        border-radius: var(--dn-s);
        background: var(--dn-pale);
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      small {
        font-size: 14px;
        line-height: 1.35;
      }

      &:hover small {
        color: var(--dn-acc);
      }
    }

    &__more {
      margin-top: 32px;
      color: var(--dn-mute);

      a {
        color: var(--dn-acc);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    &__notes {
      margin-top: 28px;
    }
  }

  @media (max-width: 989px) {
    .dn-mat {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;

      &__tree {
        display: none;
      }
    }
  }

  @media (max-width: 768px) {
    .dn-mats__group {
      padding-top: 48px;
    }

    .dn-mat__sw {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
}
</style>
