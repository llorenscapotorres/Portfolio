document.addEventListener("DOMContentLoaded", () => {
  const fadeEls = document.querySelectorAll(".fade-in");
  if (fadeEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    fadeEls.forEach((el) => observer.observe(el));
  }

  const revealBtn = document.getElementById("reveal-phone");
  if (revealBtn) {
    revealBtn.addEventListener("click", () => {
      const parts = ["+34", "674", "287", "529"];
      const number = parts.join(" ");
      const valueEl = document.getElementById("phone-value");
      valueEl.textContent = number;
      revealBtn.remove();
      const link = document.createElement("a");
      link.href = `tel:${parts.join("").replace("+", "+")}`;
      link.textContent = "Call / WhatsApp";
      link.className = "repo-link";
      link.style.marginTop = "0.6rem";
      link.style.display = "inline-block";
      valueEl.after(link);
    });
  }
});
