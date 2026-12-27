/**
 * =====================================================================
 * KSD Digital Studio — Christian Wedding Invitation Interactive Script
 * =====================================================================
 * Lightweight vanilla JavaScript powering:
 *  - Dynamic config hydration (English & Tamil)
 *  - Welcome screen opening transition
 *  - Gentle floating flower petals (respects prefers-reduced-motion)
 *  - Live countdown timer
 *  - Scroll reveal animations
 *  - Photo gallery & lightbox viewer
 *  - Optional background music toggle (never autoplays)
 *  - Back-to-top button
 */

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.WEDDING_CONFIG;
  if (cfg) {
    applyConfiguration(cfg);
  }

  initWelcomeScreen();
  initFloatingPetals();
  initCountdown(cfg?.ceremony?.isoDateTime || "2027-02-20T10:00:00+05:30");
  initScrollReveal();
  initGalleryLightbox(cfg?.gallery || []);
  initMusicControl(cfg?.music?.src);
  initBackToTop();
});

/* ---------- 1. Hydrate Content from config.js ---------- */
function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function applyConfiguration(cfg) {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const val = getNestedValue(cfg, el.getAttribute("data-config"));
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  const groomPhoto = document.getElementById("groom-photo");
  if (groomPhoto && cfg.couple?.groom?.photo) {
    groomPhoto.src = cfg.couple.groom.photo;
    groomPhoto.alt = `${cfg.couple.groom.nameEn} — Groom`;
  }

  const bridePhoto = document.getElementById("bride-photo");
  if (bridePhoto && cfg.couple?.bride?.photo) {
    bridePhoto.src = cfg.couple.bride.photo;
    bridePhoto.alt = `${cfg.couple.bride.nameEn} — Bride`;
  }

  const ceremonyMap = document.getElementById("ceremony-map-link");
  if (ceremonyMap && cfg.ceremony?.mapUrl) {
    ceremonyMap.href = cfg.ceremony.mapUrl;
  }

  const receptionMap = document.getElementById("reception-map-link");
  if (receptionMap && cfg.reception?.mapUrl) {
    receptionMap.href = cfg.reception.mapUrl;
  }
}

/* ---------- 2. Welcome Screen Opening ---------- */
function initWelcomeScreen() {
  const welcome = document.getElementById("welcome-screen");
  const openBtn = document.getElementById("open-invitation-btn");
  if (!welcome || !openBtn) return;

  document.body.classList.add("locked");

  openBtn.addEventListener("click", () => {
    welcome.classList.add("is-open");
    document.body.classList.remove("locked");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- 3. Gentle Floating Petals ---------- */
function initFloatingPetals() {
  const container = document.getElementById("petals-container");
  if (!container) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const isMobile = window.innerWidth < 720;
  const petalCount = isMobile ? 10 : 18;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";

    const size = 9 + Math.random() * 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 0.7}px`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${11 + Math.random() * 10}s`;
    petal.style.animationDelay = `${Math.random() * 12}s`;
    petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);

    container.appendChild(petal);
  }
}

/* ---------- 4. Live Countdown Timer ---------- */
function initCountdown(isoTarget) {
  const targetMs = new Date(isoTarget).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  const grid = document.getElementById("countdown-grid");
  const complete = document.getElementById("countdown-complete");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function update() {
    const now = Date.now();
    const diff = targetMs - now;

    if (diff <= 0) {
      grid?.classList.add("hidden");
      complete?.classList.remove("hidden");
      return false;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(minutes);
    secsEl.textContent = pad(seconds);
    return true;
  }

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
}

/* ---------- 5. Scroll Reveal Animations ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- 6. Gallery & Lightbox ---------- */
function initGalleryLightbox(items) {
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const btnClose = document.getElementById("lightbox-close");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");

  if (!grid || !items.length) return;

  let currentIndex = 0;

  grid.innerHTML = "";
  items.forEach((item, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", `View ${item.captionEn}`);

    figure.innerHTML = `
      <img src="${item.src}" alt="${item.captionEn}" loading="lazy" />
      <figcaption class="gallery-caption">${item.captionEn}</figcaption>
    `;

    figure.addEventListener("click", () => openLightbox(index));
    figure.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });

    grid.appendChild(figure);
  });

  function showImage(index) {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.captionEn;
    lbCaption.textContent = item.captionEn;
  }

  function openLightbox(index) {
    showImage(index);
    lightbox.classList.remove("hidden");
    document.body.classList.add("locked");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.classList.remove("locked");
  }

  btnClose?.addEventListener("click", closeLightbox);
  btnPrev?.addEventListener("click", () => showImage(currentIndex - 1));
  btnNext?.addEventListener("click", () => showImage(currentIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "ArrowRight") showImage(currentIndex + 1);
  });
}

/* ---------- 7. Optional Background Music Control ---------- */
function initMusicControl(src) {
  const audio = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle");
  const label = document.getElementById("music-status-label");
  const iconPlay = toggleBtn?.querySelector(".icon-play");
  const iconPause = toggleBtn?.querySelector(".icon-pause");

  if (!audio || !toggleBtn) return;
  if (src) {
    const source = audio.querySelector("source");
    if (source) source.src = src;
  }

  let isPlaying = false;

  toggleBtn.addEventListener("click", async () => {
    if (!isPlaying) {
      try {
        await audio.play();
        isPlaying = true;
        iconPlay?.classList.add("hidden");
        iconPause?.classList.remove("hidden");
        if (label) label.textContent = "Pause";
        toggleBtn.setAttribute("aria-label", "Pause background music");
      } catch {
        if (label) label.textContent = "Add MP3";
        toggleBtn.setAttribute(
          "title",
          "Place an MP3 file at assets/music/wedding-theme.mp3 to enable background music."
        );
      }
    } else {
      audio.pause();
      isPlaying = false;
      iconPlay?.classList.remove("hidden");
      iconPause?.classList.add("hidden");
      if (label) label.textContent = "Music";
      toggleBtn.setAttribute("aria-label", "Play background music");
    }
  });
}

/* ---------- 8. Back to Top Button ---------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 420) {
        btn.classList.remove("hidden");
      } else {
        btn.classList.add("hidden");
      }
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
