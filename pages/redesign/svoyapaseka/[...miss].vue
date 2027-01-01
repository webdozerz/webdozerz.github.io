<script lang="ts" setup>
useSeoMeta({ title: 'Такой страницы нет | Пасека Здоровья Букиных, концепт' })
</script>

<template>
  <div class="pz-wrap pz-page">
    <header class="pz-page__head">
      <h1 class="pz-h1">Такой страницы нет</h1>
      <p class="pz-lead">Возможно, товар закончился или ссылка устарела. Загляните в <NuxtLink :to="pzPath('/catalog')" class="pz-link">каталог</NuxtLink> или позвоните: <a :href="pzContacts.tel" class="pz-link">{{ pzContacts.phone }}</a>.</p>
    </header>
  </div>
</template>
