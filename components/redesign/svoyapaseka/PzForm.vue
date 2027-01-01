<script lang="ts" setup>
import PzPhone from './PzPhone.vue'

interface PzField {
  k: string
  l: string
  t?: 'text' | 'email' | 'tel' | 'password' | 'area' | 'select' | 'file' | 'number' | 'stars'
  req?: boolean
  opts?: string[]
  hint?: string
}
const props = defineProps<{ fields: PzField[]; button: string; done: string; note?: string }>()
const emit = defineEmits<{ sent: [Record<string, string>] }>()
const uid = useId()
const val = reactive<Record<string, string>>(Object.fromEntries(props.fields.map((f) => [f.k, f.opts?.[0] ?? (f.t === 'stars' ? '5' : f.t === 'number' ? '1' : '')])))
const err = ref<string[]>([])
const sent = ref(false)
const root = ref<HTMLElement | null>(null)

const bad = (f: PzField) => {
  const v = val[f.k]?.trim() ?? ''
  if (f.t === 'tel') return f.req || v ? v.replace(/\D/g, '').length !== 11 : false
  if (f.t === 'email' && v) return !/^\S+@\S+\.\S+$/.test(v)
  return !!f.req && !v
}
const submit = () => {
  err.value = props.fields.filter(bad).map((f) => f.k)
  if (err.value.length) {
    nextTick(() => root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    return
  }
  sent.value = true
  emit('sent', { ...val })
}
const msg = (f: PzField) => (f.t === 'tel' ? 'Нужны 10 цифр номера' : f.t === 'email' ? 'Проверьте адрес почты' : 'Заполните поле')
</script>

<template>
  <div ref="root" class="pz-formbox">
    <p v-if="sent" class="pz-done" role="status"><b>{{ done }}</b> Это демо: данные никуда не отправлены.</p>
    <form v-else class="pz-form" novalidate @submit.prevent="submit">
      <div v-for="f in fields" :key="f.k" class="pz-field" :class="{ 'is-bad': err.includes(f.k) }">
        <label :for="`${uid}-${f.k}`">{{ f.l }}<i v-if="!f.req && f.t !== 'stars' && f.t !== 'select' && f.t !== 'number'">необязательно</i></label>
        <PzPhone v-if="f.t === 'tel'" :id="`${uid}-${f.k}`" v-model="val[f.k]" :aria-invalid="err.includes(f.k)" />
        <textarea v-else-if="f.t === 'area'" :id="`${uid}-${f.k}`" v-model="val[f.k]" rows="4" :aria-invalid="err.includes(f.k)" />
        <select v-else-if="f.t === 'select'" :id="`${uid}-${f.k}`" v-model="val[f.k]">
          <option v-for="o in f.opts" :key="o">{{ o }}</option>
        </select>
        <span v-else-if="f.t === 'stars'" :id="`${uid}-${f.k}`" class="pz-stars" role="radiogroup" :aria-label="f.l">
          <button v-for="i in 5" :key="i" type="button" role="radio" :aria-checked="+val[f.k] === i" :aria-label="`${i} из 5`" :class="{ on: i <= +val[f.k] }" @click="val[f.k] = String(i)">★</button>
        </span>
        <input v-else-if="f.t === 'file'" :id="`${uid}-${f.k}`" type="file" accept="image/*" />
        <input v-else :id="`${uid}-${f.k}`" v-model="val[f.k]" :type="f.t ?? 'text'" :min="f.t === 'number' ? 1 : undefined" :autocomplete="f.t === 'password' ? 'off' : undefined" :aria-invalid="err.includes(f.k)" />
        <small v-if="err.includes(f.k)">{{ msg(f) }}</small>
      </div>
      <div class="pz-form__end">
        <button type="submit" class="pz-btn pz-btn--main">{{ button }}</button>
        <p>Нажимая кнопку, вы соглашаетесь на <NuxtLink :to="pzPath('/legal')" class="pz-link">обработку персональных данных</NuxtLink>. {{ note }}</p>
      </div>
    </form>
  </div>
</template>
