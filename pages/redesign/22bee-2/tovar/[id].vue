<script lang="ts" setup>
import { bzDocs } from '~/utils/22bee'
import { msBulk, msGood, msGoods, msKg, msMoney, msPath, msPic, msPlural } from '~/utils/22bee2'
import { useMedSoty } from '~/composables/useMedSoty'
import MsQty from '~/components/redesign/22bee-2/MsQty.vue'
import MsCard from '~/components/redesign/22bee-2/MsCard.vue'

const route = useRoute()
const good = msGood(String(route.params.id))!
if (!good) throw createError({ statusCode: 404, statusMessage: 'Товар не найден' })

const { order, gallery } = useMedSoty()
const at = ref(0)
const tare = computed(() => good.tares[at.value])
const line = computed(() => order.value.lines.find((l) => l.good.id === good.id && l.tare.kg === tare.value.kg))
// Два ближайших по виду товара, которые есть в наличии
const near = msGoods.filter((g) => g.id !== good.id && g.stock && g.honey === good.honey).slice(0, 4)
// Во сколько обойдётся минимум и партия от 200 кг
const sums = computed(() =>
  good.honey
    ? [1, Math.ceil(msBulk / tare.value.kg)].map((n) => {
        const kg = n * tare.value.kg
        return { n, kg, sum: kg * (good.tiers[kg >= msBulk ? 1 : 0][1] + tare.value.add) }
      })
    : [],
)
const docs = [0, 3, 8].map((i) => ({ ...bzDocs[i], i }))
useSeoMeta({ title: `${good.title} оптом от ${msMoney(good.tiers[good.tiers.length - 1][1])}, «Мёд и Соты» | Концепт редизайна` })
</script>

<template>
  <div class="ms-wrap ms-page">
    <NuxtLink :to="{ path: msPath(), hash: '#med' }" class="ms-link">Все сорта и цены</NuxtLink>
    <div class="ms-good">
      <div class="ms-good__pic" :class="{ 'is-out': !good.stock }"><img :src="msPic(good.id)" :alt="good.title" width="760" height="760" /></div>
      <div class="ms-good__info">
        <h1 class="ms-h2">{{ good.title }}</h1>
        <p class="ms-lead">{{ good.id === 'vosk' ? 'С собственных пасек на Алтае.' : 'Сбор 2026 года, с собственных пасек на Алтае.' }} {{ good.stock ? 'В наличии.' : 'Сейчас нет в наличии.' }}</p>
        <dl class="ms-good__tiers">
          <div v-for="([from, price], i) in good.tiers" :key="from">
            <dt>{{ good.unit === 'банка' ? 'за банку' : `от ${i === 0 && good.honey ? tare.kg : from} кг` }}</dt>
            <dd>{{ good.unit === 'банка' ? 'от ' : '' }}{{ msMoney(price + tare.add) }}<small v-if="good.unit === 'кг'">за кг</small></dd>
          </div>
        </dl>
        <template v-if="good.stock">
          <div v-if="good.tares.length > 1" class="ms-seg" role="group" aria-label="Куботейнер">
            <button v-for="(t, i) in good.tares" :key="t.kg" type="button" :class="{ on: i === at }" :aria-pressed="i === at" @click="at = i">{{ t.name }}</button>
          </div>
          <div class="ms-good__buy">
            <MsQty :good="good" :tare="tare" label="Добавить в заявку" />
            <p v-if="line">
              {{ msKg(line.kg) }} на {{ msMoney(line.sum) }}
              <NuxtLink :to="msPath('/zayavka')" class="ms-link">Перейти к заявке</NuxtLink>
            </p>
          </div>
        </template>
        <p v-if="good.note" class="ms-good__note">{{ good.note }}</p>
        <ul v-if="sums.length && good.stock" class="ms-good__sums">
          <li v-for="s in sums" :key="s.n">
            <span>{{ s.n }} {{ msPlural(s.n, tare.forms) }}, {{ msKg(s.kg) }}</span><b>{{ msMoney(s.sum) }}</b>
          </li>
        </ul>
        <p class="ms-good__docs">
          <button v-for="d in docs" :key="d.i" type="button" class="ms-link" @click="gallery = { items: bzDocs, index: d.i }">{{ d.title }}</button>
        </p>
      </div>
    </div>
    <section class="ms-sec">
      <h2 class="ms-h2 ms-more__h">{{ good.honey ? 'Другие сорта' : 'Ещё с пасеки' }}</h2>
      <div class="ms-grid"><MsCard v-for="g in near" :key="g.id" :good="g" /></div>
    </section>
  </div>
</template>

<style lang="scss">
.ms {
  .ms-page {
    padding-top: 32px;
  }
  .ms-good {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 64px;
    margin-top: 24px;
  }
  .ms-good__pic {
    display: grid;
    place-items: center;
    border-radius: var(--ms-panel);
    background: var(--ms-pale);
    img {
      width: min(100%, 640px);
    }
    &.is-out img {
      opacity: 0.45;
    }
  }
  .ms-good__info {
    align-self: center;
    > .ms-lead {
      margin-top: 16px;
    }
    > .ms-seg {
      max-width: 420px;
      margin-bottom: 12px;
    }
  }
  .ms-good__tiers {
    display: flex;
    flex-wrap: wrap;
    gap: 24px 56px;
    margin: 36px 0 32px;
    dt {
      color: var(--ms-muted);
    }
    dd {
      font-size: 38px;
      font-weight: 500;
      line-height: 1.2;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }
    small {
      margin-left: 8px;
      font-size: 16px;
      font-weight: 400;
      letter-spacing: 0;
      color: var(--ms-muted);
    }
  }
  .ms-good__buy {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 24px;
    .ms-add {
      background: var(--ms-main);
      color: #fff;
      &:hover {
        background: var(--ms-main-2);
      }
    }
    .ms-qty {
      width: 200px;
    }
    .ms-link {
      display: block;
    }
  }
  .ms-good__note {
    max-width: 52ch;
    margin-top: 24px;
    color: var(--ms-muted);
  }
  .ms-good__sums {
    max-width: 480px;
    margin-top: 36px;
    li {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 0;
      border-top: 1px solid var(--ms-line);
    }
    b {
      font-weight: 500;
      white-space: nowrap;
    }
  }
  .ms-good__docs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin-top: 28px;
  }
  @media (max-width: 989px) {
    .ms-good {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
    .ms-good__pic img {
      width: min(100%, 440px);
    }
  }
  @media (max-width: 576px) {
    .ms-page {
      padding-top: 20px;
    }
    .ms-good__tiers {
      gap: 20px 32px;
      margin: 24px 0;
      dd {
        font-size: 28px;
      }
      small {
        margin-left: 4px;
        font-size: 14px;
      }
    }
    .ms-good__buy .ms-add,
    .ms-good__buy .ms-qty {
      width: 100%;
    }
  }
}
</style>
