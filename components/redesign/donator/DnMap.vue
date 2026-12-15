<script lang="ts" setup>
// Карта салона: место держит обёртка, iframe поверх — если блокировщик спрячет карту, остаются адрес и ссылка
import { dnContacts } from '~/utils/donator'
const ll = `${dnContacts.lon}%2C${dnContacts.lat}`
const src = `https://yandex.ru/map-widget/v1/?ll=${ll}&z=15&pt=${dnContacts.lon},${dnContacts.lat},pm2rdm`
const open = `https://yandex.ru/maps/?ll=${ll}&z=16&pt=${dnContacts.lon},${dnContacts.lat}`
</script>

<template>
  <div class="dn-map">
    <iframe :src="src" title="Донатор на карте" loading="lazy" />
    <a :href="open" target="_blank" rel="noopener" class="dn-map__pin">{{ dnContacts.short }} · открыть в Яндекс Картах</a>
  </div>
</template>
