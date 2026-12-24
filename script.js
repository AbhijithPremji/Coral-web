document.addEventListener("DOMContentLoaded", () => {
  // -1. 2-Second Coral Reef Preloader
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("is-hidden");
    }, 2000);
  }

  // 0. Hero Background Carousel
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".carousel-dot");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");
  let currentSlide = 0;
  let carouselTimer = null;

  const heroSubtitle = document.querySelector(".hero-subtitle");

  function showSlide(index) {
    if (!heroSlides.length) return;
    currentSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });
    heroDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });

    if (heroSubtitle) {
      heroSubtitle.classList.remove("is-switching");
      void heroSubtitle.offsetWidth;
      heroSubtitle.classList.add("is-switching");
    }
  }

  function startCarousel() {
    if (heroSlides.length <= 1) return;
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 5500);
  }

  if (heroPrevBtn) {
    heroPrevBtn.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      startCarousel();
    });
  }

  if (heroNextBtn) {
    heroNextBtn.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      startCarousel();
    });
  }

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-slide"));
      if (!Number.isNaN(idx)) {
        showSlide(idx);
        startCarousel();
      }
    });
  });

  startCarousel();

  // 0b. Subtle Ice / Frost Crystals Across Hero Carousel
  const heroIceLayer = document.getElementById("heroIceLayer");
  if (heroIceLayer) {
    const flakeCount = 24;
    const crystalSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="3.34" y1="7" x2="20.66" y2="17"/><line x1="3.34" y1="17" x2="20.66" y2="7"/><polyline points="9.5 4.5 12 7 14.5 4.5"/><polyline points="9.5 19.5 12 17 14.5 19.5"/><polyline points="5.5 10.5 7.5 7.5 4.5 6.5"/><polyline points="18.5 13.5 16.5 16.5 19.5 17.5"/></svg>';

    for (let i = 0; i < flakeCount; i += 1) {
      const flake = document.createElement("span");
      flake.className = "ice-flake";
      flake.innerHTML = crystalSvg;
      const size = (8 + Math.random() * 8).toFixed(1);
      const left = (Math.random() * 100).toFixed(2);
      const duration = (9 + Math.random() * 8).toFixed(2);
      const delay = (-Math.random() * 12).toFixed(2);
      const drift = `${(-28 + Math.random() * 64).toFixed(0)}px`;
      const spin = `${(-180 + Math.random() * 360).toFixed(0)}deg`;
      const opacity = (0.28 + Math.random() * 0.42).toFixed(2);

      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${left}%`;
      flake.style.animationDuration = `${duration}s`;
      flake.style.animationDelay = `${delay}s`;
      flake.style.setProperty("--flake-drift", drift);
      flake.style.setProperty("--flake-spin", spin);
      flake.style.setProperty("--flake-opacity", opacity);

      heroIceLayer.appendChild(flake);
    }
  }

  // 1. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // 2. Gala Menu Category Tabs
  const menuTabs = document.querySelectorAll(".menu-tab");
  const menuPanels = document.querySelectorAll(".menu-list");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      menuTabs.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const target = tab.getAttribute("data-menu");
      const activeList = document.getElementById(`menu-${target}`);

      menuPanels.forEach((panel) => {
        panel.hidden = true;
        panel.classList.remove("is-entering");
      });

      if (activeList) {
        activeList.hidden = false;
        void activeList.offsetWidth;
        activeList.classList.add("is-entering");
      }
    });
  });

  // 4. Button Click Wave & Pop Animation
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.remove("is-clicked");
      void button.offsetWidth;
      button.classList.add("is-clicked");

      if (
        button.matches(".header-actions .btn, .drawer-cta") &&
        !button.disabled
      ) {
        button.classList.remove("is-popping");
        void button.offsetWidth;
        button.classList.add("is-popping");
      }
    });
  });

  const partySelect = document.getElementById("partySize");
  const estimatedTotalEl = document.getElementById("estimatedTotal");

  const pricePerGuest = 1800;

  function updateEstimatedTotal() {
    if (!partySelect || !estimatedTotalEl) return;
    const guests = Number(partySelect.value) || 2;
    const total = pricePerGuest * guests;
    estimatedTotalEl.textContent =
      partySelect.value === "8"
        ? `₹${total.toLocaleString("en-IN")}++ onwards`
        : `₹${total.toLocaleString("en-IN")}++`;
    estimatedTotalEl.classList.remove("is-updated");
    void estimatedTotalEl.offsetWidth;
    estimatedTotalEl.classList.add("is-updated");
  }

  if (partySelect) {
    partySelect.addEventListener("change", updateEstimatedTotal);
  }

  updateEstimatedTotal();  

  // 5. Reservation Form Submission & Confirmation Modal
  const reservationForm = document.getElementById("reservationForm");
  const reservationClosedNotice = document.getElementById("reservationClosedNotice");
  const formError = document.getElementById("formError");
  const confirmationModal = document.getElementById("confirmationModal");
  const modalDetails = document.getElementById("modalDetails");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");

  // Cutoff: 31st December 2026 at 3:00 PM IST (+05:30)
  const reservationCutoff = new Date("2026-12-31T15:00:00+05:30").getTime();

  function isReservationsClosed() {
    return Date.now() >= reservationCutoff;
  }

  function applyReservationCutoff() {
    if (!reservationForm) return false;
    const closed = isReservationsClosed();
    if (!closed) return false;

    reservationForm.classList.add("is-closed");
    if (reservationClosedNotice) reservationClosedNotice.hidden = false;

    reservationForm
      .querySelectorAll("input, select, textarea, button[type='submit']")
      .forEach((field) => {
        field.disabled = true;
      });

    const submitBtn = reservationForm.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.textContent = "Online Reservations Closed";
    }
    return true;
  }

  applyReservationCutoff();
  setInterval(applyReservationCutoff, 30000);

  function closeModal() {
    if (confirmationModal) {
      confirmationModal.hidden = true;
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeModal);
  if (confirmationModal) {
    confirmationModal.addEventListener("click", (event) => {
      if (event.target === confirmationModal) closeModal();
    });
  }

  if (reservationForm) {
    const submitBtn = reservationForm.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        if (submitBtn.disabled) return;
        submitBtn.classList.remove("is-popping");
        void submitBtn.offsetWidth;
        submitBtn.classList.add("is-popping");
      });
    }

    reservationForm.querySelectorAll("select").forEach((selectEl) => {
      selectEl.addEventListener("change", () => {
        selectEl.classList.remove("is-selected-flash");
        void selectEl.offsetWidth;
        selectEl.classList.add("is-selected-flash");
        setTimeout(() => {
          selectEl.classList.remove("is-selected-flash");
        }, 420);
      });
    });

    reservationForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (applyReservationCutoff()) {
        return;
      }

      const guestName = document.getElementById("guestName").value.trim();
      const guestEmail = document.getElementById("guestEmail").value.trim();
      const guestPhone = document.getElementById("guestPhone").value.trim();
      const partySize = partySelect.value;
      const arrivalTime = document.getElementById("arrivalTime").value;
      const menuPreference = document.getElementById("menuPreference").value;
      const totalText = estimatedTotalEl.textContent;

      if (!guestName || !guestEmail || !guestPhone) {
        formError.textContent =
          "Please enter your full name, email address, and phone number to confirm.";
        formError.hidden = false;
        return;
      }

      if (!guestEmail.includes("@") || !guestEmail.includes(".")) {
        formError.textContent = "Please provide a valid email address.";
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      const refCode = `CR-${Math.floor(100000 + Math.random() * 900000)}`;

      const partyLabel =
        partySize === "8"
          ? "8+ Guests"
          : partySize === "1"
            ? "1 Guest"
            : `${partySize} Guests`;

      modalDetails.innerHTML = `
        <div class="modal-detail-row"><span>Reference</span><strong>${refCode}</strong></div>
        <div class="modal-detail-row"><span>Guest</span><strong>${guestName}</strong></div>
        <div class="modal-detail-row"><span>Party Size</span><strong>${partyLabel}</strong></div>
        <div class="modal-detail-row"><span>Arrival</span><strong>${arrivalTime}</strong></div>
        <div class="modal-detail-row"><span>Menu</span><strong>${menuPreference}</strong></div>
        <div class="modal-detail-row"><span>Estimated Total</span><strong>${totalText}</strong></div>
      `;

      confirmationModal.hidden = false;
      reservationForm.reset();
      updateEstimatedTotal();
    });
  }

  // 6. Subtle Scroll Reveal for Subtitles, Headers, Form & Cards
  const revealTargets = document.querySelectorAll(
    ".section-header, .section-desc, .reservation-lead, .reservation-form, .exp-card, .gala-price-card, .tier-card, .menu-photo-frame, .sommelier-note"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
});

