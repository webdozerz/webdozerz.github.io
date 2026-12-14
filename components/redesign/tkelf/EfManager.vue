<script lang="ts" setup>
import { efManager, efMail, efTel, efWh } from '~/utils/tkelf'
import EfIcon from '~/components/redesign/tkelf/EfIcon.vue'

// Заказ у оригинала — звонком или письмом менеджеру. Здесь — менеджер выбранного склада, письмо с готовой темой.
const props = defineProps<{ wh: string; subject: string }>()
const list = computed(() => efManager(props.wh))
const copied = ref('')
const copy = async (email: string) => {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = email
    setTimeout(() => (copied.value = ''), 1800)
  } catch {
    /* без доступа к буферу — адрес виден в строке */
  }
}
</script>

<template>
  <div class="ef-mgr">
    <p class="ef-mgr__title">Менеджер склада «{{ efWh(wh).n }}»</p>
    <div v-for="m in list" :key="m.email" class="ef-mgr__row">
      <p class="ef-mgr__who">{{ m.title }}</p>
      <p class="ef-mgr__line">
        <span>{{ m.phone }}<template v-if="m.note">, {{ m.note }}</template></span>
        <span class="ef-mgr__mail">
          {{ m.email }}
          <button type="button" :aria-label="`Скопировать ${m.email}`" @click="copy(m.email)"><EfIcon :name="copied === m.email ? 'check' : 'copy'" /></button>
        </span>
      </p>
      <div class="ef-mgr__btns">
        <a :href="efTel(m.phone, m.ext)" class="ef-btn ef-btn--main"><EfIcon name="phone" />Позвонить</a>
        <a :href="efMail(m.email, props.subject)" class="ef-btn ef-btn--line"><EfIcon name="mail" />Написать</a>
      </div>
    </div>
  </div>
</template>
