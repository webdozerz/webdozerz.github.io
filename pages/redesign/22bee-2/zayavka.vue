<script lang="ts" setup>
import { msContacts, msGoodPath, msKg, msMoney, msPath, msPic, msPlural } from '~/utils/22bee2'
import { useMedSoty } from '~/composables/useMedSoty'
import MsIcon from '~/components/redesign/22bee-2/MsIcon.vue'
import MsQty from '~/components/redesign/22bee-2/MsQty.vue'
import MsPhone from '~/components/redesign/22bee/BzPhone.vue'

const { order, form, setQty, clear, text } = useMedSoty()
const err = ref('')
const done = ref(false)
const agree = ref(true)
const copied = ref(false)
// Банку без куботейнера мёда продают от двух
const jars = computed(() => order.value.lines.find((l) => l.good.id === 'banka')?.qty === 1 && !order.value.honeyKg)
const mailto = computed(() => `mailto:${msContacts.mail}?subject=${encodeURIComponent('Заявка на мёд оптом')}&body=${encodeURIComponent(text.value)}`)
const send = () => {
  err.value = jars.value
    ? 'Без куботейнера мёда продаём от 2 банок'
    : form.value.phone.replace(/\D/g, '').length !== 11
      ? 'Проверьте номер телефона'
      : !agree.value
        ? 'Без согласия мы не можем принять заявку'
        : ''
  done.value = !err.value
  if (done.value) window.scrollTo({ top: 0 })
}
const copy = async () => {
  try {
    await navigator.clipboard.writeText(text.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2500)
  } catch {
    err.value = 'Не получилось скопировать, выделите текст вручную'
  }
}
useSeoMeta({ title: 'Заявка на мёд оптом, «Мёд и Соты» | Концепт редизайна' })
</script>

<template>
  <div class="ms-wrap ms-page">
    <div v-if="done && order.lines.length" class="ms-thanks" role="status">
      <h1 class="ms-h2">Спасибо, заявка готова</h1>
      <p class="ms-lead">Это концепт, поэтому она никуда не ушла. На настоящем сайте хозяин получил бы такое сообщение:</p>
      <pre>{{ text }}</pre>
      <button type="button" class="ms-btn ms-btn--soft" @click="done = false">Вернуться к заявке</button>
    </div>

    <div v-else-if="!order.lines.length" class="ms-thanks">
      <h1 class="ms-h2">В заявке пока пусто</h1>
      <p class="ms-lead">Выберите сорта, вес и сумму посчитаем сразу.</p>
      <NuxtLink :to="{ path: msPath(), hash: '#med' }" class="ms-btn ms-btn--main">Сорта и цены</NuxtLink>
    </div>

    <template v-else>
      <h1 class="ms-h2">Заявка на мёд</h1>
      <div class="ms-order">
        <div>
          <ul class="ms-lines">
            <li v-for="l in order.lines" :key="l.key">
              <NuxtLink :to="msGoodPath(l.good.id)" class="ms-lines__pic"><img :src="msPic(l.good.id)" alt="" width="760" height="760" /></NuxtLink>
              <div class="ms-lines__name">
                <NuxtLink :to="msGoodPath(l.good.id)">{{ l.good.title }}</NuxtLink>
                <small>{{ l.tare.name }}, {{ msMoney(l.price) }}{{ l.good.unit === 'кг' ? ' за кг' : '' }}</small>
              </div>
              <MsQty :good="l.good" :tare="l.tare" />
              <p class="ms-lines__sum"><b>{{ msMoney(l.sum) }}</b><small>{{ msKg(l.kg) }}</small></p>
              <button type="button" class="ms-lines__x" :aria-label="`Убрать: ${l.good.short}`" @click="setQty(l.good, l.tare, 0)"><MsIcon name="close" /></button>
            </li>
          </ul>
          <p class="ms-lines__more">
            <NuxtLink :to="{ path: msPath(), hash: '#med' }" class="ms-link">Добавить сорт</NuxtLink>
            <button type="button" class="ms-link" @click="clear">Очистить</button>
          </p>
        </div>

        <form class="ms-form ms-order__form" novalidate @submit.prevent="send">
          <div class="ms-order__sum">
            <p><span>{{ order.lines.length }} {{ msPlural(order.lines.length, ['позиция', 'позиции', 'позиций']) }}, {{ order.approx ? '≈ ' : '' }}{{ msKg(order.kg) }}</span></p>
            <p class="ms-hero__total">{{ order.approx ? '≈ ' : '' }}{{ msMoney(order.total) }}</p>
            <template v-if="order.honeyKg">
              <div class="ms-scale" :class="{ 'is-full': order.bulk }"><i :style="{ transform: `scaleX(${Math.min(1, order.honeyKg / 200)})` }" /></div>
              <p>{{ order.bulk ? `Цена от 200 кг на все сорта. Выгода ${msMoney(order.saved)}` : `Ещё ${msKg(order.left)} мёда, и все сорта станут дешевле` }}</p>
            </template>
            <p>Доставку оплачиваете транспортной компании при получении.</p>
          </div>
          <label>Имя или организация<input v-model="form.name" type="text" autocomplete="organization" /></label>
          <label>Телефон<MsPhone v-model="form.phone" required /></label>
          <div class="ms-form__via">
            <span>Как с вами связаться</span>
            <div class="ms-seg" role="group" aria-label="Как с вами связаться">
              <button v-for="v in ['MAX', 'WhatsApp', 'Звонок']" :key="v" type="button" :class="{ on: form.via === v }" :aria-pressed="form.via === v" @click="form.via = v">{{ v }}</button>
            </div>
          </div>
          <label>Город доставки<input v-model="form.city" type="text" autocomplete="address-level2" /></label>
          <label>Комментарий<textarea v-model="form.comment" rows="2" /></label>
          <label class="ms-check"><input v-model="agree" type="checkbox" required /><span>Согласен на <NuxtLink :to="msPath('/policy')">обработку персональных данных</NuxtLink></span></label>
          <p v-if="err" class="ms-form__err" role="alert">{{ err }}</p>
          <button type="submit" class="ms-btn ms-btn--main">Отправить заявку</button>
          <p class="ms-order__alt">
            <a :href="mailto" class="ms-link">Отправить письмом</a>
            <button type="button" class="ms-link" @click="copy">{{ copied ? 'Скопировано' : 'Скопировать текст' }}</button>
          </p>
        </form>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
