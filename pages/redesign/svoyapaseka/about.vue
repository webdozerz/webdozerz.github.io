<script lang="ts" setup>
useSeoMeta({ title: 'Наша пасека | Пасека Здоровья Букиных, концепт' })
const photos = [
  { p: 'margarita-bukina-pchely', a: 'Ульи у поля подсолнухов' },
  { p: 'paseka-bukinyh', a: 'Кочевая пасека на прицепе' },
  { p: 'paseka-pchely', a: 'Пронумерованные ульи' },
  { p: 'matochnoe-molochko-proizvodstvo', a: 'Сбор маточного молочка' },
  { p: 'proizvodstvo-molochka', a: 'Работа с маточниками при тёплой лампе' },
  { p: 'raboty-na-paseke', a: 'Откачка мёда' },
]
const awards = [
  { p: 'nagrada-1', a: 'Сертификат' },
  { p: 'nagrada-pchelovod', a: 'Грамота пчеловоду' },
  { p: 'nagrada-prefekt', a: 'Грамота за качество мёда от префекта' },
  { p: 'nagrada-kachestvo', a: 'Награда за качество мёда' },
]
const videos = [
  { id: 'FOE_wemHoo4', n: 'Первый канал, «Доброго здоровьица!»' },
  { id: 'C68aHz3vL7M', n: 'ТВ Центр, «Настроение»' },
  { id: 'dY0MLLfS6m4', n: 'Первый канал, «Доброго здоровьица!», второй выпуск' },
  { id: 'Xk6v1ve4QEo', n: 'Первый канал, «Контрольная закупка»' },
]
const big = ref<{ p: string; a: string } | null>(null)
const box = ref<HTMLDialogElement | null>(null)
const show = (x: { p: string; a: string }) => {
  big.value = x
  nextTick(() => box.value?.showModal())
}
</script>

<template>
  <div class="pz-wrap pz-page pz-about">
    <header class="pz-page__head">
      <h1 class="pz-h1">Наша пасека</h1>
      <p class="pz-lead">Семейная пасека Букиных стоит на севере Волгоградской области, рядом с Хопёрским заповедником. На озере живут лебеди, а они селятся только на чистой воде.</p>
    </header>
    <img :src="`${PZ_IMG}a/med-na-paseke.webp`" alt="Пчеловод с рамкой на пасеке Букиных" width="1024" height="768" class="pz-about__main" />

    <section class="pz-sec pz-about__parts">
      <div><h2 class="pz-h3">Стационарная</h2><p>Располагается на нашем участке. Здесь собираем маточное молочко, упаковываем и храним продукцию.</p></div>
      <div><h2 class="pz-h3">Кочевая</h2><p>В сезон выставляем ульи в разных местах, благодаря чему собираем разные сорта мёда.</p></div>
      <div><h2 class="pz-h3">Летом ждём в гости</h2><p>С июня по август приглашаем всех желающих посетить пасеку. Подробнее по телефону <a :href="pzContacts.tel" class="pz-link">{{ pzContacts.phone }}</a>.</p></div>
    </section>

    <section class="pz-sec pz-about__photos">
      <button v-for="x in photos" :key="x.p" type="button" :aria-label="`Увеличить: ${x.a}`" @click="show(x)"><img :src="`${PZ_IMG}a/${x.p}.webp`" :alt="x.a" width="1024" height="768" loading="lazy" /></button>
    </section>

    <section class="pz-sec pz-prose">
      <h2>Правильно фасуем, правильно храним</h2>
      <p>Фасуем вручную в специальном стерильном помещении. Никакого подогрева, никаких консервантов, которые не дают мёду кристаллизоваться, и других нечестных приёмов.</p>
      <p>На складе для каждого продукта свои условия: маточное молочко хранится при −18 °С, прополис в сухих деревянных ящиках, в затемнённом проветриваемом помещении.</p>
    </section>

    <section class="pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Наши награды</h2></div>
      <div class="pz-about__awards"><button v-for="x in awards" :key="x.p" type="button" :aria-label="`Увеличить: ${x.a}`" @click="show(x)"><img :src="`${PZ_IMG}a/${x.p}.webp`" :alt="x.a" loading="lazy" /></button></div>
    </section>

    <section class="pz-sec">
      <div class="pz-sec__head"><h2 class="pz-h2">Нас показывали по телевизору</h2><a :href="pzContacts.youtube" target="_blank" rel="noopener" class="pz-link">Канал на YouTube</a></div>
      <ul class="pz-about__tv"><li v-for="v in videos" :key="v.id"><a :href="`https://www.youtube.com/watch?v=${v.id}`" target="_blank" rel="noopener">{{ v.n }}</a></li></ul>
      <p class="pz-lead">Ради вас, наши дорогие, мы трудимся каждый день, чтобы вы могли наслаждаться ароматом и вкусом нашего мёда.</p>
      <p class="pz-about__sign">С уважением, Маргарита Букина</p>
    </section>

    <dialog ref="box" class="pz-dialog pz-zoom" :aria-label="big?.a" @click="box?.close()"><img v-if="big" :src="`${PZ_IMG}a/${big.p}.webp`" :alt="big.a" /></dialog>
  </div>
</template>

<style lang="scss">
.pz .pz-about__main {
  width: 100%;
  aspect-ratio: 2.2;
  object-fit: cover;
  border-radius: var(--pz-panel);
}
.pz .pz-about__parts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 56px;
  p {
    margin-top: 12px;
  }
}
.pz .pz-about__photos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  button {
    border-radius: var(--pz-r);
    overflow: hidden;
    cursor: zoom-in;
  }
  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }
}
.pz .pz-about__awards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  button {
    padding: 24px;
    border-radius: var(--pz-r);
    background: var(--pz-pale);
    cursor: zoom-in;
  }
  img {
    width: 100%;
    aspect-ratio: 5 / 7;
    object-fit: contain;
  }
}
.pz .pz-about__tv {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 56px;
  margin-bottom: 56px;
  font-size: 24px;
  a {
    text-underline-offset: 6px;
    text-decoration-thickness: 1px;
    &:hover {
      color: var(--pz-main);
    }
  }
}
.pz .pz-about__sign {
  margin-top: 16px;
  font-size: 20px;
}
.pz .pz-zoom {
  width: min(92vw, 860px);
  cursor: zoom-out;
  img {
    width: 100%;
    max-height: 86vh;
    object-fit: contain;
  }
}
@media (max-width: 768px) {
  .pz .pz-about__main {
    aspect-ratio: 4 / 3;
  }
  .pz .pz-about__parts,
  .pz .pz-about__tv {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .pz .pz-about__tv {
    font-size: 20px;
  }
  .pz .pz-about__photos,
  .pz .pz-about__awards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .pz .pz-about__awards button {
    padding: 12px;
  }
}
</style>
