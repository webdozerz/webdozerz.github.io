<script lang="ts" setup>
import { mgPath } from '~/utils/mbgreen'
import { useMgUi } from '~/composables/useMbgreen'

useSeoMeta({ title: 'Мебель из массива в рассрочку на 6 месяцев — Green Mebel | Концепт редизайна' })
const ui = useMgUi()
</script>

<template>
  <div class="mg-page mg-wrap">
    <nav class="mg-crumbs" aria-label="Навигация">
      <NuxtLink :to="mgPath()">Главная</NuxtLink>
      <span>Рассрочка на 6 месяцев</span>
    </nav>
    <div class="mg-page__head">
      <h1>Мебель из массива в рассрочку на 6 месяцев</h1>
      <p>
        Мебель, матрасы и текстиль с нашего сайта можно купить в рассрочку на 6 месяцев — кредит без переплаты. Рассмотрение заявки и одобрение банка занимает от 2 минут,
        всё онлайн, никуда ехать не нужно.
      </p>
    </div>
    <div class="mg-facts">
      <div class="mg-fact">
        <b>0 ₽</b>
        <p>Без первоначального взноса</p>
      </div>
      <div class="mg-fact">
        <b>0 %</b>
        <p>Без переплаты на срок 6 месяцев</p>
      </div>
      <div class="mg-fact">
        <b>3–300 тыс. ₽</b>
        <p>Сумма рассрочки</p>
      </div>
    </div>
    <div class="mg-prose mg-credit-page">
      <h2>Требования к заёмщику</h2>
      <ul class="mg-prose__list">
        <li>Гражданство РФ</li>
        <li>Регистрация (постоянная или временная) на территории РФ</li>
        <li>Возраст от 21 до 70 лет</li>
        <li>Банковская карта Сбербанка, подключённая к «Мобильному банку» и СберБанк Онлайн</li>
      </ul>
      <h2>Как оформить рассрочку</h2>
      <p>
        <b>На сайте.</b> Добавьте товары в корзину и оформите заказ, в комментарии напишите, что хотите рассрочку. Менеджер свяжется с вами, уточнит заказ и поможет
        оформить рассрочку.
      </p>
      <p><b>По телефону.</b> Закажите звонок и скажите менеджеру, что хотите оформить рассрочку, — он поможет сделать заказ по телефону.</p>
      <p>
        Рассрочку предоставляет сервис «Покупай со Сбером». Подробные условия — на
        <a href="https://www.pokupay.ru/credit_terms" target="_blank" rel="noopener">pokupay.ru</a>. При оформлении рассрочки скидки и промокоды для акций не применяются.
      </p>
      <div class="mg-credit-page__btns">
        <NuxtLink :to="mgPath('/catalog/krovati')" class="mg-btn mg-btn--main">Выбрать в каталоге</NuxtLink>
        <button type="button" class="mg-btn mg-btn--line" @click="ui.call.value = 'call'">Заказать звонок</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.mg .mg-credit-page {
  margin-top: 48px;
  &__btns {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-top: 16px;
  }
}
</style>
