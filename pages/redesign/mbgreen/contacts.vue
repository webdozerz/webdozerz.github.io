<script lang="ts" setup>
import { mgContacts, mgPath, mgTel } from '~/utils/mbgreen'
import { useMgUi } from '~/composables/useMbgreen'

useSeoMeta({ title: 'Контакты — Green Mebel | Концепт редизайна' })
const ui = useMgUi()
// Точки — по адресам из OpenStreetMap, карта Яндекса с меткой
const places = [
  { id: 'store', n: 'Склад и самовывоз', addr: mgContacts.store, note: mgContacts.pickupHours, ll: [37.688083, 55.781083] },
  { id: 'office', n: 'Офис и шоу-рум', addr: mgContacts.office, note: `${mgContacts.officeNote}. ${mgContacts.hours}`, ll: [37.609633, 55.796496] },
]
const cur = ref('store')
const place = computed(() => places.find((p) => p.id === cur.value)!)
const map = computed(() => `https://yandex.ru/map-widget/v1/?ll=${place.value.ll.join('%2C')}&z=15&pt=${place.value.ll.join('%2C')}%2Cpm2gnm`)
const mapLink = computed(() => `https://yandex.ru/maps/?ll=${place.value.ll.join('%2C')}&z=16&pt=${place.value.ll.join('%2C')}`)
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Контакты</span>
    </nav>
    <div class="mg-page__head">
      <h1>Контакты</h1>
      <p>{{ mgContacts.online }}. Звоните или закажите звонок — перезвоним в рабочее время.</p>
    </div>
    <div class="mg-contacts">
      <div class="mg-contacts__info">
        <div class="mg-contacts__tels">
          <a v-for="p in mgContacts.phones" :key="p" :href="mgTel(p)">{{ p }}</a>
          <a :href="`mailto:${mgContacts.email}`" class="mg-contacts__mail">{{ mgContacts.email }}</a>
          <button type="button" class="mg-btn mg-btn--main" @click="ui.call.value = 'call'">Заказать звонок</button>
        </div>
        <div class="mg-seg" role="tablist" aria-label="Адрес">
          <button v-for="p in places" :key="p.id" type="button" role="tab" :aria-selected="cur === p.id" :class="{ 'is-on': cur === p.id }" @click="cur = p.id">{{ p.n }}</button>
        </div>
        <div v-for="p in places" :key="p.id" class="mg-contacts__place" :class="{ 'is-on': cur === p.id }">
          <h2>{{ p.n }}</h2>
          <p>{{ p.addr }}</p>
          <small>{{ p.note }}</small>
        </div>
        <p class="mg-contacts__legal">{{ mgContacts.legal }}</p>
      </div>
      <div class="mg-map">
        <div>
          <p>{{ place.addr }}</p>
          <a :href="mapLink" target="_blank" rel="noopener" class="mg-link">Открыть в Яндекс Картах</a>
        </div>
        <iframe :key="cur" :src="map" :title="`Карта: ${place.n}`" loading="lazy" />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.mg {
  .mg-contacts {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.3fr);
    gap: 40px;
    align-items: stretch;
    &__info {
      display: grid;
      gap: 24px;
      align-content: start;
    }
    &__tels {
      display: grid;
      gap: 6px;
      justify-items: start;
      a {
        font-size: 26px;
        font-weight: 500;
        &:hover {
          color: var(--mg-green);
        }
      }
      .mg-btn {
        margin-top: 12px;
      }
    }
    &__mail {
      font-size: 18px !important;
      color: var(--mg-green);
    }
    &__place {
      display: none;
      gap: 6px;
      &.is-on {
        display: grid;
      }
      h2 {
        font-size: 22px;
      }
      small {
        color: var(--mg-muted);
        font-size: 14px;
      }
    }
    &__legal {
      font-size: 13px;
      color: var(--mg-muted);
    }
    .mg-map {
      min-height: 440px;
    }
  }
  @media (max-width: 989px) {
    .mg-contacts {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 576px) {
    .mg-contacts .mg-seg {
      width: 100%;
      button {
        flex: 1;
        padding: 9px 8px;
        font-size: 14px;
      }
    }
    .mg-contacts__tels a {
      font-size: 22px;
    }
  }
}
</style>
