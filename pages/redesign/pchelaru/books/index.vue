<script lang="ts" setup>
import { klBooks, klPath, klPic, klRub, klSet } from '~/utils/pchelaru'

useSeoMeta({ title: 'Книги Дмитрия Калёнова | Концепт редизайна' })
</script>

<template>
  <div class="kl-wrap kl-page">
    <div class="kl-page__head">
      <h1 class="kl-h1">Книги Дмитрия Калёнова</h1>
      <p class="kl-lead">Серия «Пчеловодство как искусство соблюдения пропорций». На пасеке отдам с автографом, по почте отправляю после полной предоплаты.</p>
    </div>
    <article v-for="b in klBooks" :key="b.id" class="kl-book">
      <NuxtLink :to="klPath(`/books/${b.id}`)" class="kl-book__pic"><img :src="klPic(b.pic)" :alt="b.n" width="800" height="960" /></NuxtLink>
      <div class="kl-text">
        <h2 class="kl-h2">{{ b.n }}</h2>
        <p class="kl-lead">{{ b.lead }}</p>
        <p class="kl-book__price"><b>{{ klRub(b.price) }}</b> {{ b.no.toLowerCase() }}, почтой плюс {{ klRub(b.post) }}</p>
        <div class="kl-btns">
          <NuxtLink :to="{ path: klPath(`/books/${b.id}`), hash: '#order' }" class="kl-btn kl-btn--main">Заказать</NuxtLink>
          <NuxtLink :to="klPath(`/books/${b.id}`)" class="kl-btn kl-btn--soft">О чём книга</NuxtLink>
        </div>
      </div>
    </article>
    <section class="kl-sec kl-solid">
      <div>
        <h2 class="kl-h2">Все три книги одним заказом</h2>
        <p>{{ klRub(klSet.price) }}, упаковка и почта по России {{ klRub(klSet.post) }}.</p>
      </div>
      <div class="kl-btns">
        <NuxtLink :to="klPath('/books/all')" class="kl-btn kl-btn--white">Заказать все три</NuxtLink>
        <NuxtLink :to="klPath('/reviews')" class="kl-btn kl-btn--white">Отзывы читателей</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style lang="scss">
.kl {
  .kl-book {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    align-items: center;
    gap: 64px;
    & + .kl-book {
      margin-top: 24px;
    }
  }
  .kl-book__pic {
    display: grid;
    place-items: center;
    padding: 24px;
    border-radius: var(--kl-panel);
    background: var(--kl-pale);
    img {
      width: min(100%, 340px);
      height: auto;
    }
  }
  .kl-book__price {
    color: var(--kl-muted);
    b {
      margin-right: 6px;
      font-size: 28px;
      color: var(--kl-ink);
    }
  }
  .kl-solid p {
    margin-top: 16px;
  }
  .kl-solid .kl-btns {
    justify-content: flex-end;
    .kl-btn {
      margin: 0;
    }
  }
}
@media (max-width: 989px) {
  .kl .kl-solid .kl-btns {
    justify-content: flex-start;
  }
}
@media (max-width: 768px) {
  .kl {
    .kl-book {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
      & + .kl-book {
        margin-top: 56px;
      }
    }
    .kl-book__pic img {
      width: 220px;
    }
  }
}
</style>
