<script lang="ts" setup>
import PzShip from '~/components/redesign/svoyapaseka/PzShip.vue'

useSeoMeta({ title: 'Доставка | Пасека Здоровья Букиных, концепт' })
const { total } = usePz()
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Доставка</h1><p class="pz-lead">По Москве привозим каждый день с 10:00 до 20:00, на следующий день после заказа. Можно и срочно, день в день.</p></header>
    <div class="pz-two">
      <div class="pz-prose pz-prose--top">
        <h2>Курьером по Москве и области</h2>
        <dl class="pz-facts">
          <div><dt>Заказ от 3 000 ₽</dt><dd>бесплатно</dd></div>
          <div><dt>1 001–2 999 ₽</dt><dd>250 ₽</dd></div>
          <div><dt>До 1 000 ₽</dt><dd>300 ₽</dd></div>
          <div><dt>До 5 км от МКАД</dt><dd>300 ₽</dd></div>
          <div><dt>5–10 км от МКАД</dt><dd>350 ₽</dd></div>
          <div><dt>10–15 км от МКАД</dt><dd>400 ₽</dd></div>
        </dl>
        <p>Минимальная сумма заказа 500 ₽. Сразу после заказа свяжемся с вами и согласуем удобное время. Оплата наличными курьеру при получении.</p>
        <h2>Самовывоз</h2>
        <p>2-й Котляковский пер., д. 1, стр. 34. С понедельника по субботу с 11:00 до 20:00, воскресенье выходной. Обязательно позвоните заранее и уточните наличие: <a :href="pzContacts.tel" class="pz-link">{{ pzContacts.phone }}</a>. Самовывозом отдаём мёд и продукты пчеловодства. <NuxtLink :to="pzPath('/contacts')" class="pz-link">Как пройти</NuxtLink></p>
        <h2>По России и СНГ</h2>
        <ul>
          <li>Почта России: от 2 до 14 дней, от 200 до 900 ₽</li>
          <li>Постаматы PickPoint: от 1 до 7 дней, от 200 до 900 ₽</li>
          <li>СДЭК, «Энергия», «Деловые линии», ЖелДорЭкспедиция, ПЭК: срок и цену считает компания</li>
        </ul>
        <h2>Нативное маточное молочко</h2>
        <p>Почтой и постаматами не доставляем. Отправляем в замороженном виде авиапересылкой, от 5 курсов бесплатно.</p>
        <h2>Товары для пчеловодов</h2>
        <p>Стоимость считаем после оформления заказа, она зависит от веса и адреса. Можно отправить транспортной компанией или Почтой России. Самовывоза для этих товаров нет.</p>
      </div>
      <ClientOnly><div class="pz-panel"><PzShip :sum="total || 1500" /><p class="pz-muted pz-shipnote">{{ total ? 'Для товаров в вашей корзине' : 'Для заказа на 1 500 ₽' }}</p></div></ClientOnly>
    </div>
  </div>
</template>

<style lang="scss">
.pz .pz-prose--top > h2:first-child {
  margin-top: 0;
}
.pz .pz-prose .pz-facts {
  margin-top: 16px;
  > div {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 24px;
    padding: 9px 0;
  }
  dt {
    color: var(--pz-muted);
  }
}
.pz .pz-shipnote {
  margin-top: 14px;
}
</style>
