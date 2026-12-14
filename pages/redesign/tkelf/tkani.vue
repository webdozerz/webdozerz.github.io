<script lang="ts" setup>
import { efPath, efTel } from '~/utils/tkelf'

useSeoMeta({ title: 'Ткани — Торговая Компания «Эльф» | Концепт редизайна' })
// Страница оригинала «Ткани» (в меню — картинка «Ткани», в адресе kak_vybrat): продажа тканей со склада в Иваново
const phones = [
  { n: '+7 (910) 988-40-00' },
  { n: '+7 (4932) 59-15-97' },
  { n: '+7 (499) 709-75-41', ext: '285', note: 'доб. 285 или 286' },
]
</script>

<template>
  <div class="ef-wrap">
    <nav class="ef-crumbs" aria-label="Навигация">
      <NuxtLink :to="efPath()">Главная</NuxtLink><span>Ткани</span>
    </nav>
    <header class="ef-phead">
      <h1>Ткани</h1>
      <p>Хлопчатобумажные ткани импортного производства — бязь, поплин, твил-сатин.</p>
    </header>
    <div class="ef-split">
      <div class="ef-prose">
        <p>Все ткани прошли легальную таможенную очистку, имеются ГТД и декларации о соответствии. У вас никогда не возникнет проблем с входящим НДС.</p>
        <p>Рисунки во всех коллекциях эксклюзивные, созданы в дизайн-студиях, специализирующихся на декорировании постельных принадлежностей.</p>
        <h2>Продавец</h2>
        <p>ООО «Нежный сон», ИНН 7713406743.</p>
        <p>Адрес склада: г. Иваново, ул. Сосновая, 20, ярмарка «Текстиль-профи», склад С-1143.</p>
      </div>
      <aside class="ef-aside">
        <div class="ef-mgr">
          <p class="ef-mgr__title">Вопросы о тканях</p>
          <a v-for="p in phones" :key="p.n" :href="efTel(p.n, p.ext)" class="ef-tkani__tel">{{ p.n }}<small v-if="p.note">{{ p.note }}</small></a>
          <p class="ef-mgr__who">Будем рады прочитать ваши письма</p>
          <a href="mailto:torg@tkelf.ru?subject=%D0%A2%D0%BA%D0%B0%D0%BD%D0%B8" class="ef-btn ef-btn--main ef-tkani__mail">torg@tkelf.ru</a>
        </div>
      </aside>
    </div>
  </div>
</template>

<style lang="scss">
.ef {
  .ef-tkani__tel {
    display: block;
    margin-top: 10px;
    font-size: 19px;
    font-weight: 500;
    text-decoration: none;
    small {
      display: block;
      font-size: 13px;
      font-weight: 400;
      color: var(--ef-muted);
    }
    &:hover {
      color: var(--ef-blue);
    }
  }
  .ef-mgr .ef-mgr__who {
    margin-top: 20px;
  }
  .ef-tkani__mail {
    width: 100%;
    margin-top: 10px;
  }
}
</style>
