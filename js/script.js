/* ==========================================================================
   PLAYFUL GREEN — Interactive Portfolio Script
   Beginner-friendly & modular: edit CERTIFICATES_DATA below to update
   certificates or paste your Google Drive links.
   ========================================================================== */

/**
 * 1. CERTIFICATES DATA
 * Semua sertifikat terhubung ke folder Google Drive di bawah ini.
 * Untuk mengarahkan satu sertifikat ke file spesifik, isi driveUrl-nya
 * dengan link file (mis. "https://drive.google.com/file/d/ID_FILE/view").
 * Jika driveUrl kosong, tombol otomatis membuka folder Drive.
 * Supported categories:
 * - "Web Development"
 * - "Programming"
 * - "UI/UX & Design"
 * - "Personal Development"
 * - "Other Certificates"
 */
const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1dt64zu2oVL2k3Nutt7ti_GJmTLdG42KH";

const CERTIFICATES_DATA = [
  {
    title: "Belajar Dasar Pemrograman Web",
    category: "Web Development",
    issuer: "Dicoding Indonesia · Sep 2026",
    image: "assets/certificates/cert-dicoding-web.jpg",
    driveUrl: "https://drive.google.com/file/d/1orJWdp8wem3E9F5jawUnHZvXZSqJRh5o/view?usp=sharing"
  },
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    category: "Web Development",
    issuer: "Dicoding Indonesia · Sep 2026",
    image: "assets/certificates/cert-dicoding-frontend.jpg",
    driveUrl: "https://drive.google.com/file/d/15k_q9alf_Y-Whldl0wZhM7AlLX4lRoBR/view?usp=sharing"
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    category: "Programming",
    issuer: "Dicoding Indonesia · Sep 2026",
    image: "assets/certificates/cert-dicoding-javascript.jpg",
    driveUrl: "https://drive.google.com/file/d/18KOrPiebLMfnVi6lsLgKAjE8PLd7gVcK/view?usp=sharing"
  },
  {
    title: "Belajar Back-End Pemula dengan JavaScript",
    category: "Programming",
    issuer: "Dicoding Indonesia · Okt 2026 (PDF Page 1)",
    image: "assets/certificates/cert-dicoding-backend-js.png",
    driveUrl: "https://drive.google.com/file/d/119XdRxy4p5mdHg3NnaJPu9YGH_m9rJ7e/view?usp=sharing"
  },
  {
    title: "Lomba Poster Nasional 2026",
    category: "UI/UX & Design",
    issuer: "Bale ITE Training Center x Alpha Story ID · Mar 2026",
    image: "assets/certificates/cert-lomba-poster-nasional-2026.jpg",
    driveUrl: "https://drive.google.com/file/d/1F4yKjsY99b78y05DylQvMysgNOaYlsfp/view?usp=sharing"
  },
  {
    title: "Infographic Poster Competition INSPACE 2025",
    category: "UI/UX & Design",
    issuer: "HMSI Institut Teknologi Kalimantan · Sep 2025",
    image: "assets/certificates/cert-inspace-infographic-2025.jpg",
    driveUrl: "https://drive.google.com/file/d/14H3Hseuj-tno5u6H_qO_nniqW0FxXh4P/view?usp=sharing"
  },
  {
    title: "Colorful Creations Challenge 2025",
    category: "UI/UX & Design",
    issuer: "HMM Universitas Gunadarma · 2025",
    image: "assets/certificates/cert-colorful-creations-2025.jpg",
    driveUrl: "https://drive.google.com/file/d/1MfYgN8rzZaYFcbufYEYtiYaBzi3td9un/view?usp=sharing"
  },
  {
    title: "Juara 2 Lomba Kaligrafi Isra Mi'raj 2023",
    category: "UI/UX & Design",
    issuer: "SMAN 15 Kabupaten Tangerang · 2023",
    image: "assets/certificates/cert-kaligrafi-juara2-2023.jpg",
    driveUrl: "https://drive.google.com/file/d/1M3a3KBgN8nNtLXxC0Wexy4diIu9E1E18/view?usp=sharing"
  },
  {
    title: "Belajar Strategi Pengembangan Diri",
    category: "Personal Development",
    issuer: "Dicoding Indonesia · Sep 2026",
    image: "assets/certificates/cert-dicoding-pengembangan-diri.jpg",
    driveUrl: "https://drive.google.com/file/d/1Hv6g5kLDGgkW85KRrN-KLLG7KULIINb-/view?usp=sharing"
  },
  {
    title: "Introduction to Financial Literacy",
    category: "Personal Development",
    issuer: "Dicoding Indonesia · Sep 2026",
    image: "assets/certificates/cert-dicoding-financial-literacy.jpg",
    driveUrl: "https://drive.google.com/file/d/15RXdE6TFHDSeK3a2q13K5SQqv5OvF6VF/view?usp=sharing"
  },
  {
    title: "KARIMAH — Kajian Ramadhan Ilmiah Muslimah",
    category: "Personal Development",
    issuer: "FMDKI Daerah Banggai · Feb 2026",
    image: "assets/certificates/cert-karimah-fmdki-2026.jpg",
    driveUrl: "https://drive.google.com/file/d/10_w1cPQ4RW7mdjOaPjUoIZFGzz3sw-vt/view?usp=sharing"
  },
  {
    title: "Siswa Berbakat MPLS Tahun 2021",
    category: "Personal Development",
    issuer: "SMAN 15 Kabupaten Tangerang · 2021",
    image: "assets/certificates/cert-siswa-berbakat-mpls-2021.jpg",
    driveUrl: "https://drive.google.com/file/d/1lV6qKUn9Mervabf-FKI5hO2oBVIXk3wI/view?usp=sharing"
  },
  {
    title: "Peraih Medali Perak Olimpiade Sains Nasional KSI-HP 2025 (Matematika)",
    category: "Other Certificates",
    issuer: "Puskanas · Bidang Matematika · Predikat A · Jan 2025",
    image: "assets/certificates/cert-ksi-matematika-2025.jpg",
    driveUrl: "https://drive.google.com/file/d/1IYoDzwAWT6KulYlks3pnt00QW1-VSeTT/view?usp=sharing"
  },
  {
    title: "Seminar Bootcamp Teknologi HMPS Informatika",
    category: "Other Certificates",
    issuer: "HMPS Informatika UIN SMHB · Jun 2025",
    image: "assets/certificates/cert-bootcamp-hmps-informatika.jpg",
    driveUrl: "https://drive.google.com/file/d/1Aa_U64MhiM-9FKaBS9T43VHEgs2yCLeO/view?usp=sharing"
  },
  {
    title: "Kompetisi Ilmiah PTKIN (KI-PTKIN) 2025",
    category: "UI/UX & Design",
    issuer: "FORDEK FST PTKIN & UIN Raden Fatah · Jul 2025",
    image: "assets/certificates/cert-ki-ptkin-2025.jpg",
    driveUrl: "https://drive.google.com/file/d/1FfY_Tbn_Rdwf3L07T5378AAzRhUktm1n/view?usp=sharing"
  },
  {
    title: "Kreasi Sistem Informasi (KREASINFO) 2024",
    category: "UI/UX & Design",
    issuer: "HMPS-SI UIN Datokarama Palu · 2024",
    image: "assets/certificates/cert-kreasinfo-2024.jpg",
    driveUrl: "https://drive.google.com/file/d/1jY8WCTtbFbAERkWmFJurfVwhkL8NTbCJ/view?usp=sharing"
  }
];

