document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initTyping();
  initNav();
  initThemeToggle();
  initReveal();
  initLanguageRings();
  initCounters();
  initBackTop();
  initSceneParticles();
  initNetworkCanvas();
});

function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  const syncLabel = (theme) => {
    btn.setAttribute("aria-label", `Alternar para modo ${theme === "dark" ? "claro" : "escuro"}`);
    btn.setAttribute("title", `Modo ${theme === "dark" ? "escuro" : "claro"}`);
  };

  syncLabel(document.documentElement.getAttribute("data-theme") || "dark");

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("cv-theme", next);
    syncLabel(next);
  });
}

function initTyping() {
  const el = document.getElementById("tagline");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const fullText = el.textContent.trim();
  el.textContent = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  el.appendChild(cursor);

  let i = 0;
  const type = () => {
    if (i < fullText.length) {
      el.insertBefore(document.createTextNode(fullText.charAt(i)), cursor);
      i += 1;
      setTimeout(type, 22);
    } else {
      setTimeout(() => cursor.remove(), 1500);
    }
  };

  setTimeout(type, 350);
}

function initNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("is-open", !open);
  });

  links.querySelectorAll("a").forEach((anchor) => {
    anchor.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    });
  });

  const sections = document.querySelectorAll("section[id]");
  const navAnchors = links.querySelectorAll("a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

function initLanguageRings() {
  const cards = document.querySelectorAll(".lang-neon[data-level]");
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );

  cards.forEach((card) => observer.observe(card));
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = Number(el.getAttribute("data-count") || 0);
    const start = performance.now();
    const duration = 900;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.55 }
  );

  counters.forEach((el) => observer.observe(el));
}

function initBackTop() {
  const btn = document.getElementById("backTop");
  if (!btn) return;
  window.addEventListener(
    "scroll",
    () => btn.classList.toggle("is-visible", window.scrollY > 480),
    { passive: true }
  );
}

function initSceneParticles() {
  const root = document.getElementById("sceneParticles");
  if (!root) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#00e5ff", "#ff2bd6", "#ff9a1f", "#38b6ff"];
  const count = window.innerWidth < 720 ? 16 : 28;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "scene__dot";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${40 + Math.random() * 55}%`;
    dot.style.setProperty("--dur", `${8 + Math.random() * 14}s`);
    dot.style.setProperty("--delay", `${Math.random() * 8}s`);
    dot.style.setProperty("--dot", colors[i % colors.length]);
    frag.appendChild(dot);
  }

  root.appendChild(frag);
}

function initNetworkCanvas() {
  const canvas = document.getElementById("netCanvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let points = [];
  let raf = 0;
  let mouse = { x: -9999, y: -9999 };

  const palette = () => {
    const styles = getComputedStyle(document.documentElement);
    return [
      styles.getPropertyValue("--cyan").trim() || "#00e5ff",
      styles.getPropertyValue("--magenta").trim() || "#ff2bd6",
      styles.getPropertyValue("--orange").trim() || "#ff9a1f",
    ];
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    const count = Math.floor((width * height) / 16000);
    points = Array.from({ length: Math.max(30, Math.min(count, 80)) }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      c: i % 3,
    }));
  };

  const draw = () => {
    const colors = palette();
    ctx.clearRect(0, 0, width, height);

    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 150 && dist > 0.01) {
        p.x += (dx / dist) * 0.6;
        p.y += (dy / dist) * 0.6;
      }
    }

    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i];
        const b = points[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 130) continue;
        ctx.strokeStyle = colors[a.c];
        ctx.globalAlpha = (1 - d / 130) * 0.35;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    for (const p of points) {
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = colors[p.c];
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(draw);
  };

  resize();
  draw();

  window.addEventListener("resize", resize);
  window.addEventListener(
    "pointermove",
    (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(draw);
  });
}
