<script lang="ts" setup>
import { dnContacts, dnGroups, dnImg, dnMail, dnNews, dnPath, dnPay, dnProjects, dnSection, dnSteps, dnTel, dnTotals, dnZones } from '~/utils/donator'
import DnHook from '~/components/redesign/donator/DnHook.vue'
import DnCard from '~/components/redesign/donator/DnCard.vue'
import DnMap from '~/components/redesign/donator/DnMap.vue'

const cover = (gid: number) => dnProjects.find((p) => p.gid === gid)?.pics[0]
const kitchens = dnGroups[0].links
const order = dnGroups[2].links
const stamp = (d = '') => {
  const m = d.match(/(\d\d)\.(\d\d)\.(\d{4})/)
  return m ? `${m[3]}${m[2]}${m[1]}` : '0'
}
const fresh = [...dnProjects]
  .filter((p) => p.gid !== 125)
  .sort((a, b) => stamp(b.params['Дата изготовления']).localeCompare(stamp(a.params['Дата изготовления'])))
  .slice(0, 4)
const news = dnNews.slice(0, 3)
</script>

<template>
  <div>
    <div class="dn-wrap dn-top">
      <DnHook />
    </div>

    <section class="dn-wrap dn-sec">
      <div class="dn-shead">
        <div>
          <h2 class="dn-h2">Проекты</h2>
          <p>{{ dnTotals.projects }} проектов и {{ dnTotals.photos.toLocaleString('ru-RU') }} фотографий с номерами и параметрами: размеры, фасады, столешница, техника.</p>
        </div>
        <NuxtLink :to="dnPath('/projects/search')" class="dn-more">Поиск проектов по параметрам</NuxtLink>
      </div>

      <h3 class="dn-ghead"><i class="dn-door" :style="{ background: dnGroups[0].color }" />Кухни</h3>
      <div class="dn-tiles">
        <NuxtLink v-for="k in kitchens" :key="k.gid" :to="dnPath(`/projects/${k.gid}`)" class="dn-tile">
          <span class="dn-tile__ph"><img :src="dnImg(cover(k.gid) || '')" alt="" width="400" height="500" loading="lazy" /></span>
          <b>{{ k.n.replace('Кухни ', '') }}</b>
          <small>{{ dnSection(k.gid)?.count }} проектов · {{ dnSection(k.gid)?.photos }} фото</small>
        </NuxtLink>
      </div>

      <div class="dn-groups">
        <div>
          <h3 class="dn-ghead"><i class="dn-door" :style="{ background: dnGroups[1].color }" />Шкафы-купе</h3>
          <NuxtLink :to="dnPath('/projects/86')" class="dn-tile dn-tile--wide">
            <span class="dn-tile__ph"><img :src="dnImg(cover(86) || '')" alt="" width="640" height="400" loading="lazy" /></span>
            <b>Шкафы-купе Versal и Raum Plus</b>
            <small>{{ dnSection(86)?.count }} проектов · {{ dnSection(86)?.photos }} фото</small>
          </NuxtLink>
        </div>
        <div>
          <h3 class="dn-ghead"><i class="dn-door" :style="{ background: dnGroups[2].color }" />Мебель на заказ</h3>
          <nav class="dn-order" aria-label="Мебель на заказ">
            <NuxtLink v-for="l in order" :key="l.gid" :to="dnPath(`/projects/${l.gid}`)">
              <span>{{ l.n }}</span><small>{{ dnSection(l.gid)?.count }}</small>
            </NuxtLink>
          </nav>
        </div>
      </div>
    </section>

    <section class="dn-wrap dn-sec">
      <div class="dn-shead">
        <h2 class="dn-h2">Недавние проекты</h2>
        <NuxtLink :to="dnPath('/projects')" class="dn-more">Все проекты</NuxtLink>
      </div>
      <div class="dn-grid">
        <DnCard v-for="p in fresh" :key="p.id" :p="p" />
      </div>
    </section>

    <section class="dn-wrap dn-sec">
      <div class="dn-panel dn-howto">
        <div>
          <h2 class="dn-h2">С чего начать?</h2>
          <ol class="dn-steps">
            <li v-for="s in dnSteps" :key="s.t">
              <b>{{ s.t }}</b>
              <span>{{ s.d }}</span>
            </li>
          </ol>
          <a :href="dnTel(dnContacts.phones[0])" class="dn-btn dn-btn--main">Позвонить в офис</a>
        </div>
        <div class="dn-howto__side">
          <h3>Оплата по договору</h3>
          <div class="dn-pay">
            <div class="dn-pay__bar"><i v-for="p in dnPay" :key="p.p" :style="{ flexGrow: p.p }" /></div>
            <div v-for="p in dnPay" :key="p.p" class="dn-pay__item"><b>{{ p.p }}%</b><span>{{ p.t }}</span></div>
          </div>
          <p class="dn-howto__credit">Можно в рассрочку на 6 месяцев без процентов и переплат, первый платёж от 10%.</p>
          <h3>*Выезд конструктора</h3>
          <div class="dn-zones">
            <div v-for="z in dnZones" :key="z.km">
              <span>{{ z.km }}</span><b>{{ z.price }}</b>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="dn-wrap dn-sec dn-price">
      <p class="dn-price__q">Мы НЕ продаём кухни, шкафы-купе погонными метрами.</p>
      <div class="dn-price__side">
        <p>
          Любое изделие из раздела «Проекты» можно сделать из разных материалов и комплектующих, и цена может отличаться в обе стороны. Поэтому мы не называем
          нижнюю планку по телефону: пришлите наброски с размерами — и получите полную информацию о цене.
        </p>
        <div class="dn-price__btns">
          <a :href="dnMail('Расчёт по эскизу', 'Здравствуйте! Прикладываю набросок с размерами.\nЧто нужно: \nАдрес для замера: \n')" class="dn-btn dn-btn--main">
            Прислать наброски на почту
          </a>
          <NuxtLink :to="dnPath('/cost')" class="dn-btn dn-btn--line">Про цену…</NuxtLink>
        </div>
      </div>
    </section>

    <section class="dn-wrap dn-sec">
      <div class="dn-shead">
        <h2 class="dn-h2">Новости</h2>
        <NuxtLink :to="dnPath('/news')" class="dn-more">Архив новостей</NuxtLink>
      </div>
      <div class="dn-newsrow">
        <NuxtLink v-for="n in news" :key="n.id" :to="dnPath(`/news/${n.id}`)" class="dn-newsitem">
          <time>{{ n.date }}</time>
          <b>{{ n.t }}</b>
          <span>{{ n.lead === 'Подробности далее...' ? n.body.slice(0, 2).join('. ') : n.lead }}</span>
        </NuxtLink>
      </div>
    </section>

    <section class="dn-wrap dn-sec">
      <div class="dn-contact">
        <div class="dn-contact__info">
          <h2 class="dn-h2">Салон-производство в Мытищах</h2>
          <p class="dn-contact__addr">{{ dnContacts.address }}</p>
          <p class="dn-contact__hours">
            <b>{{ dnContacts.hours }}</b>
            <span>{{ dnContacts.joke }}</span>
          </p>
          <div class="dn-contact__tels">
            <a v-for="t in dnContacts.phones" :key="t" :href="dnTel(t)">{{ t }}</a>
            <a :href="`mailto:${dnContacts.email}`">{{ dnContacts.email }}</a>
          </div>
          <NuxtLink :to="dnPath('/contacts')" class="dn-btn dn-btn--line">Как добраться</NuxtLink>
        </div>
        <DnMap />
      </div>
    </section>
  </div>
</template>
