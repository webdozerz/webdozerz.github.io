<script lang="ts" setup>
import { mgPath } from '~/utils/mbgreen'
import { useMgShop } from '~/composables/useMbgreen'

useSeoMeta({ title: 'Личный кабинет — Green Mebel | Концепт редизайна' })
const shop = useMgShop()
const router = useRouter()
onMounted(() => {
  shop.persist()
  if (!shop.user.value) router.replace(mgPath('/login'))
})
const out = () => {
  shop.logout()
  router.push(mgPath())
}
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Личный кабинет</span>
    </nav>
    <div class="mg-page__head">
      <h1>Личный кабинет</h1>
      <p v-if="shop.user.value">{{ shop.user.value.name || shop.user.value.email }}</p>
    </div>
    <div class="mg-acc">
      <div class="mg-acc__card">
        <h2>Мои заказы</h2>
        <p>Заказов пока нет. В концепте история заказов не хранится.</p>
        <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-link">Перейти в каталог</NuxtLink>
      </div>
      <div class="mg-acc__card">
        <h2>Сравнение</h2>
        <p>Товаров в сравнении: {{ shop.compare.value.length }}</p>
        <NuxtLink :to="mgPath('/compare')" class="mg-link">Открыть сравнение</NuxtLink>
      </div>
      <div class="mg-acc__card">
        <h2>Учётная запись</h2>
        <p>{{ shop.user.value?.email }}</p>
        <button type="button" class="mg-btn mg-btn--line" @click="out">Выйти</button>
      </div>
    </div>
  </div>
</template>
