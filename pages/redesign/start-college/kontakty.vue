<script lang="ts" setup>
import { stcContacts, stcTel } from '~/utils/startCollege'
import ScForm from '~/components/redesign/start-college/ScForm.vue'
useSeoMeta({ title: 'Контакты — СтАрт-Колледж | Концепт редизайна' })
const map = (a: string) => `https://yandex.ru/maps/?text=${encodeURIComponent(a)}`
</script>

<template>
  <div class="stc-wrap stc-page">
    <h1 class="stc-h1">Контакты</h1>
    <div class="stc-cont">
      <section class="stc-panel">
        <h2 class="stc-h2">Приемная комиссия</h2>
        <p>{{ stcContacts.priemAddress }}<br />{{ stcContacts.priemHours }}</p>
        <p>
          <a :href="stcTel(stcContacts.phone)">{{ stcContacts.phone }}</a><br />
          <a :href="stcTel(stcContacts.phone2)">{{ stcContacts.phone2 }}</a><br />
          <a :href="`mailto:${stcContacts.priem}`">{{ stcContacts.priem }}</a>
        </p>
        <a :href="map('Томск, переулок Школьный, 21')" target="_blank" rel="noopener" class="stc-link">Открыть на карте</a>
      </section>
      <section class="stc-panel">
        <h2 class="stc-h2">Колледж</h2>
        <p>634034, {{ stcContacts.studyAddress }}<br />{{ stcContacts.officeHours }}</p>
        <p>
          <a :href="stcTel(stcContacts.phone)">{{ stcContacts.phone }}</a><br />
          <a :href="`mailto:${stcContacts.email}`">{{ stcContacts.email }}</a>
        </p>
        <a :href="map('Томск, проспект Кирова, 5 строение 4')" target="_blank" rel="noopener" class="stc-link">Открыть на карте</a>
      </section>
    </div>
    <section class="stc-sec stc-cont__ask">
      <div>
        <h2 class="stc-h2">Остались вопросы?</h2>
        <p>Оставляйте свой телефон, мы вам перезвоним. Ещё нам можно написать во <a :href="stcContacts.vk" target="_blank" rel="noopener" class="stc-link">ВКонтакте</a> и <a :href="stcContacts.tg" target="_blank" rel="noopener" class="stc-link">Telegram</a>.</p>
      </div>
      <ScForm />
    </section>
    <section class="stc-sec">
      <h2 class="stc-h2 stc-cont__req">Реквизиты</h2>
      <dl class="stc-rows">
        <div><dt>Организация</dt><dd>АНО СПО «СтАрт-Колледж»</dd></div>
        <div><dt>ИНН</dt><dd>7000026139</dd></div>
        <div><dt>КПП</dt><dd>700001001</dd></div>
        <div><dt>ОГРН</dt><dd>1257000003314</dd></div>
        <div><dt>Юридический адрес</dt><dd>634034, г. Томск, пр-кт Кирова, д. 5 стр. 4, помещ. 117</dd></div>
      </dl>
    </section>
  </div>
</template>

<style lang="scss">
.stc {
  .stc-cont {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    margin-top: 40px;

    p {
      margin: 20px 0;
      font-size: 19px;
    }

    &__ask {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
      gap: 28px 80px;

      > div > p {
        margin-top: 16px;
      }
    }

    &__req {
      margin-bottom: 28px;
    }
  }
}

@media (max-width: 989px) {
  .stc {
    .stc-cont,
    .stc-cont__ask {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
</style>
