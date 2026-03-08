// Lightweight scroll-based animations, smooth nav scroll and festive micro-interactions

document.addEventListener("DOMContentLoaded", () => {
  // IntersectionObserver for reveal animations
  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.16,
          }
        )
      : null;

  document
    .querySelectorAll(
      ".section, .invite-card-lg, .occasion-card, .pricing-card, .portfolio-card, .stat-card"
    )
    .forEach((el) => {
      el.classList.add("reveal");
      if (observer) observer.observe(el);
    });

  // Generate floating petals for all .petals-layer containers
  const PETAL_COUNT_PER_SECTION = 16;
  const PETAL_COLORS = [
    "radial-gradient(circle at 30% 20%, #ffe8f0, #ffb3c7 60%, #f26b8d)", // pink
    "radial-gradient(circle at 30% 20%, #fff3d0, #ffc266 60%, #f4a018)", // saffron
    "radial-gradient(circle at 30% 20%, #fff7e0, #f6d28b 60%, #d4a857)", // gold
    "radial-gradient(circle at 30% 20%, #e9f3ff, #b3d9ff 60%, #1c3d7a)", // blue
  ];

  document.querySelectorAll(".petals-layer").forEach((layer) => {
    const rect = layer.getBoundingClientRect();
    const width = rect.width || window.innerWidth;

    for (let i = 0; i < PETAL_COUNT_PER_SECTION; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      const startX = Math.random() * width;
      const delay = Math.random() * -20;
      const duration = 16 + Math.random() * 8;
      const color =
        PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];

      petal.style.left = `${startX}px`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.background = color;

      layer.appendChild(petal);
    }
  });

  // Header-aware smooth scrolling for nav links and in-page CTAs
  const header = document.querySelector(".site-header");

  function getHeaderOffset() {
    return header ? header.offsetHeight + 8 : 0;
  }

  function smoothScrollToId(id) {
    const target = document.querySelector(id);
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const absoluteTop = rect.top + window.pageYOffset;
    const offset = getHeaderOffset();

    window.scrollTo({
      top: absoluteTop - offset,
      behavior: "smooth",
    });
  }

  document
    .querySelectorAll('.main-nav a[href^="#"], a.btn.btn-secondary[href^="#"]')
    .forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        event.preventDefault();
        smoothScrollToId(href);
      });
    });

  // Scrollspy for main navigation
  const sections = Array.from(
    document.querySelectorAll(
      "section[id='designs'], section[id='occasions'], section[id='how-it-works'], section[id='pricing'], section[id='contact']"
    )
  );
  const navLinks = Array.from(
    document.querySelectorAll(".main-nav a[href^='#']")
  );

  function updateActiveNav() {
    const scrollY = window.pageYOffset;
    const offset = getHeaderOffset();

    let currentId = null;
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top + window.pageYOffset - offset - 40;
      if (scrollY >= sectionTop) {
        currentId = `#${section.id}`;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href === currentId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  updateActiveNav();
  window.addEventListener("scroll", updateActiveNav);

  // Confetti bursts on WhatsApp interactions
  function createConfettiBurst(x, y) {
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    document.body.appendChild(layer);

    const colors = [
      "#f4a018",
      "#d4a857",
      "#ff5f6d",
      "#ffe4ef",
      "#1c3d7a",
      "#8c1132",
    ];

    const PIECES = 24;
    for (let i = 0; i < PIECES; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";

      const angle = (Math.random() * Math.PI * 2) / 1.5; // forward cone
      const distance = 40 + Math.random() * 60;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * -distance;

      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      piece.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty("--dx", `${dx}px`);
      piece.style.setProperty("--dy", `${dy}px`);

      layer.appendChild(piece);
    }

    setTimeout(() => {
      document.body.removeChild(layer);
    }, 1000);
  }

  function attachWhatsAppConfetti() {
    const waSelectors =
      "a[href*='wa.me']:not([data-no-confetti]), .floating-whatsapp";
    const targets = document.querySelectorAll(waSelectors);

    targets.forEach((el) => {
      el.addEventListener("click", (event) => {
        const rect = el.getBoundingClientRect();
        const clickX =
          (event && event.clientX) || rect.left + rect.width / 2;
        const clickY =
          (event && event.clientY) || rect.top + rect.height / 2;

        createConfettiBurst(clickX, clickY);
      });
    });
  }

  attachWhatsAppConfetti();
});

