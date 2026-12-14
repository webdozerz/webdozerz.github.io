<script lang="ts" setup>
import { mgAsset, mgAttr, mgPath, mgPerPlace, mgProduct, mgRub, mgTiersText } from '~/utils/mbgreen'
import { useMgShop } from '~/composables/useMbgreen'
import MgIcon from '~/components/redesign/mbgreen/MgIcon.vue'

useSeoMeta({ title: 'Сравнение товаров — Green Mebel | Концепт редизайна' })
const shop = useMgShop()
onMounted(() => shop.persist())
const list = computed(() => shop.compare.value.map((id) => mgProduct(id)).filter((p): p is NonNullable<typeof p> => !!p))
const rows = computed(() => {
  const keys = new Set<string>()
  for (const p of list.value) for (const [k] of p.attrs) if (k !== 'Назначение') keys.add(k)
  return [...keys]
})
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Сравнение товаров</span>
    </nav>
    <div class="mg-page__head">
      <h1>Сравнение товаров</h1>
    </div>
    <div v-if="!list.length" class="mg-empty">
      <h2>Вы не выбрали товары для сравнения</h2>
      <p>Нажмите значок сравнения на карточке товара — до 6 позиций.</p>
      <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-btn mg-btn--main">Перейти в каталог</NuxtLink>
    </div>
    <div v-else class="mg-cmp">
      <table>
        <thead>
          <tr>
            <th />
            <th v-for="p in list" :key="p.id">
              <div class="mg-cmp__head">
                <button type="button" class="mg-cmp__x" :aria-label="`Убрать ${p.n}`" @click="shop.toggleCompare(p)"><MgIcon name="close" /></button>
                <NuxtLink :to="mgPath(`/product/${p.id}`)">
                  <img :src="mgAsset(p.img)" :alt="p.n" width="160" height="160" />
                  <span>{{ p.n }}</span>
                </NuxtLink>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Цена</th>
            <td v-for="p in list" :key="p.id">
              <b>{{ mgRub(p.price) }}</b>
            </td>
          </tr>
          <tr>
            <th>Цена за спальное место</th>
            <td v-for="p in list" :key="p.id">{{ mgPerPlace(p) ? mgRub(mgPerPlace(p)) : '—' }}</td>
          </tr>
          <tr>
            <th>Ярусы</th>
            <td v-for="p in list" :key="p.id">{{ mgTiersText(p.tiers) || '—' }}</td>
          </tr>
          <tr v-for="k in rows" :key="k">
            <th>{{ k }}</th>
            <td v-for="p in list" :key="p.id">{{ mgAttr(p, k) || '—' }}</td>
          </tr>
          <tr>
            <th />
            <td v-for="p in list" :key="p.id">
              <button v-if="!shop.qtyOf(p.id)" type="button" class="mg-btn mg-btn--main" @click="shop.add(p)">В корзину</button>
              <NuxtLink v-else :to="mgPath('/cart')" class="mg-btn mg-btn--line">В корзине</NuxtLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style lang="scss">
.mg .mg-cmp {
  overflow-x: auto;
  table {
    border-collapse: collapse;
    min-width: 100%;
  }
  th,
  td {
    padding: 14px 16px;
    border-bottom: 1px solid var(--mg-line);
    text-align: left;
    vertical-align: top;
    font-size: 15px;
    min-width: 200px;
  }
  tbody th {
    color: var(--mg-muted);
    font-weight: 400;
    min-width: 180px;
    position: sticky;
    left: 0;
    background: #fff;
  }
  &__head {
    position: relative;
    a {
      display: grid;
      gap: 10px;
      font-weight: 400;
    }
    img {
      width: 160px;
      height: 160px;
      object-fit: contain;
      border: 1px solid var(--mg-line);
      border-radius: 16px;
      padding: 8px;
    }
  }
  &__x {
    position: absolute;
    top: 6px;
    left: 124px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 0;
    background: var(--mg-pale);
    display: grid;
    place-items: center;
    cursor: pointer;
    .mg-icon {
      width: 16px;
      height: 16px;
    }
  }
}
</style>