const CATEGORY_BADGE_CLASS = {
  "Web Development": "cert-cat-web",
  "Programming": "cert-cat-prog",
  "UI/UX & Design": "cert-cat-design",
  "Personal Development": "cert-cat-personal",
  "Other Certificates": "cert-cat-other"
};

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initIntpInteractiveChip();
  initScrollReveal();
  initLightbox();
  initCertificates();
  initContactHelpers();
  initBackToTop();
  initFooterYear();
});

/* ==========================================================================
   1B. INTERACTIVE INTP CODING & DESIGN CHIP (About Me)
   ========================================================================== */
function initIntpInteractiveChip() {
  const chip = document.getElementById("intpCodeChip");
  const moodBadge = document.getElementById("intpMoodBadge");
  if (!chip || !moodBadge) return;

  const modes = [
    { code: "if (penasaran) bikin();", mood: "Logician · Penasaran" },
    { code: "logika + estetika;", mood: "Visual Thinker" },
    { code: "while (ide) sketsa();", mood: "Eksploratif" },
    { code: "debug(masalah).desain();", mood: "INTP · Kreatif" }
  ];

  let index = 0;
  const labelEl = chip.querySelector(".chip-label");

  chip.addEventListener("click", () => {
    index = (index + 1) % modes.length;
    if (labelEl) labelEl.textContent = modes[index].code;
    moodBadge.textContent = modes[index].mood;
  });
}

