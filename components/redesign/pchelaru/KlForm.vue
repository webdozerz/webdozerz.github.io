<script lang="ts" setup>
// Формы с полями оригинала (klForms), отправка — демо: показываем письмо, которое получил бы пчеловод
import { klForms, klPath } from '~/utils/pchelaru'
import KlPhone from './KlPhone.vue'

const props = withDefaults(defineProps<{ form: string; btn: string; subject?: string; preset?: Record<string, string>; moderated?: boolean }>(), {
  subject: '',
  preset: () => ({}),
  moderated: false,
})
const emit = defineEmits<{ sent: [] }>()
const fields = computed(() => klForms[props.form])
const f = reactive<Record<string, string>>({})
const err = ref<Record<string, string>>({})
const done = ref('')
const root = ref<HTMLElement | null>(null)
watch(
  () => props.form,
  () => {
    for (const x of fields.value) f[x.k] = f[x.k] ?? props.preset[x.k] ?? ''
  },
  { immediate: true },
)
const send = () => {
  const e: Record<string, string> = {}
  for (const x of fields.value) {
    const v = (f[x.k] ?? '').trim()
    if (x.t === 'tel' && x.r && v.replace(/\D/g, '').length !== 11) e[x.k] = 'Проверьте номер телефона'
    else if (x.t === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) e[x.k] = 'Проверьте адрес почты'
    else if (x.t === 'number' && !/^[1-9]\d*$/.test(v)) e[x.k] = 'Укажите число'
    else if (x.r && !v) e[x.k] = 'Заполните это поле'
  }
  err.value = e
  if (Object.keys(e).length) {
    nextTick(() => root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    return
  }
  done.value = [props.subject, ...fields.value.filter((x) => (f[x.k] ?? '').trim()).map((x) => `${x.n}: ${f[x.k].trim()}`)].filter(Boolean).join('\n')
  emit('sent')
}
</script>

<template>
  <form ref="root" class="kl-form" novalidate @submit.prevent="send">
    <div v-if="done" class="kl-form__done" role="status">
      <b>Это концепт, сообщение никуда не ушло</b>
      <p>{{ moderated ? 'На настоящем сайте оно появилось бы после проверки. Дмитрий Анатольевич увидел бы такой текст:' : 'На настоящем сайте Дмитрий Анатольевич получил бы такое письмо:' }}</p>
      <pre>{{ done }}</pre>
      <button type="button" class="kl-btn kl-btn--soft" @click="done = ''">Вернуться к форме</button>
    </div>
    <template v-else>
      <label v-for="x in fields" :key="x.k">
        <span>{{ x.n }}<template v-if="!x.r">, необязательно</template></span>
        <KlPhone v-if="x.t === 'tel'" v-model="f[x.k]" :aria-invalid="!!err[x.k]" />
        <textarea v-else-if="x.t === 'area'" v-model="f[x.k]" rows="3" :aria-invalid="!!err[x.k]" />
        <input v-else v-model="f[x.k]" :type="x.t === 'email' ? 'email' : 'text'" :inputmode="x.t === 'number' ? 'numeric' : undefined" :aria-invalid="!!err[x.k]" />
        <em v-if="err[x.k]" role="alert">{{ err[x.k] }}</em>
      </label>
      <button type="submit" class="kl-btn kl-btn--main">{{ btn }}</button>
      <p class="kl-form__note">
        Отправляя форму, вы даёте <NuxtLink :to="klPath('/policy')">согласие на обработку персональных данных</NuxtLink>.
      </p>
    </template>
  </form>
</template>
