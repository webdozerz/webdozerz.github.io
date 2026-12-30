<script lang="ts" setup>
import { mpByCat, mpCats, mpImg, mpPath, mpProduct } from '~/utils/medpolyana'
import { useMpForm } from '~/composables/useMedpolyana'
import MpTower from '~/components/redesign/medpolyana/MpTower.vue'
import MpCard from '~/components/redesign/medpolyana/MpCard.vue'

const route = useRoute()
const { ask } = useMpForm()
const p = mpProduct(String(route.params.id))
if (!p) throw createError({ statusCode: 404, statusMessage: 'Нет такого продукта' })

const cat = mpCats.find((c) => c.id === p.cat)!
const more = mpByCat(p.cat)
  .filter((x) => x.id !== p.id)
  .slice(0, 3)
const first = p.text.slice(0, 2)
const rest = p.text.slice(2)
useSeoMeta({ title: `${p.n} | Медовая поляна, концепт редизайна` })
</script>

<template>
  <div v-if="p" class="mp-wrap mp-page">
    <div class="mp-prod">
      <div class="mp-prod__pic" :class="{ photo: p.img }">
        <img v-if="p.img" :src="mpImg(p.img)" :alt="p.n" />
        <MpTower v-else-if="p.color" :sorts="[p.id]" />
        <img v-else src="/redesign/medpolyana/bee.png" alt="" class="mp-prod__bee" />
      </div>
      <div class="mp-prod__info">
        <NuxtLink :to="{ path: mpPath('/products'), hash: `#${cat.id}` }" class="mp-link">{{ cat.n }}</NuxtLink>
        <h1 class="mp-h2">{{ p.n }}</h1>
        <p class="mp-lead">{{ p.short }}</p>
        <p class="mp-prod__price"><b>{{ p.price }}</b> {{ p.unit }}</p>
        <button type="button" class="mp-btn mp-btn--main" @click="ask(`${p.n}, ${p.price} ${p.unit}. Количество: `)">Заказать</button>
        <p class="mp-prod__note">От 3 литров мёда в центр Уфы и Дёму доставим бесплатно. <NuxtLink :to="mpPath('/delivery')" class="mp-link">Все условия</NuxtLink></p>
      </div>
    </div>
    <div v-if="p.text.length" class="mp-prod__text">
      <p v-for="(t, i) in first" :key="i">{{ t }}</p>
      <details v-if="rest.length">
        <summary>{{ p.id === 'pchelopaket' ? 'Статья о карнике полностью' : 'Читать дальше' }}</summary>
        <p v-for="(t, i) in rest" :key="i">{{ t }}</p>
      </details>
    </div>
    <section v-if="more.length" class="mp-sec">
      <div class="mp-sec__head"><h2 class="mp-h2">Ещё с пасеки</h2></div>
      <div class="mp-grid"><MpCard v-for="x in more" :key="x.id" :p="x" /></div>
    </section>
  </div>
</template>

<style lang="scss">
.mp {
  .mp-prod {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 72px;
    align-items: center;
  }
  .mp-prod__pic {
    display: grid;
    place-items: center;
    aspect-ratio: 5 / 4;
    border-radius: var(--mp-panel);
    overflow: hidden;
    background: var(--mp-pale);
    .mp-tower {
      width: 78%;
    }
    &.photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .mp-prod__bee {
      width: 140px;
    }
  }
  .mp-prod__info {
    display: grid;
    justify-items: start;
    gap: 20px;
  }
  .mp-prod__price {
    font-size: 18px;
    color: var(--mp-muted);
    b {
      font-size: 32px;
      color: var(--mp-ink);
    }
  }
  .mp-prod__note {
    font-size: 15px;
    color: var(--mp-muted);
  }
  .mp-prod__text {
    max-width: 760px;
    margin-top: 64px;
    font-size: 17px;
    p + p,
    details {
      margin-top: 16px;
    }
    details p {
      margin-top: 16px;
    }
    summary {
      width: fit-content;
      color: var(--mp-main);
      cursor: pointer;
    }
  }
}
@media (max-width: 989px) {
  .mp {
    .mp-prod {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .mp-prod__info {
      gap: 14px;
    }
    .mp-prod__text {
      margin-top: 40px;
    }
  }
}
</style>