/* ==========================================================================
   2. NAVIGATION & ACTIVE LINK STATE
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id], footer[id]"));

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close menu on Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Header shadow + active nav link on scroll
  function updateActiveNav() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 16);
    }

    const scrollMarker = window.scrollY + 130;
    let currentId = sections[0]?.id || "home";

    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const hrefId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", hrefId === currentId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
}

/* ==========================================================================
   3. LIGHTBOX MODAL (UI/UX Gallery, Education Photos, Certificate Preview)
   ========================================================================== */
let openLightboxFn = null;

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const backdrop = document.getElementById("lightboxBackdrop");
  const closeBtn = document.getElementById("lightboxClose");
  const imgEl = document.getElementById("lightboxImg");
  const catEl = document.getElementById("lightboxCat");
  const titleEl = document.getElementById("lightboxTitle");
  const descEl = document.getElementById("lightboxDesc");
  const extraEl = document.getElementById("lightboxExtra");

  if (!lightbox) return;

  let lastFocusedEl = null;

  function openLightbox({ src, alt, category, title, description, extraHtml = "" }) {
    lastFocusedEl = document.activeElement;
    imgEl.src = src;
    imgEl.alt = alt || title || "Preview image";
    catEl.textContent = category || "";
    catEl.style.display = category ? "inline-block" : "none";
    titleEl.textContent = title || "";
    descEl.textContent = description || "";
    extraEl.innerHTML = extraHtml;

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    imgEl.src = "";
    extraEl.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  openLightboxFn = openLightbox;

  closeBtn?.addEventListener("click", closeLightbox);
  backdrop?.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // Bind all static lightbox triggers (Education & UI/UX Gallery)
  document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      openLightbox({
        src: trigger.dataset.src || img?.src || "",
        alt: img?.alt || trigger.dataset.title || "",
        category: trigger.dataset.category || "",
        title: trigger.dataset.title || "",
        description: trigger.dataset.desc || ""
      });
    });
  });
}

/* ==========================================================================
   4. CERTIFICATES RENDERING & CATEGORY FILTERING
   ========================================================================== */
