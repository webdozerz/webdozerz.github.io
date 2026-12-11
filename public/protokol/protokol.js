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
  const step = () => (gallery.querySelector("figure")?.offsetWidth || 230) + 20;
  nav.querySelector("[data-prev]")?.addEventListener("click", () => gallery.scrollBy({ left: -step(), behavior: "smooth" }));
  nav.querySelector("[data-next]")?.addEventListener("click", () => gallery.scrollBy({ left: step(), behavior: "smooth" }));
});
