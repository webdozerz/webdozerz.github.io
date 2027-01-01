<script lang="ts" setup>
// Расчёт доставки по индексу: тарифы со страницы «Доставка»
const props = defineProps<{ sum: number; frozen?: boolean; goods?: boolean }>()
const { city, dialog } = usePz()
const zip = ref('')
const asked = ref('')
const zone = computed(() => {
  const z = asked.value
  if (z) return /^1[0-2]\d{4}$/.test(z) ? 'msk' : /^14[0-4]\d{3}$/.test(z) ? 'mo' : 'ru'
  return city.value === 'Москва' ? 'msk' : 'ru'
})
const rows = computed(() => {
  if (props.goods) return [{ n: 'Курьер или транспортная компания', v: 'по весу' }]
  const post = props.frozen ? { n: 'Авиапересылка в заморозке', v: 'бесплатно от 5 курсов' } : { n: 'Почта России, 2–14 дней', v: '200–900 ₽' }
  const tk = { n: 'СДЭК, ПЭК, «Деловые линии»', v: 'по тарифу' }
  if (zone.value === 'ru') return props.frozen ? [post] : [post, tk]
  const c = pzCourier(props.sum)
  const own = zone.value === 'msk' ? { n: 'Курьер на следующий день', v: c ? pzRub(c) : 'бесплатно' } : { n: 'Курьер до 15 км от МКАД', v: '300–400 ₽' }
  return [own, { n: 'Самовывоз у «Каширской»', v: 'бесплатно' }, ...(zone.value === 'mo' ? [post] : [])]
})
const bad = ref(false)
const ask = () => {
  bad.value = !/^\d{6}$/.test(zip.value)
  if (!bad.value) asked.value = zip.value
}
</script>

<template>
  <div class="pz-ship">
    <h2 class="pz-h4">Доставка</h2>
    <p>
      <template v-if="asked">Индекс {{ asked }}</template>
      <button v-else type="button" class="pz-link" @click="dialog = { kind: 'city' }">{{ city }}</button>
    </p>
    <ul class="pz-ship__rows">
      <li v-for="r in rows" :key="r.n"><span>{{ r.n }}</span><b>{{ r.v }}</b></li>
    </ul>
    <form class="pz-ship__zip" novalidate @submit.prevent="ask">
      <input v-model="zip" inputmode="numeric" maxlength="6" placeholder="Почтовый индекс" aria-label="Почтовый индекс" :aria-invalid="bad" />
      <button type="submit" class="pz-btn pz-btn--soft">Рассчитать</button>
    </form>
    <small v-if="bad" class="pz-err">В индексе 6 цифр</small>
  </div>
</template>
