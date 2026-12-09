document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const hero = document.querySelector(".hero");

  if (header && hero) {
    const toggleFixedHeader = () => {
      const heroBottom = hero.offsetTop + hero.offsetHeight;
      if (window.scrollY >= heroBottom) {
        header.classList.add("fixed");
      } else {
        header.classList.remove("fixed");
      }
    };

    window.addEventListener("scroll", toggleFixedHeader, { passive: true });
    toggleFixedHeader();
  }

  const burgerButton = document.querySelector(".burger-button");
  const nav = document.querySelector(".nav");

  if (burgerButton && nav) {
    burgerButton.addEventListener("click", () => {
      burgerButton.classList.toggle("active");
      nav.classList.toggle("active");
    });
  }

  const slider = document.querySelector("[data-slider-reviews]");
  if (slider) {
    const items = slider.querySelectorAll(".reviews-item");
    const prevBtn = slider.querySelector(".slider-arrows-prev");
    const nextBtn = slider.querySelector(".slider-arrows-next");
    const autoplay = slider.dataset.autoplay === "true";
    const delay = Number(slider.dataset.delay) || 5000;
    let currentIndex = 0;
    let timerId = null;

    const showSlide = (index) => {
      if (!items.length) return;
      currentIndex = (index + items.length) % items.length;
      items.forEach((item, i) => {
        item.classList.toggle("is-active", i === currentIndex);
      });
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (autoplay && items.length > 1) {
        timerId = setInterval(() => showSlide(currentIndex + 1), delay);
      }
    };

    const stopAutoplay = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    showSlide(0);
    startAutoplay();

    prevBtn?.addEventListener("click", () => {
      showSlide(currentIndex - 1);
      startAutoplay();
    });

    nextBtn?.addEventListener("click", () => {
      showSlide(currentIndex + 1);
      startAutoplay();
    });
  }
});