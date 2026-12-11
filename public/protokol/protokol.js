// «Протокол»: кнопка App Store, переключатель темы и прокрутка галереи.

// Ссылка на приложение в App Store. Пока приложение не опубликовано — пустая строка:
// кнопки показывают «Скоро в App Store» и никуда не ведут. После публикации вставьте
// ссылку вида https://apps.apple.com/app/id0000000000 — значок и кнопки на страницах оживут.
const APP_STORE_URL = "";

if (APP_STORE_URL) {
  document.querySelectorAll("[data-appstore]").forEach((el) => {
    el.href = APP_STORE_URL;
    el.removeAttribute("aria-disabled");
    if (el.dataset.appstoreText) el.textContent = el.dataset.appstoreText;
  });
  document.querySelectorAll("[data-appstore-soon]").forEach((el) => el.remove());
}

document.querySelectorAll('[data-appstore][aria-disabled="true"]').forEach((el) => {
  el.addEventListener("click", (e) => e.preventDefault());
});

// Тема: по умолчанию системная; выбор запоминается на этом устройстве.
const root = document.documentElement;
const media = window.matchMedia("(prefers-color-scheme: dark)");
const current = () => root.dataset.theme || (media.matches ? "dark" : "light");
const syncLabel = (btn) => {
  btn.setAttribute("aria-label", current() === "dark" ? "Светлая тема" : "Тёмная тема");
};
document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
  syncLabel(btn);
  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("protokol-theme", next); } catch (e) { /* приватный режим */ }
    syncLabel(btn);
  });
});

// Галерея скриншотов: стрелки листают на ширину одного кадра.
document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const nav = document.querySelector(`[data-gallery-nav="${gallery.id}"]`);
  if (!nav) return;
  const step = () => (gallery.querySelector("figure")?.offsetWidth || 210) + 24;
  nav.querySelector("[data-prev]")?.addEventListener("click", () => gallery.scrollBy({ left: -step(), behavior: "smooth" }));
  nav.querySelector("[data-next]")?.addEventListener("click", () => gallery.scrollBy({ left: step(), behavior: "smooth" }));
});

// Первый экран: последний случай хронологии «записывается» — тикает время, прыгает уровень.
// Цифры декоративные; при «уменьшить движение» остаются статичными.
(() => {
  const time = document.querySelector("[data-live-time]");
  const db = document.querySelector("[data-live-db]");
  const bars = [...document.querySelectorAll("[data-live-bars] i")];
  if (!time || !db || !bars.length) return;
  const levels = bars.map((_, i) => 30 + ((i * 37) % 60));
  const draw = () => bars.forEach((b, i) => { b.style.height = `${levels[i]}%`; });
  draw();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let seconds = 12 * 60 + 47;
  setInterval(() => {
    seconds += 1;
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    time.textContent = `${m}:${s}`;
  }, 1000);
  setInterval(() => {
    const value = 56 + Math.round(Math.random() * 12);
    db.textContent = value;
    levels.shift();
    levels.push(Math.max(15, Math.min(100, (value - 45) * 4 + Math.random() * 15)));
    draw();
  }, 350);
})();
