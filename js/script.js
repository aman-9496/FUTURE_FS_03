/**
 * Sunrise Cafe — Client-Side Interactions
 * Digital Growth Website | Full Stack Web Development Internship Project
 *
 * Features: mobile nav, scroll animations, stats counter, testimonial slider,
 * menu tabs, gallery lightbox, contact form validation, open/closed status
 */

// Mobile navigation toggle with animated hamburger
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

if (menuButton && nav) {
  const closeNav = () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeNav();
    }
  });
}

// Sticky header shadow on scroll
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// Back to top button
const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
  const toggleBackToTop = () => {
    backToTop.hidden = window.scrollY < 400;
  };

  toggleBackToTop();
  window.addEventListener("scroll", toggleBackToTop, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Fade in elements on scroll using IntersectionObserver
const fadeElements = document.querySelectorAll(".fade-in");
if ("IntersectionObserver" in window && fadeElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeElements.forEach((el) => observer.observe(el));
} else {
  fadeElements.forEach((el) => el.classList.add("visible"));
}

// Animated stat counters
const statNumbers = document.querySelectorAll(".stat-number");
if (statNumbers.length && "IntersectionObserver" in window) {
  const animateCounter = (el) => {
    const target = Number(el.dataset.target);
    const suffixEl = el.nextElementSibling;
    const hasDecimalSuffix = suffixEl?.classList.contains("stat-suffix") && suffixEl.textContent === ".9";
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(target * eased);
      el.textContent = String(value);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else if (hasDecimalSuffix) {
        el.textContent = String(target);
      }
    };

    requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  statNumbers.forEach((el) => statsObserver.observe(el));
}

// Testimonial auto-slider
const testimonialTrack = document.getElementById("testimonial-track");
const testimonialDots = document.querySelectorAll(".testimonial-dot");

if (testimonialTrack && testimonialDots.length) {
  const slides = testimonialTrack.querySelectorAll(".testimonial");
  let currentIndex = 0;
  let autoTimer;

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === currentIndex);
    });
    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === currentIndex);
    });
  };

  const startAutoPlay = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => showSlide(currentIndex + 1), 5000);
  };

  testimonialDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.index));
      startAutoPlay();
    });
  });

  showSlide(0);
  startAutoPlay();
}

// Menu category tabs
const menuTabs = document.querySelectorAll(".menu-tab");
const menuPanels = document.querySelectorAll(".menu-panel");

if (menuTabs.length && menuPanels.length) {
  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;
      menuTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      menuPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.id === target);
      });
    });
  });
}

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox?.querySelector(".lightbox-image");
const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
const galleryTriggers = document.querySelectorAll(".gallery-trigger");

if (lightbox && lightboxImage && lightboxCaption && lightboxClose) {
  const openLightbox = (img, caption) => {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImage.src = "";
    document.body.style.overflow = "";
  };

  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      const caption =
        trigger.closest(".gallery-item")?.querySelector("figcaption")?.textContent || "";
      if (img) openLightbox(img, caption);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

// Open / closed status on contact page
const openNowEl = document.getElementById("open-now");
if (openNowEl) {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  const schedule = {
    0: { open: 8 * 60, close: 18 * 60 },
    1: { open: 7 * 60, close: 20 * 60 },
    2: { open: 7 * 60, close: 20 * 60 },
    3: { open: 7 * 60, close: 20 * 60 },
    4: { open: 7 * 60, close: 20 * 60 },
    5: { open: 7 * 60, close: 20 * 60 },
    6: { open: 8 * 60, close: 21 * 60 },
  };

  const today = schedule[day];
  const isOpen = minutes >= today.open && minutes < today.close;

  openNowEl.textContent = isOpen
    ? "We are open now — stop by for a fresh brew!"
    : "We are currently closed. See hours below.";
  openNowEl.classList.add(isOpen ? "is-open" : "is-closed");
}

// Dynamic year for footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Contact form client-side validation and success feedback
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const subject = (formData.get("subject") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please complete all required fields.";
      formMessage.style.color = "#b42318";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "#b42318";
      return;
    }

    formMessage.textContent =
      "Thank you for contacting Sunrise Cafe. We will respond shortly.";
    formMessage.style.color = "#166534";
    contactForm.reset();
  });
}