.ms {
  .ms-thanks {
    display: grid;
    gap: 24px;
    justify-items: start;
    max-width: 760px;
    padding: 40px 0;
    pre {
      width: 100%;
      padding: 28px 32px;
      border-radius: var(--ms-r);
      background: var(--ms-pale);
      font: inherit;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  }
  .ms-order {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 440px;
    gap: 56px;
    align-items: start;
    margin-top: 40px;
  }
  .ms-lines {
    li {
      display: grid;
      grid-template-columns: 104px minmax(0, 1fr) 156px 124px 44px;
      gap: 20px;
      align-items: center;
      padding: 16px 0;
      border-top: 1px solid var(--ms-line);
    }
    small {
      display: block;
      font-size: 14px;
      color: var(--ms-muted);
    }
  }
  .ms-lines__pic {
    border-radius: 16px;
    background: var(--ms-pale);
  }
  .ms-lines__name a {
    font-size: 19px;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
    &:hover {
      color: var(--ms-main);
    }
  }
  .ms-lines__sum {
    text-align: right;
    white-space: nowrap;
    b {
      font-size: 19px;
      font-weight: 500;
    }
  }
  .ms-lines__x {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--ms-muted);
    cursor: pointer;
    &:hover {
      color: var(--ms-ink);
    }
  }
  .ms-lines__more {
    display: flex;
    justify-content: space-between;
    padding-top: 20px;
    border-top: 1px solid var(--ms-line);
  }
  .ms-order__form {
    padding: 36px;
    border-radius: var(--ms-panel);
    background: var(--ms-pale);
    .ms-seg {
      background: #fff;
      button.on {
        background: var(--ms-pale);
      }
    }
  }
  .ms-order__sum {
    margin-bottom: 8px;
    color: var(--ms-muted);
    .ms-hero__total {
      margin: 0;
      padding: 4px 0 0;
      color: var(--ms-ink);
    }
    .ms-scale {
      margin: 18px 0 10px;
    }
    p + p {
      margin-top: 6px;
    }
  }
  .ms-order__alt {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 20px;
  }
  @media (max-width: 1199px) {
    .ms-order {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 768px) {
    .ms-order {
      gap: 32px;
      margin-top: 24px;
    }
    .ms-lines li {
      grid-template-columns: 76px minmax(0, 1fr) 44px;
      gap: 12px;
    }
    .ms-lines__name {
      grid-column: 2;
      grid-row: 1;
    }
    .ms-lines__x {
      grid-column: 3;
      grid-row: 1;
    }
    .ms-lines li .ms-qty {
      grid-column: 1 / 3;
      grid-row: 2;
      max-width: 170px;
    }
    .ms-lines__sum {
      grid-column: 2 / 4;
      grid-row: 2;
    }
    .ms-order__form {
      margin: 0 -8px;
      padding: 28px 20px;
    }
    .ms-thanks {
      padding: 20px 0;
      pre {
        padding: 20px;
      }
    }
  }
}
</style>
