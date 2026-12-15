<script lang="ts" setup>
// «Поиск проектов» оригинала (/projects/search.php): форма по параметрам, «Найти» ведёт в список проектов с этими условиями
import { dnFilter, dnPath, dnProjects, type DnQuery } from '~/utils/donator'
import DnFinder from '~/components/redesign/donator/DnFinder.vue'

useSeoMeta({ title: 'Поиск проектов — Донатор | Концепт редизайна' })
const router = useRouter()
const q = ref<DnQuery>({})
const n = computed(() => dnFilter(dnProjects, q.value).length)
const find = () => router.push({ path: dnPath('/projects'), query: q.value })
</script>

<template>
  <div class="dn-wrap dn-top">
    <nav class="dn-crumbs" aria-label="Хлебные крошки">
      <NuxtLink :to="dnPath()">Главная</NuxtLink>
      <span><NuxtLink :to="dnPath('/projects')">Проекты</NuxtLink></span>
    </nav>
    <h1 class="dn-title">Поиск проектов</h1>
    <p class="dn-lead">Выберите то, что важно: форму и размеры кухни, фасады, столешницу, технику. В скобках указано, в скольких проектах это встречается.</p>
    <form class="dn-search__form" @submit.prevent="find">
      <DnFinder v-model="q" :base="dnProjects" />
      <div class="dn-search__btns">
        <button type="submit" class="dn-btn dn-btn--main" :disabled="!n">Найти: {{ n }}</button>
        <button type="button" class="dn-btn dn-btn--line" @click="q = {}">Очистить</button>
      </div>
    </form>
  </div>
</template>

<style lang="scss">
.dn .dn-search {
  &__form {
    margin-top: 48px;
    padding: 48px;
    border-radius: var(--dn-panel);
    background: var(--dn-pale);
  }

  &__btns {
    position: sticky;
    bottom: 0;
    display: flex;
    gap: 12px;
    margin: 40px -48px -48px;
    padding: 20px 48px;
    border-radius: 0 0 var(--dn-panel) var(--dn-panel);
    background: var(--dn-pale);
    border-top: 1px solid var(--dn-line);

    .dn-btn:disabled {
      opacity: 0.5;
    }
  }

  @media (max-width: 768px) {
    &__form {
      margin-top: 28px;
      padding: 24px 20px;
    }

    &__btns {
      bottom: 64px;
      margin: 28px -20px -24px;
      padding: 14px 20px;

      .dn-btn {
        flex: 1;
      }
    }
  }
}
</style>
