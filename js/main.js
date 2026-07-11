/* ============================================
   Main interactions + cursor + terminal
   ============================================ */

(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const navLinks = document.getElementById("navLinks");
  const tabBar = document.getElementById("tabBar");
  const form = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (window.BM_I18N) {
    window.BM_I18N.initI18n();
  }

  function t(key) {
    return window.BM_I18N && window.BM_I18N.t ? window.BM_I18N.t(key) : key;
  }

  /* ----- Single Neo Brutalism cursor (no double pointer) ----- */
  const cursor = document.getElementById("cursor");
  if (cursor && finePointer) {
    document.body.classList.add("has-custom-cursor");

    window.addEventListener(
      "mousemove",
      (e) => {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursor.classList.add("is-on");
      },
      { passive: true }
    );

    window.addEventListener("mousedown", () => cursor.classList.add("is-down"));
    window.addEventListener("mouseup", () => cursor.classList.remove("is-down"));

    const hoverSelector = "a, button, input, textarea, .hint-chip, .lang-btn, .interest-card, .project-card, .project-featured";
    document.querySelectorAll(hoverSelector).forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
    });
  }

  /* ----- Sticky header ----- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const tabItems = tabBar ? tabBar.querySelectorAll(".tab-item") : [];

  /* ----- Smooth scroll ----- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;

      // Home / top: always scroll to absolute page top
      // (#top is on sticky header — scrollIntoView won't move the page)
      if (id === "#top" || id === "#hero") {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
        history.pushState(null, "", id);
        tabItems.forEach((item) => {
          item.classList.toggle("is-active", item.dataset.section === "hero");
        });
        return;
      }

      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      history.pushState(null, "", id);
    });
  });

  /* ----- Scroll reveal ----- */
  const revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => {
      if (el.closest(".hero")) return;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ----- Active nav + tab bar ----- */
  const sections = ["about", "skills", "lab", "projects", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navAnchors = document.querySelectorAll(".nav-links a");

  // Tab bar sections map to nearest tab target
  const tabAlias = { skills: "about", journey: "projects" };

  function updateActiveNav() {
    const offset = (header ? header.offsetHeight : 72) + 24;
    const aboutEl = document.getElementById("about");
    let current = "";

    // Still in hero zone (before About)
    if (!aboutEl || window.scrollY + offset < aboutEl.offsetTop) {
      current = "";
    } else {
      sections.forEach((section) => {
        if (window.scrollY + offset >= section.offsetTop) {
          current = section.id;
        }
      });
    }

    navAnchors.forEach((link) => {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("is-active", href === "#" + current);
    });

    const tabTarget = current ? tabAlias[current] || current : "hero";
    tabItems.forEach((item) => {
      item.classList.toggle("is-active", item.dataset.section === tabTarget);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ----- Tab bar: hide only on small screens while typing ----- */
  const termInputEl = document.getElementById("terminalInput");
  if (tabBar) {
    tabBar.classList.remove("is-hidden");

    if (termInputEl) {
      termInputEl.addEventListener("focus", () => {
        if (window.innerWidth < 900) {
          tabBar.classList.add("is-hidden");
        }
      });
      termInputEl.addEventListener("blur", () => {
        tabBar.classList.remove("is-hidden");
      });
    }

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900) {
        tabBar.classList.remove("is-hidden");
      }
    });
  }

  /* ----- Contact form ----- */
  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function showError(fieldId, errorId, show) {
    const field = document.getElementById(fieldId)?.closest(".field");
    const err = document.getElementById(errorId);
    if (field) field.classList.toggle("has-error", show);
    if (err) err.hidden = !show;
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      let ok = true;

      if (!name) {
        showError("name", "nameError", true);
        ok = false;
      } else showError("name", "nameError", false);

      if (!email || !isValidEmail(email)) {
        showError("email", "emailError", true);
        ok = false;
      } else showError("email", "emailError", false);

      if (!message) {
        showError("message", "messageError", true);
        ok = false;
      } else showError("message", "messageError", false);

      if (!ok) return;
      form.reset();
      if (formSuccess) {
        formSuccess.hidden = false;
        setTimeout(() => {
          formSuccess.hidden = true;
        }, 4500);
      }
    });

    ["name", "email", "message"].forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;
      input.addEventListener("input", () => {
        const map = { name: "nameError", email: "emailError", message: "messageError" };
        showError(id, map[id], false);
        if (formSuccess) formSuccess.hidden = true;
      });
    });
  }

  /* ----- BM Terminal (wow feature) ----- */
  const terminalBody = document.getElementById("terminalBody");
  const terminalForm = document.getElementById("terminalForm");
  const terminalInput = document.getElementById("terminalInput");
  const bootTime = Date.now();
  const history = [];
  let historyIndex = -1;
  let matrixTimer = null;
  let hackTimer = null;

  function line(text, cls) {
    if (!terminalBody) return null;
    const p = document.createElement("p");
    p.className = "term-line" + (cls ? " " + cls : "");
    p.textContent = text;
    terminalBody.appendChild(p);
    terminalBody.scrollTop = terminalBody.scrollHeight;
    return p;
  }

  function typeLine(text, cls, speed) {
    if (reduceMotion) {
      line(text, cls);
      return;
    }
    const p = line("", cls);
    if (!p) return;
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      p.textContent = text.slice(0, i);
      terminalBody.scrollTop = terminalBody.scrollHeight;
      if (i >= text.length) clearInterval(timer);
    }, speed || 14);
  }

  function clearTerminal() {
    if (!terminalBody) return;
    terminalBody.innerHTML = "";
  }

  function printWelcome() {
    clearTerminal();
    line("██████╗ ███╗   ███╗", "term-matrix");
    line("██╔══██╗████╗ ████║  BENYAMIN MOSAFER", "term-matrix");
    line("██████╔╝██╔████╔██║  frontend · founder", "term-matrix");
    line("██╔══██╗██║╚██╔╝██║", "term-matrix");
    line("██████╔╝██║ ╚═╝ ██║  v2.0", "term-matrix");
    line("╚═════╝ ╚═╝     ╚═╝", "term-matrix");
    typeLine(t("lab.welcome"), "term-info", 10);
    line("────────────────────────────", "term-muted");
  }

  const JOKES = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "There are 10 types of people: those who understand binary and those who don't.",
    "!false — it's funny because it's true.",
    "A CSS rule walks into a bar. A table in a completely different bar falls over.",
    "99 little bugs in the code… take one down, patch it around, 127 little bugs in the code.",
  ];

  const HISTORY_FACTS = [
    "Cyrus the Great founded the Achaemenid Empire (~550 BC) — the largest empire the world had seen.",
    "The P-51 Mustang changed WWII air combat with long-range bomber escort.",
    "Persepolis was the ceremonial capital of the Persian Empire for ~200 years.",
    "The T-34 tank's sloped armor design influenced tank building for decades.",
    "The first 'computer bug' was an actual moth found in Harvard's Mark II (1947).",
  ];

  function runCommand(raw) {
    const input = (raw || "").trim();
    if (!input) return;
    history.unshift(input);
    historyIndex = -1;
    line("❯ " + input, "term-cmd");

    const [cmd, ...args] = input.toLowerCase().split(/\s+/);
    const arg = args.join(" ");

    const commands = {
      help() {
        line("Available commands:", "term-ok");
        line("  whoami     — identity");
        line("  shop       — Tarkesh Shop");
        line("  projects   — shipped work");
        line("  skills     — tech stack");
        line("  interests  — hobbies");
        line("  history    — random history fact");
        line("  steam      — Steam profile");
        line("  socials    — all links");
        line("  joke       — dev humor");
        line("  hack       — fake hacking scene");
        line("  matrix     — rain effect");
        line("  theme      — dark / light mode");
        line("  lang fa|en|tr — switch language");
        line("  banner     — ASCII logo");
        line("  uptime     — session time");
        line("  date       — current date");
        line("  echo <txt> — repeat text");
        line("  clear      — reset screen");
        line("  contact    — jump to contact");
      },
      whoami() {
        typeLine("Benyamin Mosafer", "term-ok");
        line("Frontend Developer · Student · Iran");
        line("Manager & CEO — Tarkesh Shop (tarkeshshop.com)");
      },
      shop() {
        line("Tarkesh Shop — War Thunder specialty store", "term-ok");
        line("Products: Golden Eagles · Premium packs · Boosting");
        line("Delivery: 20 min – 1 hour · Support: 24/7");
        line("Role: Manager & CEO");
        line("→ https://tarkeshshop.com/");
      },
      projects() {
        line("01 · Tarkesh Shop — live e-commerce (CEO)", "term-ok");
        line("02 · This site — Neo Brutalism, 3 languages");
        line("03 · Conversion landings — bold UI, clear CTA");
        line("Type: shop — for the flagship");
      },
      skills() {
        line("HTML5      ██████████████████░░  95%", "term-ok");
        line("CSS3       █████████████████░░░  92%", "term-ok");
        line("JavaScript ████████████████░░░░  88%", "term-ok");
        line("UI / UX    ████████████████░░░░  88%", "term-ok");
        line("Git        ███████████████░░░░░  82%", "term-ok");
        line("Focus: bold interfaces that convert.");
      },
      steam() {
        line("Steam: Pezeshklander", "term-ok");
        line("→ https://steamcommunity.com/id/Pezeshklander/");
      },
      socials() {
        line("GitHub   → github.com/benyamin-mosafer", "term-ok");
        line("Telegram → t.me/benimosafer  (@benimosafer)", "term-ok");
        line("Steam    → steamcommunity.com/id/Pezeshklander", "term-ok");
        line("Shop     → tarkeshshop.com", "term-ok");
        line("Email    → hello@benimosafer.dev", "term-ok");
      },
      interests() {
        line("History · War Thunder · Bold UI · Coding", "term-ok");
        line("Type: history — for a random fact");
      },
      history() {
        typeLine(HISTORY_FACTS[Math.floor(Math.random() * HISTORY_FACTS.length)], "term-info", 8);
      },
      joke() {
        typeLine(JOKES[Math.floor(Math.random() * JOKES.length)], "term-ok", 10);
      },
      hack() {
        if (hackTimer) return;
        const steps = [
          "Initializing exploit framework…",
          "Bypassing firewall [██████████] 100%",
          "Accessing mainframe…",
          "Decrypting credentials… 0x4F 0x8A 0xC2",
          "Injecting payload…",
          "Downloading secret files… su30_blueprints.zip",
          "Covering tracks…",
          "ACCESS GRANTED ✔",
          "Just kidding — I only hack UI problems. 😎",
        ];
        let i = 0;
        hackTimer = setInterval(() => {
          line(steps[i], i === 7 ? "term-matrix" : i === 8 ? "term-ok" : "term-info");
          i += 1;
          if (i >= steps.length) {
            clearInterval(hackTimer);
            hackTimer = null;
          }
        }, reduceMotion ? 60 : 380);
      },
      theme() {
        document.body.classList.toggle("theme-dark");
        line(
          document.body.classList.contains("theme-dark")
            ? "Dark mode: ON — type theme to revert."
            : "Back to light.",
          "term-ok"
        );
      },
      lang() {
        const target = arg.trim();
        if (["fa", "en", "tr"].includes(target) && window.BM_I18N) {
          window.BM_I18N.applyLanguage(target);
          line("Language → " + target.toUpperCase(), "term-ok");
        } else {
          line("Usage: lang fa | en | tr", "term-err");
        }
      },
      banner() {
        printWelcome();
      },
      uptime() {
        const s = Math.floor((Date.now() - bootTime) / 1000);
        const m = Math.floor(s / 60);
        line(`Session uptime: ${m}m ${s % 60}s`, "term-ok");
      },
      date() {
        line(new Date().toLocaleString(document.documentElement.lang === "fa" ? "fa-IR" : document.documentElement.lang === "tr" ? "tr-TR" : "en-US"), "term-ok");
      },
      contact() {
        line("Opening contact…", "term-ok");
        const el = document.getElementById("contact");
        if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      },
      clear() {
        printWelcome();
      },
      matrix() {
        if (matrixTimer) {
          clearInterval(matrixTimer);
          matrixTimer = null;
          document.body.classList.remove("matrix-on");
          line("Matrix offline.", "term-ok");
          return;
        }
        document.body.classList.add("matrix-on");
        line("Matrix online. Type matrix again to stop.", "term-ok");
        let n = 0;
        matrixTimer = setInterval(() => {
          n += 1;
          const chars = "01アイウエオカキクケコサシスセソBM<>/$#";
          let row = "";
          for (let i = 0; i < 42; i++) {
            row += chars[Math.floor(Math.random() * chars.length)];
          }
          line(row, "term-matrix");
          if (n > 18) {
            clearInterval(matrixTimer);
            matrixTimer = null;
            document.body.classList.remove("matrix-on");
            line("Matrix complete.", "term-ok");
          }
        }, reduceMotion ? 80 : 55);
      },
      echo() {
        line(arg || "(empty)", "term-ok");
      },
      sudo() {
        line("Nice try. Permission denied — this is MY site. 😏", "term-err");
      },
      exit() {
        line("There is no escape. Scroll instead. 🙂", "term-err");
      },
    };

    if (commands[cmd]) {
      commands[cmd]();
    } else {
      line(t("lab.unknown"), "term-err");
    }
  }

  if (terminalForm && terminalInput) {
    printWelcome();

    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(terminalInput.value);
      terminalInput.value = "";
    });

    const ALL_COMMANDS = [
      "help", "whoami", "shop", "projects", "skills", "interests", "history",
      "steam", "socials", "joke", "hack", "matrix", "theme", "lang", "banner",
      "uptime", "date", "echo", "clear", "contact",
    ];

    terminalInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (history.length === 0) return;
        historyIndex = Math.min(historyIndex + 1, history.length - 1);
        terminalInput.value = history[historyIndex] || "";
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        historyIndex = Math.max(historyIndex - 1, -1);
        terminalInput.value = historyIndex >= 0 ? history[historyIndex] : "";
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const partial = terminalInput.value.trim().toLowerCase();
        if (!partial) return;
        const matches = ALL_COMMANDS.filter((c) => c.startsWith(partial));
        if (matches.length === 1) {
          terminalInput.value = matches[0];
        } else if (matches.length > 1) {
          line(matches.join("  "), "term-muted");
        }
      }
    });

    document.querySelectorAll(".hint-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        runCommand(btn.dataset.cmd);
        terminalInput.focus();
      });
    });

    document.addEventListener("bm:langchange", () => {
      printWelcome();
    });
  }
})();
