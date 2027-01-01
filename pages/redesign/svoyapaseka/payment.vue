<script lang="ts" setup>
useSeoMeta({ title: 'Оплата | Пасека Здоровья Букиных, концепт' })
const ways = [
  { h: 'Наличными курьеру', p: 'Сначала проверьте, всё ли в заказе на месте. Если нужна сдача с крупной купюры, предупредите нас заранее.' },
  { h: 'Банковской картой', p: 'Visa, Mastercard, Maestro, Мир. После подтверждения заказа менеджер объяснит, как это сделать.' },
  { h: 'По счёту', p: 'Выставим счёт после подтверждения заказа. Оплатить его нужно в течение 5 рабочих дней, иначе заказ не собирается и не отгружается.' },
  { h: 'Через Сбербанк', p: 'Оплатите счёт или переведите деньги на карту в любом отделении. После перевода сообщите нам, так мы быстрее доставим заказ.' },
]
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head"><h1 class="pz-h1">Оплата</h1><p class="pz-lead">Работаем с физическими и юридическими лицами. Заказы по России отгружаем после предоплаты, в кредит товары не отпускаем.</p></header>
    <div class="pz-ways"><section v-for="w in ways" :key="w.h"><h2 class="pz-h3">{{ w.h }}</h2><p>{{ w.p }}</p></section></div>
    <p class="pz-sec">Остались вопросы по оплате? Позвоните <a :href="pzContacts.tel" class="pz-link">{{ pzContacts.phone }}</a> или напишите на <a :href="`mailto:${pzContacts.mail}`" class="pz-link">{{ pzContacts.mail }}</a>.</p>
  </div>
</template>

<style lang="scss">
.pz .pz-ways {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px 80px;
  p {
    max-width: 52ch;
    margin-top: 12px;
  }
}
@media (max-width: 768px) {
  .pz .pz-ways {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
}
</style>
