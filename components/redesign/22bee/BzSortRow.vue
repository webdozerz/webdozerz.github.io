<script lang="ts" setup>
import BzQty from '~/components/redesign/22bee/BzQty.vue'
import BzTareSeg from '~/components/redesign/22bee/BzTareSeg.vue'
// явно: автоимпорт Nuxt пропускает часть экспортов этого файла, и пререндер падает
import { bzBulk, bzYear, bzSortPath, bzMoney, bzKg, bzPriceOf, type BzSort } from '~/utils/22bee'

// Строка прайса: фото, выбор тары, две ступени цены колонками, счётчик упаковок.
// Ступень, по которой сейчас считается заявка, подсвечена; под счётчиком — вес, сумма и сколько добрать до «от 200 кг».
const props = defineProps<{ sort: BzSort }>()
const order = useBee22Order()

const tare = computed(() => order.tareOf(props.sort))
const line = computed(() => order.lineOf(props.sort, tare.value))
const active = computed(() => (line.value ? (order.bulk.value ? 1 : 0) : -1))
</script>

<template>
  <article class="bz-row" :class="{ 'is-out': !props.sort.stock, 'is-in': order.hasSort(props.sort) }">
    <NuxtLink :to="bzSortPath(props.sort.id)" class="bz-row__photo" :aria-label="props.sort.title">
      <img :src="props.sort.img" :alt="props.sort.title" width="550" height="311" loading="lazy" />
    </NuxtLink>

    <div class="bz-row__name">
      <NuxtLink :to="bzSortPath(props.sort.id)">{{ props.sort.title }}</NuxtLink>
      <p>
        <span class="bz-stock" :class="{ 'is-out': !props.sort.stock }">{{ props.sort.stock ? 'В наличии' : 'Нет в наличии' }}</span>
        <span>Сбор {{ bzYear }}</span>
        <span v-if="props.sort.box">ящик ≈ {{ tare.kg }} кг</span>
      </p>
      <BzTareSeg v-if="!props.sort.box && props.sort.stock" :sort="props.sort" />
    </div>

    <dl class="bz-row__tiers">
      <div v-for="i in [0, 1]" :key="i" class="bz-tier" :class="{ 'is-active': active === i, 'is-bulk': i === 1 }">
        <dt>от {{ i ? bzBulk : tare.kg }} кг</dt>
        <dd>
          <b>{{ bzMoney(bzPriceOf(props.sort, tare, i === 1)) }}</b><span>/кг</span>
        </dd>
      </div>
    </dl>

    <div class="bz-row__buy">
      <BzQty :sort="props.sort" :tare="tare" />
      <p v-if="line" class="bz-row__sum">
        <span>{{ tare.box ? '≈ ' : '' }}{{ bzKg(line.kg) }} · <b>{{ bzMoney(line.sum) }}</b></span>
        <small v-if="!order.bulk.value">ещё {{ bzKg(order.toBulk.value) }}&nbsp;— и&nbsp;{{ bzMoney(bzPriceOf(props.sort, tare, true)) }}/кг</small>
        <small v-else class="is-ok">цена от 200 кг</small>
      </p>
    </div>
  </article>
</template>

<style lang="scss">
.bz-row {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr) 260px 196px;
  align-items: center;
  gap: 8px 24px;
  padding: 14px 18px 14px 14px;
  border-radius: var(--bz-R);
  background: #fff;
  border: 1px solid var(--bz-line);
  transition: border-color 0.2s;

  &.is-in {
    border-color: var(--bz-accent);
    box-shadow: inset 0 0 0 1px var(--bz-accent);
  }

  &__photo {
    display: block;
    overflow: hidden;
    border-radius: 12px;
    background: var(--bz-surface);

    img {
      display: block;
      width: 100%;
      height: auto;
      aspect-ratio: 550 / 311;
      object-fit: cover;
      transition: transform 0.3s;
    }

    &:hover img {
      transform: scale(1.04);
    }
  }

  &.is-out &__photo img {
    filter: grayscale(0.7);
    opacity: 0.75;
  }

  &__name {
    min-width: 0;

    > a {
      color: var(--bz-ink);
      font-size: 19px;
      font-weight: 700;
      line-height: 1.25;
      text-decoration: none;

      &:hover {
        color: var(--bz-copper);
      }
    }

    p {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      margin-top: 6px;
      color: var(--bz-muted);
      font-size: 14px;
    }

    .bz-tare {
      margin-top: 8px;
    }
  }

  &__tiers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    margin: 0;
  }

  &__buy {
    display: grid;
    gap: 6px;
    justify-items: stretch;
  }

  &__sum {
    display: grid;
    gap: 1px;
    margin: 0;
    font-size: 14px;
    text-align: center;
    color: var(--bz-text);

    b {
      color: var(--bz-ink);
    }

    small {
      color: var(--bz-copper);
      font-size: 13px;

      &.is-ok {
        color: var(--bz-green);
      }
    }
  }

  @media (max-width: 1199px) {
    grid-template-columns: 128px minmax(0, 1fr) 236px;

    &__buy {
      grid-column: 2 / -1;
      grid-template-columns: 196px minmax(0, 1fr);
      align-items: center;
    }

    &__sum {
      text-align: left;
    }
  }

  @media (max-width: 768px) {
    grid-template-columns: 112px minmax(0, 1fr);
    padding: 12px;
    gap: 12px 14px;

    &__name > a {
      font-size: 17px;
    }

    &__tiers,
    &__buy {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 375px) {
    grid-template-columns: 92px minmax(0, 1fr);

    &__buy {
      grid-template-columns: minmax(0, 1fr);
    }

    &__sum {
      text-align: center;
    }
  }
}


</style>
