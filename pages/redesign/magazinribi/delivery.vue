<script lang="ts" setup>
import { RL_MIN, rlContacts, rlPath, rlRub, rlTel, rlZones } from '~/utils/magazinribi'

useSeoMeta({ title: 'Доставка и оплата — Рыбная Лавка | Концепт редизайна' })
const rows = rlZones.flatMap((z) => [
  { zone: z.n, sum: `от ${rlRub(RL_MIN)} до ${rlRub(z.free - 0.01, true)}`, cost: rlRub(z.fee), free: false },
  { zone: z.n, sum: `от ${rlRub(z.free)}`, cost: 'Бесплатно', free: true },
])
</script>

<template>
  <div class="rl-wrap rl-deliv">
    <nav class="rl-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="rlPath()">Главная</NuxtLink><span>›</span><span aria-current="page">Доставка и оплата</span>
    </nav>
    <h1 class="rl-title">Доставка и оплата</h1>
    <p class="rl-lead">
      Доставим по Москве и области. Москва, Домодедово, Щербинка, Видное, Подольск и остальные адреса в пределах 30 км от МКАД.
    </p>

    <ul class="rl-deliv__facts">
      <li><b>от {{ rlRub(RL_MIN) }}</b><span>минимальный заказ</span></li>
      <li><b>1–3 рабочих дня</b><span>срок доставки</span></li>
      <li><b>ежедневно</b><span>день и время согласуем с вами</span></li>
      <li><b>при получении</b><span>оплата заказа</span></li>
    </ul>

    <section class="rl-sec">
      <h2 class="rl-deliv__h">Стоимость доставки</h2>
      <div class="rl-deliv__table">
        <table class="rl-tariffs">
          <thead>
            <tr><th>Зона</th><th>Сумма заказа</th><th>Доставка</th></tr>
          </thead>
          <tbody>
            <tr v-for="(r, i) in rows" :key="i">
              <td>{{ r.zone }}</td>
              <td><b>{{ r.sum }}</b></td>
              <td :class="{ free: r.free }">{{ r.cost }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="rl-note rl-deliv__note">
        <span>Точный адрес и дату согласует оператор. Для адресов вне указанной зоны условия можно уточнить по телефону
          <a :href="rlTel(rlContacts.phones[0])">{{ rlContacts.phones[0] }}</a>.</span>
      </p>
    </section>

    <section class="rl-sec rl-deliv__two">
      <div>
        <h2 class="rl-deliv__h">Как сделать заказ</h2>
        <ol class="rl-deliv__steps">
          <li><b>Выберите товары</b><span>Соберите корзину и отправьте заявку на сайте круглосуточно, без регистрации.</span></li>
          <li><b>Дождитесь звонка</b><span>Оператор перезвонит с 09:00 до 21:00, подтвердит вес, сумму, адрес и день доставки.</span></li>
          <li><b>Получите и оплатите</b><span>Оплата при получении заказа.</span></li>
        </ol>
      </div>
      <div class="rl-deliv__pay">
        <h2 class="rl-deliv__h">Оплата</h2>
        <ul>
          <li>Оплата при получении</li>
          <li>Сайт не принимает онлайн-оплату и не добавляет доставку к сумме корзины</li>
          <li>Фактический вес, итоговую стоимость и доставку подтвердит оператор</li>
        </ul>
        <NuxtLink :to="rlPath('/terms')" class="rl-btn rl-btn--line">Условия заказа</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.rl .rl-deliv {
  ul.rl-deliv__facts {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin: 24px 0 0;
    padding: 0;
    list-style: none;
    li {
      display: grid;
      gap: 2px;
      padding: 18px;
      border-radius: var(--rl-r);
      background: var(--rl-ice);
    }
    b {
      font-size: 22px;
      font-weight: 500;
      color: var(--rl-ink);
    }
    span {
      font-size: 14px;
      color: var(--rl-muted);
    }
  }
  &__h {
    font-size: clamp(20px, 2.2vw, 26px);
    margin-bottom: 16px;
  }
  &__table {
    overflow-x: auto;
  }
  &__note {
    margin-top: 14px;
    a {
      color: var(--rl-navy);
      font-weight: 500;
      white-space: nowrap;
    }
  }
  &__two {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 40px;
  }
  ol.rl-deliv__steps {
    list-style: decimal;
    display: grid;
    gap: 14px;
    margin: 0;
    padding-left: 22px;
    li {
      padding-left: 4px;
      &::marker {
        font-weight: 700;
        color: var(--rl-navy);
      }
    }
    b {
      display: block;
      font-size: 16px;
    }
    span {
      color: var(--rl-muted);
    }
  }
  &__pay {
    ul {
      display: grid;
      gap: 10px;
      margin: 0 0 18px;
      padding: 0;
      list-style: none;
    }

  }
}
@media (max-width: 989px) {
  .rl .rl-deliv {
    ul.rl-deliv__facts {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      b {
        font-size: 18px;
      }
    }
    &__two {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
  }
}
@media (max-width: 375px) {
  .rl .rl-deliv ul.rl-deliv__facts {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
