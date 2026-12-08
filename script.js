const overlay = document.getElementById("menuOverlay");
const openMenu = () => {
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("menu-open");
};
const closeMenu = () => {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
};
document.getElementById("menuOpen").addEventListener("click", openMenu);
document.getElementById("menuClose").addEventListener("click", closeMenu);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeMenu();
});
document
  .querySelectorAll(".menu-panel a")
  .forEach((a) => a.addEventListener("click", closeMenu));
const toggle = document.getElementById("productsToggle"),
  links = document.getElementById("productLinks");
toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  links.classList.toggle("show", !expanded);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
document
  .getElementById("backTop")
  .addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  ); 

const heroSlider = document.getElementById("heroSlider");
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll("#heroDots button");

const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;
const totalSlides = heroSlides.length;


function showSlide(index) {

    currentSlide = (index + totalSlides) % totalSlides;

    heroSlider.scrollTo({
        left: currentSlide * heroSlider.clientWidth,
        behavior: "smooth"
    });

    updateDots();
}


function updateDots() {

    heroDots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentSlide
        );

        dot.setAttribute(
            "aria-pressed",
            String(index === currentSlide)
        );
    });
}


prevSlide.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});


nextSlide.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});


heroDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showSlide(index);
    });

});


heroSlider.addEventListener("scroll", () => {

    currentSlide = Math.round(
        heroSlider.scrollLeft / heroSlider.clientWidth
    );

    updateDots();

}, { passive: true });


window.addEventListener("resize", () => {

    heroSlider.scrollTo({
        left: currentSlide * heroSlider.clientWidth,
        behavior: "instant"
    });

});

updateDots();

document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("searchInput").value.trim();
  if (q)
    document
      .getElementById("collections")
      .scrollIntoView({ behavior: "smooth" });
});

const newsletterForm = document.getElementById("newsletterForm");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("newsletterStatus").textContent =
    "Newsletter signup is not connected yet. Please contact info@ledwell.in for updates.";
});
