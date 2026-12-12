<script lang="ts" setup>
import { rlContacts, rlPath, rlTel } from '~/utils/magazinribi'
import RlIcon from '~/components/redesign/magazinribi/RlIcon.vue'

useSeoMeta({ title: 'Контакты — Рыбная Лавка | Концепт редизайна' })
const c = rlContacts
const ll = `${c.map.lon},${c.map.lat}`
const mapSrc = `https://yandex.ru/map-widget/v1/?ll=${ll}&z=15&pt=${ll},pm2blm`
const mapLink = `https://yandex.ru/maps/?ll=${ll}&z=16&pt=${ll},pm2blm`
</script>

<template>
  <div class="rl-wrap rl-contacts">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span><span aria-current="page">Контакты</span>
    </nav>
    <h1 class="rl-title">Контакты</h1>

    <div class="rl-contacts__layout">
      <div class="rl-contacts__cards">
        <div class="rl-contacts__card">
          <div>
            <h2>Телефоны</h2>
            <a v-for="p in c.phones" :key="p" :href="rlTel(p)" class="rl-contacts__tel">{{ p }}</a>
            <p>{{ c.hours }}. Заявки на сайте принимаем круглосуточно.</p>
          </div>
        </div>
        <div class="rl-contacts__card">
          <div>
            <h2>Почта</h2>
            <a :href="`mailto:${c.mail}`">{{ c.mail }}</a>
          </div>
        </div>
        <div class="rl-contacts__card">
          <div>
            <h2>Адрес магазина</h2>
            <p>{{ c.address }}</p>
          </div>
        </div>
        <div class="rl-contacts__card rl-contacts__legal">
          <div>
            <h2>Реквизиты</h2>
            <dl>
              <div><dt>Продавец</dt><dd>{{ c.legal.n }}</dd></div>
              <div><dt>ОГРН</dt><dd>{{ c.legal.ogrn }}</dd></div>
              <div><dt>ИНН</dt><dd>{{ c.legal.inn }}</dd></div>
              <div><dt>КПП</dt><dd>{{ c.legal.kpp }}</dd></div>
              <div><dt>Юридический адрес</dt><dd>{{ c.legal.address }}</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <div class="rl-map">
        <div class="rl-map__ph">
          <RlIcon name="pin" />
          <span>Булатниковская, 14 · м. «Аннино»</span>
        </div>
        <iframe :src="mapSrc" title="Рыбная Лавка на карте" loading="lazy" />
        <a :href="mapLink" target="_blank" rel="noopener" class="rl-map__link">Открыть в Яндекс Картах</a>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.rl .rl-contacts {
  &__layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: 28px;
    margin-top: 24px;
  }
  &__cards {
    display: grid;
    gap: 12px;
    align-content: start;
  }
  &__card {
    display: flex;
    gap: 14px;
    padding: 18px;
    border-radius: var(--rl-r);
    background: var(--rl-ice);
    h2 {
      font-size: 16px;
      margin-bottom: 10px;
    }
    a {
      display: block;
      text-decoration: none;
      font-weight: 500;
    }
    p {
      color: var(--rl-muted);
      font-size: 14px;
    }
  }
  &__tel {
    font-size: 19px;
    font-weight: 600 !important;
  }
  &__legal dl {
    display: grid;
    gap: 4px;
    margin: 0;
    font-size: 14px;
    div {
      display: grid;
      grid-template-columns: 140px minmax(0, 1fr);
      gap: 8px;
    }
    dt {
      color: var(--rl-muted);
    }
    dd {
      margin: 0;
    }
  }
}
.rl .rl-map {
  position: relative;
  min-height: 420px;
  border-radius: 20px;
  overflow: hidden;
  background: var(--rl-ice);
  &__ph {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 8px;
    color: var(--rl-navy);
    font-weight: 500;
    .rl-icon {
      width: 36px;
      height: 36px;
    }
  }
  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
  &__link {
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding: 8px 12px;
    border-radius: 12px;
    background: #fff;
    color: var(--rl-navy);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    box-shadow: 0 4px 14px rgba(21, 29, 104, 0.18);
  }
}
@media (max-width: 989px) {
  .rl .rl-contacts__layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .rl .rl-map {
    min-height: 320px;
  }
}
@media (max-width: 576px) {
  .rl .rl-contacts__legal dl div {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
}
</style>
