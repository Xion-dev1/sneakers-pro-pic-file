/* ============================================================
   KickzHub — Portfolio-Grade JavaScript
   Features:
   - Proper image sliders with smooth fade transitions
   - Scroll reveal animations
   - Navbar scroll effect
   - Cart notification toast
   - Quantity input guard
   ============================================================ */
// -Open and close navbar menu on mobile
const toggle = document.getElementById("menuToggle");
const menu = document.getElementById("mobileMenu");

toggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  toggle.classList.toggle("open", isOpen);
  toggle.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("DOMContentLoaded", () => {
  /* ──────────────────────────────────────────
     1. SLIDER FACTORY
     Creates an isolated slider instance from
     a container element. Supports fade transitions.
  ────────────────────────────────────────── */
  function createSlider({
    wrapperSelector,
    imgSelector,
    prevSelector,
    nextSelector,
    autoplay = true,
    interval = 3500,
  }) {
    const wrapper = document.querySelector(wrapperSelector);
    if (!wrapper) return;

    const images = wrapper.querySelectorAll(imgSelector);
    const prevBtn = document.querySelector(prevSelector);
    const nextBtn = document.querySelector(nextSelector);

    if (!images.length) return;

    let currentIndex = 0;
    let autoTimer = null;

    function showSlide(index) {
      // Wrap index
      if (index >= images.length) index = 0;
      if (index < 0) index = images.length - 1;
      currentIndex = index;

      images.forEach((img, i) => {
        img.classList.toggle("active-slide", i === currentIndex);
      });
    }

    function startAutoplay() {
      if (!autoplay) return;
      autoTimer = setInterval(() => showSlide(currentIndex + 1), interval);
    }

    function stopAutoplay() {
      clearInterval(autoTimer);
    }

    // Init
    showSlide(0);
    startAutoplay();

    // Pause on hover
    wrapper.addEventListener("mouseenter", stopAutoplay);
    wrapper.addEventListener("mouseleave", startAutoplay);

    // Button controls
    prevBtn?.addEventListener("click", () => {
      stopAutoplay();
      showSlide(currentIndex - 1);
      startAutoplay();
    });

    nextBtn?.addEventListener("click", () => {
      stopAutoplay();
      showSlide(currentIndex + 1);
      startAutoplay();
    });

    // Swipe support (touch devices)
    let touchStartX = 0;
    wrapper.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    wrapper.addEventListener(
      "touchend",
      (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          stopAutoplay();
          showSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
          startAutoplay();
        }
      },
      { passive: true },
    );
  }

  /* ──────────────────────────────────────────
     2. INIT SLIDERS
  ────────────────────────────────────────── */

  // Adidas slider — targets .slider .slider-img
  createSlider({
    wrapperSelector: ".slider .slider-img",
    imgSelector: "img",
    prevSelector: ".slider .prevBtn",
    nextSelector: ".slider .nextBtn",
    autoplay: true,
    interval: 3500,
  });

  // LV slider — targets .lv-container .lv-slider
  createSlider({
    wrapperSelector: ".lv-container .lv-slider",
    imgSelector: "img",
    prevSelector: ".prev-btn1",
    nextSelector: ".next-btn1",
    autoplay: true,
    interval: 4000,
  });

  // Gucci slider — targets .slider-container .slider-img
  createSlider({
    wrapperSelector: ".slider-container .slider-img",
    imgSelector: "img",
    prevSelector: ".slider-container .prevBtn",
    nextSelector: ".slider-container .nextBtn",
    autoplay: true,
    interval: 3800,
  });

  /* ──────────────────────────────────────────
     3. NAVBAR SCROLL EFFECT
     Darkens navbar background on scroll
  ────────────────────────────────────────── */
  const navbar = document.querySelector(".nav-container");

  if (navbar) {
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 60) {
          navbar.style.background = "rgba(10, 10, 10, 0.97)";
          navbar.style.boxShadow = "0 2px 32px rgba(0,0,0,0.8)";
        } else {
          navbar.style.background = "rgba(10, 10, 10, 0.85)";
          navbar.style.boxShadow = "0 2px 24px rgba(0,0,0,0.5)";
        }
      },
      { passive: true },
    );
  }

  /* ──────────────────────────────────────────
     4. SCROLL REVEAL
     Adds .reveal class to animatable elements,
     then uses IntersectionObserver to fire .visible
  ────────────────────────────────────────── */
  const revealTargets = [
    ".best-sellers",
    ".best-sellers1",
    ".best-sellers2",
    ".best-sellers3",
    ".best-sellers4",
    ".best-sellers5",
    ".best-sellers6",
    ".best-sellers7",
    ".grid-box",
    ".gridbox1",
    ".gridbox2",
    ".gridbox3",
    ".gridbox4",
    ".gridbox5",
    ".gridbox6",
    ".gridbox7",
    ".flex-item",
    ".lv-specs",
    ".lvl-text",
    ".newsletter-container",
    ".footer-section",
  ];

  revealTargets.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${i * 60}ms`;
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ──────────────────────────────────────────
     5. TOAST NOTIFICATION
     Shown when Add to Cart / Buy Now is clicked
  ────────────────────────────────────────── */
  function showToast(message, type = "cart") {
    // Remove existing toast
    const existing = document.getElementById("kh-toast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "kh-toast";

    const icon =
      type === "cart"
        ? "fa-cart-shopping"
        : type === "wishlist"
          ? "fa-heart"
          : "fa-check";

    const color =
      type === "cart" ? "#157a7e" : type === "wishlist" ? "#e03e3e" : "#c9a84c";

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> ${message}`;

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "32px",
      right: "32px",
      background: "#1a1d24",
      color: "#f4f4f0",
      border: `1px solid ${color}`,
      borderLeft: `4px solid ${color}`,
      borderRadius: "8px",
      padding: "14px 22px",
      fontSize: "14px",
      fontFamily: "'Poppins', sans-serif",
      fontWeight: "500",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      zIndex: "9999",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      opacity: "0",
      transform: "translateY(20px)",
      transition: "opacity 0.35s ease, transform 0.35s ease",
      maxWidth: "320px",
    });

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
      });
    });

    // Animate out and remove
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  /* ──────────────────────────────────────────
     6. BUTTON EVENT DELEGATION
     Handles cart/buy/watchlist clicks globally
  ────────────────────────────────────────── */
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.classList.contains("cartbtn") || btn.id === "cartbtn") {
      showToast("Added to cart!", "cart");
    } else if (
      btn.classList.contains("watchlistbtn") ||
      btn.id === "watchlistbtn"
    ) {
      showToast("Saved to wishlist", "wishlist");
    } else if (btn.classList.contains("contactbtn") || btn.id === "buybtn") {
      showToast("Proceeding to checkout…", "buy");
    } else if (btn.type === "submit") {
      // Newsletter
      const form = btn.closest("form");
      const input = form?.querySelector("input[type='email']");
      if (input?.value) {
        showToast("You're subscribed! 🎉", "buy");
        input.value = "";
        e.preventDefault();
      }
    }
  });

  /* ──────────────────────────────────────────
     7. QUANTITY INPUT GUARD
     Prevents values below 1 or above 10
  ────────────────────────────────────────── */
  document.querySelectorAll("input[type='number']").forEach((input) => {
    input.addEventListener("change", () => {
      const min = parseInt(input.min) || 1;
      const max = parseInt(input.max) || 99;
      if (parseInt(input.value) < min) input.value = min;
      if (parseInt(input.value) > max) input.value = max;
    });
  });

  /* ──────────────────────────────────────────
     8. HERO "SHOP NOW" SMOOTH SCROLL
  ────────────────────────────────────────── */
  const heroBtn = document.querySelector(".hero-text button");
  if (heroBtn) {
    heroBtn.addEventListener("click", () => {
      const target = document.querySelector("#features");
      target?.scrollIntoView({ behavior: "smooth" });
    });
  }
});
