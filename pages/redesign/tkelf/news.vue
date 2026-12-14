<script lang="ts" setup>
import { efImg, efPath } from '~/utils/tkelf'
import { efNews } from '~/utils/tkelf.data'

useSeoMeta({ title: 'Новости — Торговая Компания «Эльф» | Концепт редизайна' })
const years = [...new Set(efNews.map((n) => n.ym.slice(0, 4)))]
const year = ref('all')
const onlyNew = ref(false)
const list = computed(() => efNews.filter((n) => (year.value === 'all' || n.ym.startsWith(year.value)) && (!onlyNew.value || n.isNew)))
</script>

<template>
  <div class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink><span>Новости</span>
    </nav>
    <header class="ef-phead">
      <h1>Новости</h1>
      <p>Новые коллекции, дизайны и упаковка «Эльф».</p>
    </header>
    <div class="ef-nfilter" role="group" aria-label="Фильтр новостей">
      <button type="button" :class="{ on: year === 'all' }" @click="year = 'all'">Все</button>
      <button v-for="y in years" :key="y" type="button" :class="{ on: year === y }" @click="year = y">{{ y }}</button>
      <label class="ef-tools__only"><input v-model="onlyNew" type="checkbox" />Только новинки</label>
    </div>
    <div class="ef-nlist">
      <article v-for="n in list" :id="n.id" :key="n.id" class="ef-nitem">
        <div class="ef-nitem__imgs" :class="{ 'is-many': n.imgs.length > 1 }">
          <img v-for="im in n.imgs" :key="im" :src="efImg(im)" :alt="n.title" width="800" height="600" loading="lazy" />
        </div>
        <div class="ef-nitem__body">
          <time :datetime="n.ym">{{ n.date }}<span v-if="n.isNew" class="ef-new">Новинка</span></time>
          <h2>{{ n.title }}</h2>
          <div class="ef-nitem__text">
            <p v-for="(t, i) in n.text" :key="i">{{ t }}</p>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-nfilter {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 6px;
    margin-bottom: 40px;
    button {
      min-height: 40px;
      padding: 8px 16px;
      border: 1px solid var(--ef-line-2);
      border-radius: 12px;
      background: #fff;
      color: var(--ef-ink);
      font-size: 14px;
      cursor: pointer;
      &.on {
        background: var(--ef-blue);
        border-color: var(--ef-blue);
        color: #fff;
      }
    }
    .ef-tools__only {
      margin-left: 16px;
    }
  }
  .ef-nlist {
    display: grid;
    gap: 64px;
  }
  .ef-nitem {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
    gap: 48px;
    align-items: start;
    scroll-margin-top: 110px;
    &__imgs {
      display: grid;
      gap: 8px;
      img {
        width: 100%;
        height: auto;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        border-radius: 20px;
        background: var(--ef-pale);
      }
      &.is-many {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        img {
          aspect-ratio: 1;
          border-radius: 14px;
        }
      }
    }
    time {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      color: var(--ef-muted);
    }
    h2 {
      margin-top: 10px;
      font-size: 30px;
    }
    &__text {
      margin-top: 16px;
      color: var(--ef-ink);
      p + p {
        margin-top: 6px;
      }
    }
  }
  @media (max-width: 989px) {
    .ef-nitem {
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
    }
  }
  @media (max-width: 768px) {
    .ef-nitem h2 {
      font-size: 24px;
    }
    .ef-nfilter .ef-tools__only {
      margin-left: 0;
      flex-basis: 100%;
      margin-top: 6px;
    }
  }
}
</style>