function initCertificates() {
  const certGrid = document.getElementById("certGrid");
  const filterContainer = document.getElementById("certFilters");
  if (!certGrid || !filterContainer) return;

  let activeCategory = "All";

  function isRealUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  // Link file spesifik jika ada, kalau tidak pakai folder Drive
  function resolveDriveUrl(cert) {
    return isRealUrl(cert.driveUrl) ? cert.driveUrl.trim() : DRIVE_FOLDER_URL;
  }

  function renderCertificates(category) {
    const filtered =
      category === "All"
        ? CERTIFICATES_DATA
        : CERTIFICATES_DATA.filter((item) => item.category === category);

    certGrid.innerHTML = "";

    if (filtered.length === 0) {
      certGrid.innerHTML = `<p class="noscript-note">Belum ada sertifikat pada kategori ini.</p>`;
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((cert) => {
      const card = document.createElement("article");
      card.className = "cert-card";

      const badgeClass = CATEGORY_BADGE_CLASS[cert.category] || "cert-cat-other";
      const hasDriveLink = true;

      const thumbBox = document.createElement("div");
      thumbBox.className = "cert-thumb-box";

      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "cert-thumb-btn";
      thumbBtn.setAttribute("aria-label", `Preview ${cert.title}`);
      thumbBtn.innerHTML = `<img src="${cert.image}" alt="${cert.title}" class="cert-thumb" loading="lazy">`;
      thumbBtn.addEventListener("click", () => openCertificatePreview(cert));
      thumbBox.appendChild(thumbBtn);

      const body = document.createElement("div");
      body.className = "cert-body";

      const badge = document.createElement("span");
      badge.className = `cert-cat-badge ${badgeClass}`;
      badge.textContent = cert.category;

      const title = document.createElement("h3");
      title.className = "cert-title";
      title.textContent = cert.title;

      const issuer = document.createElement("p");
      issuer.className = "cert-issuer";
      issuer.textContent = cert.issuer || "";

      const actions = document.createElement("div");
      actions.className = "cert-actions";

      if (hasDriveLink) {
        const driveLink = document.createElement("a");
        driveLink.className = "cert-view-btn";
        driveLink.href = resolveDriveUrl(cert);
        driveLink.target = "_blank";
        driveLink.rel = "noopener noreferrer";
        driveLink.innerHTML = `<span>Lihat Sertifikat</span> <span aria-hidden="true">↗</span>`;
        actions.appendChild(driveLink);
      } else {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "cert-view-btn";
        viewBtn.innerHTML = `<span>Lihat Sertifikat</span> <span aria-hidden="true">↗</span>`;
        viewBtn.addEventListener("click", () => openCertificatePreview(cert, true));
        actions.appendChild(viewBtn);
      }

      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "cert-zoom-btn";
      zoomBtn.setAttribute("aria-label", `Perbesar pratinjau ${cert.title}`);
      zoomBtn.textContent = "🔍";
      zoomBtn.addEventListener("click", () => openCertificatePreview(cert));
      actions.appendChild(zoomBtn);

      body.append(badge, title, issuer, actions);
      card.append(thumbBox, body);
      fragment.appendChild(card);
    });

    certGrid.appendChild(fragment);
  }

  function openCertificatePreview(cert, showDriveNote = false) {
    if (!openLightboxFn) return;

    const hasDrive = true;
    let extraHtml = "";

    if (hasDrive) {
      extraHtml = `
        <a href="${resolveDriveUrl(cert)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          Buka Asli di Google Drive ↗
        </a>
      `;
    } else if (showDriveNote) {
      extraHtml = `
        <div class="lightbox-drive-note">
          <strong>Placeholder tautan Google Drive:</strong> Tempel link Google Drive Anda ke bagian <code>driveUrl</code> untuk <em>"${cert.title}"</em> di dalam file <code>js/script.js</code> agar pengunjung langsung diarahkan ke file Drive Anda.
        </div>
      `;
    }

    openLightboxFn({
      src: cert.image,
      alt: cert.title,
      category: cert.category,
      title: cert.title,
      description: cert.issuer || "",
      extraHtml
    });
  }

  // Filter click listeners
  filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "All";

      filterContainer.querySelectorAll(".filter-btn").forEach((other) => {
        const isSelected = other === btn;
        other.classList.toggle("active", isSelected);
        other.setAttribute("aria-selected", String(isSelected));
      });

      renderCertificates(activeCategory);
    });
  });

  renderCertificates(activeCategory);
}

/* ==========================================================================
   5. SCROLL REVEAL ANIMATION (Safe fallback if animations disabled)
   ========================================================================== */
function initScrollReveal() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("js-animate");
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: "0px 0px 80px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));

  // Ensure elements above or near current scroll position reveal immediately
  function revealVisibleNow() {
    revealEls.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        el.classList.add("is-visible");
        observer.unobserve(el);
      }
    });
  }

  window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 150));
  revealVisibleNow();
}

/* ==========================================================================
   6. CONTACT HELPERS, BACK TO TOP, & FOOTER YEAR
   ========================================================================== */
function initContactHelpers() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const feedback = document.getElementById("copyFeedback");
  if (!copyBtn || !feedback) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "intannurjanah3001@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = `Alamat ${email} berhasil disalin!`;
    } catch {
      feedback.textContent = `Email: ${email}`;
    }

    setTimeout(() => {
      feedback.textContent = "";
    }, 3200);
  });
}

function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");
  if (!backToTopBtn) return;

  window.addEventListener(
    "scroll",
    () => {
      backToTopBtn.classList.toggle("visible", window.scrollY > 450);
    },
    { passive: true }
  );

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
