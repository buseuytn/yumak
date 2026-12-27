// Mobil menü
const menu = document.getElementById("menu");
menu.addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});
document.getElementById("year").textContent = new Date().getFullYear();

// Ürün filtreleme
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("on", b === button));
    document.querySelectorAll(".card").forEach((card) => {
      const f = button.dataset.filter;
      card.hidden = f !== "all" && card.dataset.cat !== f;
    });
  });
});

// Form doğrulama
const form = document.getElementById("form");
if (form) {
  const product = new URLSearchParams(location.search).get("urun");
  if (product) form.elements.message.value = `${product} sipariş etmek istiyorum.`;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll("input, textarea").forEach((field) => {
      const value = field.value.trim();
      let error = "";
      if (!value) error = "Bu alan boş bırakılamaz.";
      else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        error = "Geçerli bir e-posta gir (ornek@site.com).";
      field.nextElementSibling.textContent = error;
      field.classList.toggle("invalid", Boolean(error));
      if (error) valid = false;
    });
    const status = document.getElementById("status");
    status.textContent = valid ? "Mesajın başarıyla gönderildi!" : "";
    if (valid) form.reset();
    else alert("Lütfen işaretli alanları düzelt.");
  });
}

// Koyu / açık mod
const themeButton = document.getElementById("theme");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Açık mod" : "Koyu mod";
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});
