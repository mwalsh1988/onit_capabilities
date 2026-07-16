const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealEls.forEach((el) => observer.observe(el));

const featuredProduct = document.querySelector("#featuredProduct");
const featuredCaption = document.querySelector("#featuredCaption");
const galleryButtons = document.querySelectorAll(".gallery-button");

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    galleryButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    featuredProduct.src = button.dataset.image;
    featuredProduct.alt = button.textContent.trim() + " ONIT product image";
    featuredCaption.textContent = button.dataset.caption;
  });
});