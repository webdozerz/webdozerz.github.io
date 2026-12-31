<script lang="ts" setup>
// Поддон 3 × 2: куботейнеры — готовые рендеры в ортопроекции, место каждого считается по той же камере (45°, наклон 34°).
import { msBulk, msGood, msKg, msMoney, msPath, msPic, msPlural, msShelf } from '~/utils/22bee2'
import { msKey, useMedSoty } from '~/composables/useMedSoty'

const W = 16.4
const H = 12.7
const SLOTS = [
  [-4, 2],
  [0, 2],
  [-4, -2],
  [4, 2],
  [0, -2],
  [4, -2],
].map(([x, y]) => ({
  left: `${50 + (0.7071 * (x + y) * 100) / W}%`,
  bottom: `${((5.6 + 0.3954 * (y - x) + 1.7) * 100) / H}%`,
  zIndex: 10 + x - y,
}))

const { pallet, shown, started, take, add, sub } = useMedSoty()
const router = useRouter()

// Куботейнеры не меняют место, когда добавляют другой сорт: список догоняет заявку, а не строится заново
let uid = 0
const stack = ref<{ id: number; key: string; slot: number }[]>([])
const total = computed(() => shown.value.lines.reduce((n, l) => n + (l.good.honey ? l.qty : 0), 0))
const sync = () => {
  const need = Object.fromEntries(shown.value.lines.filter((l) => l.good.honey).map((l) => [l.key, l.qty]))
  const kept = stack.value.filter((s) => (need[s.key] ?? 0) > 0 && need[s.key]--)
  for (const key of Object.keys(need)) {
    while (need[key]-- > 0 && kept.length < SLOTS.length) {
      const slot = SLOTS.findIndex((_, i) => !kept.some((k) => k.slot === i))
      kept.push({ id: uid++, key, slot })
    }
  }
  stack.value = kept
}
sync()
watch(pallet, sync, { deep: true })

const goodOf = (key: string) => msGood(key.split(':')[0])!
const tareOf = (key: string) => goodOf(key).tares.find((t) => msKey(goodOf(key), t) === key)!
const put = (id: string) => {
  take()
  const g = msGood(id)!
  add(g, g.tares[0])
}
const drop = (key: string) => {
  take()
  sub(goodOf(key), tareOf(key))
}
const priceOf = (id: string) => msGood(id)!.tiers[shown.value.bulk ? 1 : 0][1]
const inUse = (id: string) => shown.value.lines.filter((l) => l.good.id === id).reduce((n, l) => n + l.qty, 0)
const go = () => {
  take()
  router.push(msPath('/zayavka'))
}
</script>

<template>
  <section class="ms-hero" aria-label="Соберите поддон">
    <div class="ms-hero__say">
      <h1>Мёд оптом с&nbsp;пасек Алтая</h1>
      <p>От 34 кг. Шесть куботейнеров любых сортов, и цена снижается на все сразу.</p>
    </div>

    <div class="ms-pallet" :style="{ aspectRatio: `${W} / ${H}` }">
      <img class="ms-pallet__base" src="/redesign/22bee-2/r/pallet.webp" alt="" width="1500" height="1024" />
      <TransitionGroup name="ms-drop">
        <button
          v-for="s in stack"
          :key="s.id"
          type="button"
          class="ms-pallet__tub"
          :class="{ 'is-small': tareOf(s.key).kg === 15 }"
          :style="SLOTS[s.slot]"
          :aria-label="`Убрать с поддона: ${goodOf(s.key).short}, ${tareOf(s.key).kg} кг`"
          @click="drop(s.key)"
        >
          <img :src="msPic(goodOf(s.key).id)" alt="" width="760" height="760" />
          <span class="ms-pallet__hit" />
        </button>
      </TransitionGroup>
    </div>

    <div class="ms-hero__sum" aria-live="polite">
      <p class="ms-hero__kg">{{ shown.approx ? '≈ ' : '' }}{{ msKg(shown.honeyKg) }}</p>
      <div class="ms-scale" :class="{ 'is-full': shown.bulk }"><i :style="{ transform: `scaleX(${Math.min(1, shown.honeyKg / msBulk)})` }" /></div>
      <p class="ms-hero__left">
        <template v-if="shown.bulk">Цена от 200 кг на все сорта.<br />Выгода {{ msMoney(shown.saved) }}</template>
        <template v-else>Ещё {{ msKg(shown.left) }}, и все сорта станут дешевле</template>
      </p>
      <p class="ms-hero__total">{{ shown.approx ? '≈ ' : '' }}{{ msMoney(shown.total) }}</p>
      <button type="button" class="ms-btn ms-btn--main" :disabled="!shown.lines.length" @click="go">Оформить заявку</button>
    </div>

    <div class="ms-shelf">
      <p class="ms-shelf__hint">
        {{ started ? '' : 'Это пример заказа. ' }}Нажмите на сорт, чтобы добавить, на куботейнер, чтобы убрать.<template v-if="total > 6"> Ещё {{ total - 6 }} {{ msPlural(total - 6, ['место', 'места', 'мест']) }} на следующем поддоне.</template>
      </p>
      <div class="ms-shelf__row">
        <button v-for="g in msShelf" :key="g.id" type="button" class="ms-sort" :class="{ on: inUse(g.id) }" @click="put(g.id)">
          <span class="ms-sort__pic" :class="{ 'is-comb': g.id === 'soty' }" :style="{ backgroundImage: `url(${msPic(g.id)})` }" />
          <span class="ms-sort__name">{{ g.short }}</span>
          <span class="ms-sort__price">{{ msMoney(priceOf(g.id)) }}/кг<s v-if="shown.bulk">{{ g.tiers[0][1] }}</s></span>
          <span v-if="inUse(g.id)" class="ms-sort__n">{{ inUse(g.id) }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
