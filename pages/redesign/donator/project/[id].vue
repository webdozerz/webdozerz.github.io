<script lang="ts" setup>
// Карточка проекта: галерея с просмотром, номер, план сверху, «Параметры проекта», «Другие возможные материалы», «Как заказать / Про цену / Варианты оплаты»
import { dnContacts, dnGroupOf, dnImg, dnMail, dnMat, dnMatsFor, dnPath, dnProject, dnProjects, dnSecName, dnSize, dnTel } from '~/utils/donator'
import { useDnUi } from '~/composables/useDonator'
import DnCard from '~/components/redesign/donator/DnCard.vue'
import DnPlan from '~/components/redesign/donator/DnPlan.vue'
import DnIcon from '~/components/redesign/donator/DnIcon.vue'

const route = useRoute()
const router = useRouter()
const ui = useDnUi()
const p = computed(() => dnProject(Number(route.params.id)))
if (!p.value) throw createError({ statusCode: 404, statusMessage: 'Проект не найден', fatal: true })
const pr = computed(() => p.value!)
useSeoMeta({ title: () => `(${pr.value.num}) ${pr.value.title} — Донатор | Концепт редизайна` })

const cur = ref(0)
watch(() => route.params.id, () => (cur.value = 0))
const zoom = (i: number) => (ui.gallery.value = { pics: pr.value.pics, i, cap: `(${pr.value.num}) ${pr.value.title}` })
const group = computed(() => dnGroupOf(pr.value.gid))
const mats = computed(() => dnMatsFor(pr.value).map((g) => dnMat(g)!))
const more = computed(() => dnProjects.filter((x) => x.gid === pr.value.gid && x.id !== pr.value.id).slice(0, 4))
const params = computed(() => Object.entries(pr.value.params).map(([k, v]) => [k.replace('Шкафов', 'шкафов').replace('Подъемные', 'Подъёмные'), v]))
const mail = computed(() =>
  dnMail(`Проект (${pr.value.num})`, `Здравствуйте! Хочу похожую мебель, как в проекте (${pr.value.num}).\nМои размеры, мм: \nАдрес для замера: \n`),
)
const back = () => (window.history.length > 1 ? router.back() : router.push(dnPath(`/projects/${pr.value.gid}`)))
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="dnPath()">Главная</NuxtLink>
      <span><NuxtLink :to="dnPath('/projects')">Проекты</NuxtLink></span>
      <span><NuxtLink :to="dnPath(`/projects/${pr.gid}`)">{{ dnSecName(pr.gid) }}</NuxtLink></span>
      <span>({{ pr.num }})</span>
    </nav>

    <div class="dn-proj">
      <div class="dn-proj__gal">
        <button type="button" class="dn-proj__main" aria-label="Увеличить фото" @click="zoom(cur)">
          <img :src="dnImg(pr.pics[cur])" :alt="pr.title" width="700" height="875" />
          <span class="dn-proj__zoom"><DnIcon name="zoom" /></span>
        </button>
        <div class="dn-proj__thumbs">
          <button v-for="(ph, i) in pr.pics" :key="ph" type="button" :class="{ 'is-on': i === cur }" :aria-label="`Фото ${i + 1}`" @click="cur = i">
            <img :src="dnImg(ph)" alt="" width="96" height="120" loading="lazy" />
          </button>
        </div>
        <p class="dn-proj__count">
          Всего {{ pr.total }} фото.
          <a v-if="pr.total > pr.pics.length" :href="`http://donator.ru/projects/?id=${pr.id}`" target="_blank" rel="noopener">В концепте {{ pr.pics.length }}, остальные — на сайте</a>
        </p>
      </div>

      <div class="dn-proj__info">
        <span class="dn-proj__num">Проект ({{ pr.num }})</span>
        <h1 class="dn-proj__h">{{ pr.title }}</h1>
        <p class="dn-proj__sec"><i class="dn-door" :style="{ background: group.color }" />{{ dnSecName(pr.gid) }}<template v-if="pr.year"> · {{ pr.year }}</template></p>

        <div v-if="pr.walls.length" class="dn-proj__plan">
          <DnPlan :walls="pr.walls" :shape="pr.shape" />
          <span>{{ pr.shape || 'План' }}, вид сверху · {{ dnSize(pr.walls) }} мм</span>
        </div>

        <div class="dn-proj__btns">
          <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--main">Позвонить и назвать номер ({{ pr.num }})</a>
          <a :href="mail" class="dn-btn dn-btn--line">Прислать свои размеры</a>
        </div>
        <nav class="dn-proj__how" aria-label="Как заказать">
          <NuxtLink :to="dnPath('/howtobye')">Как заказать?</NuxtLink>
          <NuxtLink :to="dnPath('/cost')">Про цену…</NuxtLink>
          <NuxtLink :to="dnPath('/cost#pay')">Варианты оплаты</NuxtLink>
        </nav>

        <h2 class="dn-proj__h2">Параметры проекта</h2>
        <dl class="dn-params">
          <div v-for="[k, v] in params" :key="k">
            <dt>{{ k }}</dt>
            <dd>{{ v }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <section v-if="mats.length" class="dn-sec">
      <h2 class="dn-h2">Другие возможные материалы</h2>
      <p class="dn-lead">Этот проект можно повторить в других материалах, цена зависит от них.</p>
      <div class="dn-matrow">
        <NuxtLink v-for="m in mats.filter((x) => x.sw.length)" :key="m.gid" :to="dnPath(`/materials/${m.gid}`)" class="dn-matrow__item">
          <span class="dn-matrow__sw">
            <img v-for="s in m.sw.slice(0, 3)" :key="s.img" :src="dnImg(s.img)" alt="" width="60" height="80" loading="lazy" />
          </span>
          <b>{{ m.n }}</b>
          <small v-if="m.count">{{ m.count }} образцов</small>
        </NuxtLink>
      </div>
      <div v-if="mats.some((x) => !x.sw.length)" class="dn-matrow__txt">
        <NuxtLink v-for="m in mats.filter((x) => !x.sw.length)" :key="m.gid" :to="dnPath(`/materials/${m.gid}`)" class="dn-chip">{{ m.n }}</NuxtLink>
      </div>
    </section>

    <section v-if="more.length" class="dn-sec">
      <div class="dn-shead">
        <h2 class="dn-h2">Ещё в разделе «{{ dnSecName(pr.gid) }}»</h2>
        <NuxtLink :to="dnPath(`/projects/${pr.gid}`)" class="dn-more">Все проекты раздела</NuxtLink>
      </div>
      <div class="dn-grid">
        <DnCard v-for="x in more" :key="x.id" :p="x" />
      </div>
      <button type="button" class="dn-proj__back" @click="back"><DnIcon name="left" />Вернуться назад</button>
    </section>
  </div>
</template>

<style lang="scss">
.dn {
  .dn-proj {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 64px;
    align-items: start;

    &__gal {
      position: sticky;
      top: calc(var(--dn-bar) + 24px);
    }

    &__main {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 4 / 5;
      max-height: calc(100vh - var(--dn-bar) - 180px);
      padding: 0;
      border: 0;
      border-radius: var(--dn-r);
      overflow: hidden;
      background: var(--dn-pale);
      cursor: zoom-in;

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    &__zoom {
      position: absolute;
      right: 16px;
      top: 16px;
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #fff;
    }

    &__thumbs {
      display: flex;
      gap: 8px;
      margin-top: 12px;
      overflow-x: auto;
      scrollbar-width: thin;

      button {
        flex: none;
        width: 72px;
        aspect-ratio: 4 / 5;
        padding: 0;
        border: 2px solid transparent;
        border-radius: 10px;
        overflow: hidden;
        background: var(--dn-pale);
        cursor: pointer;

        &.is-on {
          border-color: var(--dn-ink);
        }

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
    }

    &__count {
      margin-top: 12px;
      font-size: 14px;
      color: var(--dn-mute);

      a {
        color: var(--dn-acc);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    &__num {
      font-size: 20px;
      font-weight: 600;
      color: var(--dn-acc);
      font-variant-numeric: tabular-nums;
    }

    &__h {
      margin-top: 10px;
      font-size: 32px;
      line-height: 1.2;
    }

    &__sec {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
      color: var(--dn-mute);
    }

    &__plan {
      display: grid;
      justify-items: center;
      gap: 8px;
      margin-top: 32px;
      padding: 28px;
      border-radius: var(--dn-r);
      background: var(--dn-pale);

      svg {
        width: 100%;
        max-width: 420px;
        height: 200px;
      }

      span {
        font-size: 13px;
        color: var(--dn-mute);
      }
    }

    &__btns {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 32px;
    }

    &__how {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 24px;
      margin-top: 20px;
      font-size: 15px;

      a {
        color: var(--dn-acc);

        &:hover {
          text-decoration: underline;
          text-underline-offset: 3px;
        }
      }
    }

    &__h2 {
      margin: 48px 0 16px;
      font-size: 24px;
    }

    &__back {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 48px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--dn-mute);
      cursor: pointer;

      &:hover {
        color: var(--dn-acc);
      }
    }
  }

  .dn-matrow__txt {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 24px;
  }

  .dn-matrow {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 24px;
    margin-top: 32px;

    &__item {
      display: grid;
      grid-template-rows: auto 1fr auto;
      align-items: start;
      gap: 4px;

      &:hover b {
        color: var(--dn-acc);
      }

      small {
        color: var(--dn-mute);
        font-size: 13px;
      }

      b {
        font-weight: 500;
      }
    }

    &__sw {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      margin-bottom: 10px;
      padding: 10px;
      border-radius: var(--dn-s);
      background: var(--dn-pale);
      min-height: 100px;

      img {
        width: 100%;
        aspect-ratio: 3 / 4;
        object-fit: cover;
        border-radius: 6px;
      }
    }
  }

  @media (max-width: 989px) {
    .dn-proj {
      grid-template-columns: minmax(0, 1fr);
      gap: 36px;

      &__gal {
        position: static;
      }

      &__main {
        max-height: 70vh;
      }
    }
  }

  @media (max-width: 768px) {
    .dn-proj {
      &__h {
        font-size: 24px;
      }

      &__plan {
        padding: 20px;

        svg {
          height: 160px;
        }
      }

      &__btns .dn-btn {
        width: 100%;
        white-space: normal;
        text-align: center;
      }
    }

    .dn-matrow {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px 14px;
    }
  }
}
</style>
