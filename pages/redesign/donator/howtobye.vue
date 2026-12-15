<script lang="ts" setup>
// «С чего начать?» — порядок заказа их словами, выезд конструктора по зонам, оплата по договору
import { dnContacts, dnMail, dnPath, dnPay, dnSteps, dnTel, dnZones } from '~/utils/donator'
useSeoMeta({ title: 'С чего начать? — Донатор | Концепт редизайна' })
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки"><NuxtLink :to="dnPath()">Главная</NuxtLink></nav>
    <h1 class="dn-title">С чего начать?</h1>
    <div class="dn-info">
      <div>
        <ol class="dn-steps">
          <li v-for="s in dnSteps" :key="s.t">
            <b>{{ s.t }}</b>
            <span>{{ s.d }}</span>
          </li>
        </ol>
        <div class="dn-info__btns">
          <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--main">Позвонить: {{ dnContacts.phones[0] }}</a>
          <a :href="dnMail('Заявка на замер', 'Здравствуйте! Хочу заказать замер.\nЧто нужно: \nАдрес: \nКогда удобно: \n')" class="dn-btn dn-btn--line">Написать на почту</a>
        </div>
      </div>
      <aside class="dn-panel dn-info__side">
        <h2>*Выезд конструктора</h2>
        <div class="dn-zones">
          <div v-for="z in dnZones" :key="z.km"><span>{{ z.km }}</span><b>{{ z.price }}</b></div>
        </div>
        <h2>Оплата по договору</h2>
        <div class="dn-pay">
            <div class="dn-pay__bar"><i v-for="p in dnPay" :key="p.p" :style="{ flexGrow: p.p }" /></div>
            <div v-for="p in dnPay" :key="p.p" class="dn-pay__item"><b>{{ p.p }}%</b><span>{{ p.t }}</span></div>
          </div>
        <NuxtLink :to="dnPath('/cost#pay')" class="dn-more">Варианты оплаты и рассрочка</NuxtLink>
      </aside>
    </div>
  </div>
</template>
