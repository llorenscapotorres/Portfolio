async function injectPartial(selector, path) {
  const el = document.querySelector(selector);
  if (!el) return;
  const res = await fetch(path);
  el.innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    injectPartial("#site-nav", "partials/nav.html"),
    injectPartial("#site-footer", "partials/footer.html"),
  ]);

  const page = document.body.dataset.page;
  if (page) {
    const link = document.querySelector(`.nav-links a[data-page="${page}"]`);
    if (link) link.setAttribute("aria-current", "page");
  }

  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
});
