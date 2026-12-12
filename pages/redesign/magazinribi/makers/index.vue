<script lang="ts" setup>
import { rlPath } from '~/utils/magazinribi'
import { rlMakers, rlProducts } from '~/utils/magazinribi.data'

useSeoMeta({ title: 'Производители — Рыбная Лавка | Концепт редизайна' })
const has = new Set(rlProducts.flatMap((p) => (p.man ? [p.man[0]] : [])))
// Буквы: латиница отдельно, потом кириллица — как в списке оригинала
const groups = computed(() => {
  const m = new Map<string, typeof rlMakers>()
  for (const x of rlMakers) {
    const ch = x.n.trim()[0].toUpperCase()
    const key = /[0-9]/.test(ch) ? '0–9' : ch
    m.set(key, [...(m.get(key) ?? []), x])
  }
  return [...m.entries()]
})
</script>

<template>
  <div class="rl-wrap rl-makers">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span><span aria-current="page">Производители</span>
    </nav>
    <h1 class="rl-title">Производители</h1>
    <p class="rl-lead">{{ rlMakers.length }} производителей и марок.</p>
    <nav class="rl-makers__abc" aria-label="Первая буква">
      <a v-for="[k] in groups" :key="k" :href="`#mk-${k}`">{{ k }}</a>
    </nav>
    <div class="rl-makers__cols">
      <section v-for="[k, list] in groups" :id="`mk-${k}`" :key="k" class="rl-makers__group">
        <h2>{{ k }}</h2>
        <NuxtLink v-for="x in list" :key="x.slug" :to="rlPath(`/makers/${x.slug}`)" :class="{ has: has.has(x.slug) }">{{ x.n }}</NuxtLink>
      </section>
    </div>
  </div>
</template>

<style lang="scss">
.rl .rl-makers {
  &__abc {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 20px;
    a {
      display: grid;
      place-items: center;
      min-width: 34px;
      height: 34px;
      padding: 0 6px;
      border-radius: 12px;
      background: var(--rl-ice);
      font-weight: 500;
      text-decoration: none;
      &:hover {
        background: var(--rl-navy);
        color: #fff;
      }
    }
  }
  &__cols {
    columns: 4 220px;
    column-gap: 32px;
    margin-top: 28px;
  }
  &__group {
    break-inside: avoid;
    display: grid;
    gap: 4px;
    margin-bottom: 22px;
    scroll-margin-top: 110px;
    h2 {
      font-size: 20px;
      color: var(--rl-navy);
      margin-bottom: 8px;
    }
    a {
      text-decoration: none;
      &:hover {
        color: var(--rl-navy);
      }
      &.has {
        font-weight: 500;
      }
    }
  }
}
</style>
