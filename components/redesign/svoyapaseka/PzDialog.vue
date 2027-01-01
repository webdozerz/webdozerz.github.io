<script lang="ts" setup>
import PzIcon from './PzIcon.vue'
import PzForm from './PzForm.vue'
import PzBuy from './PzBuy.vue'

const { dialog, city, setCity } = usePz()
const el = ref<HTMLDialogElement | null>(null)
const q = ref('')
const p = computed(() => (dialog.value && 'id' in dialog.value ? pzProduct(dialog.value.id) : undefined))
const opt = computed(() => (dialog.value && 'i' in dialog.value ? p.value?.v[dialog.value.i]?.n : ''))
const list = computed(() => pzCities.filter((c) => c.toLowerCase().includes(q.value.trim().toLowerCase())))
const title = computed(() => ({ city: 'Ваш город', quick: p.value?.n ?? '', ask: 'Купить под заказ', one: 'Купить в один клик' })[dialog.value?.kind ?? 'city'])
watch(dialog, (d) => {
  q.value = ''
  nextTick(() => (d ? !el.value?.open && el.value?.showModal() : el.value?.open && el.value.close()))
})
const close = () => (dialog.value = null)
const pick = (c: string) => {
  setCity(c)
  close()
}
const name = { k: 'name', l: 'Ваше имя', req: true }
const tel = { k: 'tel', l: 'Телефон', t: 'tel' as const, req: true }
const one = [name, tel, { k: 'note', l: 'Комментарий', t: 'area' as const }]
const ask = [
  { k: 'n', l: 'Количество', t: 'number' as const }, { ...name, l: 'Имя' }, { k: 'last', l: 'Фамилия' },
  { k: 'mail', l: 'E-mail', t: 'email' as const, req: true }, tel, { k: 'note', l: 'Комментарий', t: 'area' as const },
]
</script>

<template>
  <dialog ref="el" class="pz-dialog" :class="{ 'pz-dialog--wide': dialog?.kind === 'quick' }" :aria-label="title" @close="close" @click.self="close">
    <div v-if="dialog" class="pz-dialog__in">
      <header><h2 class="pz-h3">{{ title }}</h2><button type="button" class="pz-round" aria-label="Закрыть" @click="close"><PzIcon name="close" /></button></header>
      <template v-if="dialog.kind === 'city'">
        <input v-model="q" class="pz-input" type="search" placeholder="Найти город" aria-label="Найти город" />
        <div class="pz-cities">
          <button v-for="c in list" :key="c" type="button" :class="{ on: c === city }" @click="pick(c)">{{ c }}</button>
          <p v-if="!list.length" class="pz-muted">Такого города в списке нет. Отправим Почтой России или транспортной компанией, позвоните нам.</p>
        </div>
      </template>
      <div v-else-if="dialog.kind === 'quick' && p" class="pz-quick">
        <span class="pz-quick__pic" :class="{ 'is-cut': pzCut(p.id) }"><img :src="pzPhoto(p)" :alt="p.n" width="720" height="720" /></span>
        <div>
          <p>{{ p.text }}</p>
          <PzBuy :p="p" />
          <NuxtLink :to="pzPath(`/product/${p.id}`)" class="pz-link" @click="close">Открыть страницу товара</NuxtLink>
        </div>
      </div>
      <template v-else>
        <p v-if="p" class="pz-dialog__what">{{ p.n }}<template v-if="opt">, {{ opt }}</template></p>
        <PzForm v-if="dialog.kind === 'ask'" key="ask" :fields="ask" button="Отправить" done="Заявка принята." note="Ссылка на оплату действует 24 часа." />
        <PzForm v-else key="one" :fields="one" button="Заказать" done="Спасибо, перезвоним и уточним заказ." />
      </template>
    </div>
  </dialog>
</template>
