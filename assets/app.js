(() => {
  const STORAGE_KEY = "aks_estimate_v1";
  const THEME_KEY = "aks_theme";
  const PHONE_DISPLAY = "+7 (993) 318-10-40";
  const PHONE_TEL = "tel:+79933181040";
  const MAX_URL = "https://max.ru/";

  const SERVICES = [
    {
      id: "full-wrap",
      category: "film",
      categoryLabel: "Плёнка и защита",
      title: "Полная оклейка кузова",
      price: 180000,
      priceText: "180 000 ₽",
      prefix: "",
      desc: "Полная защита лакокрасочного покрытия полиуретановой плёнкой с подворотом краёв и аккуратной работой в тёплом боксе.",
      meta: "Срок и расход уточняются по классу автомобиля"
    },
    {
      id: "ppf",
      category: "film",
      categoryLabel: "Плёнка и защита",
      title: "Антигравийная плёнка",
      price: 40000,
      priceText: "40 000 ₽",
      prefix: "",
      desc: "Прозрачная самовосстанавливающаяся полиуретановая защита ключевых зон риска от сколов, пескоструя и реагентов.",
      meta: "Глянцевый прозрачный полиуретан"
    },
    {
      id: "roof-hybrid",
      category: "film",
      categoryLabel: "Плёнка и защита",
      title: "Крыша гибридным глянцем",
      price: 20000,
      priceText: "20 000 ₽",
      prefix: "",
      desc: "Эффект панорамной крыши и защита от выгорания и мелких царапин глубоким чёрным глянцем.",
      meta: "Подготовка поверхности включена"
    },
    {
      id: "ceramic",
      category: "film",
      categoryLabel: "Плёнка и защита",
      title: "Керамика, жидкое стекло, воск",
      price: 5000,
      priceText: "5 000 ₽",
      prefix: "",
      desc: "Нанесение защитных составов для выраженного зеркального блеска, гидрофобного эффекта и лёгкой мойки.",
      meta: "Рекомендуется после полировки кузова"
    },
    {
      id: "headlight-ppf",
      category: "film",
      categoryLabel: "Плёнка и защита",
      title: "Бронирование фар",
      price: 2500,
      priceText: "2 500 ₽",
      prefix: "",
      desc: "Прозрачный полиуретан защищает оптику от камней и помутнения на несколько лет после полировки.",
      meta: "Комплект передних фар"
    },
    {
      id: "polish-full",
      category: "polish",
      categoryLabel: "Полировка и свет",
      title: "Полировка кузова",
      price: 20000,
      priceText: "20 000 ₽",
      prefix: "",
      desc: "Восстановительная многоэтапная полировка ЛКП: убирает микроцарапины, голограммы и возвращает глубину цвета.",
      meta: "Оценка толщины лака перед началом работ"
    },
    {
      id: "polish-express",
      category: "polish",
      categoryLabel: "Полировка и свет",
      title: "Экспресс-полировка кузова",
      price: 10000,
      priceText: "10 000 ₽",
      prefix: "",
      desc: "Лёгкое обновление глянца, удаление мелкой риски и подготовка нового автомобиля перед защитным покрытием.",
      meta: "Бережный проход для поддержания вида"
    },
    {
      id: "biled",
      category: "polish",
      categoryLabel: "Полировка и свет",
      title: "Установка Bi-Led модулей",
      price: 10000,
      priceText: "10 000 ₽",
      prefix: "",
      desc: "Улучшение ближнего и дальнего света с чёткой светотеневой границей и аккуратной герметизацией фар.",
      meta: "Регулировка света после установки"
    },
    {
      id: "headlight-polish",
      category: "polish",
      categoryLabel: "Полировка и свет",
      title: "Полировка фар",
      price: 1000,
      priceText: "1 000 ₽",
      prefix: "",
      desc: "Устранение налёта, желтизны и матовости оптики, восстановление прозрачности фар и противотуманок.",
      meta: "Возможна последующая оклейка плёнкой"
    },
    {
      id: "ambient-light",
      category: "interior",
      categoryLabel: "Салон и стёкла",
      title: "Контурная подсветка салона",
      price: 15000,
      priceText: "15 000 ₽",
      prefix: "",
      desc: "Аккуратная интеграция тонких световых линий по дверным картам и торпедо со скрытой проводкой.",
      meta: "Чистая сборка салона без люфтов"
    },
    {
      id: "dry-clean",
      category: "interior",
      categoryLabel: "Салон и стёкла",
      title: "Химчистка салона",
      price: 10000,
      priceText: "10 000 ₽",
      prefix: "",
      desc: "Бережная глубокая очистка сидений, потолка, ковролина и пластика с возможностью обработки отдельных элементов.",
      meta: "Безопасные составы без резкого запаха"
    },
    {
      id: "athermic-tint",
      category: "interior",
      categoryLabel: "Салон и стёкла",
      title: "Атермальная тонировка",
      price: 9000,
      priceText: "9 000 ₽",
      prefix: "",
      desc: "Нанокерамическая атермальная плёнка 75% сине-зелёного оттенка для снижения нагрева салона и защиты от УФ-лучей.",
      meta: "Комфорт в южном климате Анапы"
    },
    {
      id: "dark-tint",
      category: "interior",
      categoryLabel: "Салон и стёкла",
      title: "Тонировка затемняющей плёнкой",
      price: 7000,
      priceText: "7 000 ₽",
      prefix: "",
      desc: "Качественное тонирование автостёкол с чистым краем, равномерной оптикой и устойчивостью к выгоранию.",
      meta: "Подбор светопропускания под запрос"
    },
    {
      id: "ozonation",
      category: "interior",
      categoryLabel: "Салон и стёкла",
      title: "Озонирование салона",
      price: 1500,
      priceText: "1 500 ₽",
      prefix: "",
      desc: "Устранение стойких запахов и освежение системы вентиляции и обивки с помощью генератора озона.",
      meta: "Бесплатно при комплексной химчистке"
    },
    {
      id: "glass-repair",
      category: "interior",
      categoryLabel: "Салон и стёкла",
      title: "Ремонт сколов и трещин",
      price: 1000,
      priceText: "от 1 000 ₽",
      prefix: "от ",
      desc: "Восстановление лобового стекла оптическим полимером: сколы от 1 000 ₽, ремонт трещины от 50 ₽/см, остановка от 500 ₽.",
      meta: "Точная стоимость зависит от длины трещины"
    }
  ];

  const TOP_IDS = ["full-wrap", "ppf", "polish-full", "biled", "ambient-light", "athermic-tint"];

  const formatPrice = (n) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₽`;

  const loadCart = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  };

  const saveCart = (cart) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      return;
    }
  };

  const getCartCount = (cart) => Object.values(cart).reduce((acc, q) => acc + (Number(q) || 0), 0);

  const getCartTotal = (cart) => {
    let total = 0;
    let hasFrom = false;
    SERVICES.forEach((s) => {
      const qty = Number(cart[s.id]) || 0;
      if (qty > 0) {
        total += s.price * qty;
        if (s.prefix) hasFrom = true;
      }
    });
    return { total, hasFrom };
  };

  const showToast = (msg) => {
    let el = document.getElementById("aks-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "aks-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2200);
  };

  const updateBadges = (animate) => {
    const count = getCartCount(loadCart());
    document.querySelectorAll("[data-cart-badge]").forEach((badge) => {
      badge.textContent = String(count);
      badge.classList.toggle("is-empty", count === 0);
      if (animate) {
        badge.classList.remove("pulse");
        void badge.offsetWidth;
        badge.classList.add("pulse");
      }
    });
  };

  const setItemQty = (id, qty) => {
    const cart = loadCart();
    if (qty <= 0) {
      delete cart[id];
    } else {
      cart[id] = Math.min(20, qty);
    }
    saveCart(cart);
    updateBadges(true);
    document.dispatchEvent(new CustomEvent("aks:cart-change", { detail: { cart } }));
  };

  const renderControlHTML = (service, qty) => {
    if (qty > 0) {
      return `
        <div class="qty-control" data-qty-wrap="${service.id}">
          <button class="qty-btn" type="button" data-action="dec" data-id="${service.id}" aria-label="Уменьшить количество">−</button>
          <span class="qty-val">${qty}</span>
          <button class="qty-btn" type="button" data-action="inc" data-id="${service.id}" aria-label="Увеличить количество">+</button>
        </div>
      `;
    }
    return `<button class="btn btn-secondary btn-sm" type="button" data-action="add" data-id="${service.id}">В расчёт</button>`;
  };

  const renderServiceCard = (service, cart, delayIndex) => {
    const qty = Number(cart[service.id]) || 0;
    const delayClass = delayIndex % 3 === 1 ? " reveal-delay-1" : delayIndex % 3 === 2 ? " reveal-delay-2" : "";
    return `
      <article class="service-card reveal is-visible${delayClass}${qty > 0 ? " is-selected" : ""}" data-service-id="${service.id}">
        <div>
          <span class="service-tag">${service.categoryLabel}</span>
          <h3>${service.title}</h3>
          <p class="service-desc">${service.desc}</p>
          <p class="service-meta">${service.meta}</p>
        </div>
        <div class="service-foot">
          <span class="price">${service.priceText}</span>
          <div data-control="${service.id}">${renderControlHTML(service, qty)}</div>
        </div>
      </article>
    `;
  };

  const syncCardControls = () => {
    const cart = loadCart();
    document.querySelectorAll("[data-service-id]").forEach((card) => {
      const id = card.getAttribute("data-service-id");
      const service = SERVICES.find((s) => s.id === id);
      if (!service) return;
      const qty = Number(cart[id]) || 0;
      card.classList.toggle("is-selected", qty > 0);
      const wrap = card.querySelector(`[data-control="${id}"]`);
      if (wrap) wrap.innerHTML = renderControlHTML(service, qty);
    });
  };

  const bindDelegatedCartClicks = () => {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const id = btn.getAttribute("data-id");
      if (!id) return;
      const service = SERVICES.find((s) => s.id === id);
      if (!service) return;
      const cart = loadCart();
      const cur = Number(cart[id]) || 0;
      if (action === "add") {
        setItemQty(id, 1);
        showToast(`Добавлено: ${service.title}`);
      } else if (action === "inc") {
        setItemQty(id, cur + 1);
      } else if (action === "dec") {
        setItemQty(id, cur - 1);
        if (cur - 1 <= 0) showToast(`Убрано: ${service.title}`);
      } else if (action === "remove") {
        setItemQty(id, 0);
        showToast(`Убрано: ${service.title}`);
      }
      syncCardControls();
    });
  };

  const initTheme = () => {
    const apply = (mode) => {
      document.documentElement.setAttribute("data-theme", mode);
      try {
        localStorage.setItem(THEME_KEY, mode);
      } catch {
        return;
      }
    };
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const currentAttr = document.documentElement.getAttribute("data-theme");
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDark = currentAttr ? currentAttr === "dark" : prefersDark;
        apply(isDark ? "light" : "dark");
      });
    });
  };

  const initMobileMenu = () => {
    const toggle = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;
    const close = () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    toggle.addEventListener("click", () => {
      const willOpen = !drawer.classList.contains("open");
      drawer.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      document.body.style.overflow = willOpen ? "hidden" : "";
    });
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) close();
    });
  };

  const initScrollEffects = () => {
    const bar = document.querySelector(".scroll-progress");
    const heroMedia = document.querySelector("[data-parallax]");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY || window.pageYOffset;
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (bar) {
          bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / docH))})`;
        }
        if (heroMedia && !reduced && window.innerWidth > 760 && scrollY < window.innerHeight * 1.2) {
          heroMedia.style.transform = `translate3d(0, ${(scrollY * 0.16).toFixed(1)}px, 0)`;
        } else if (heroMedia && window.innerWidth <= 760) {
          heroMedia.style.transform = "";
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  const initReveals = () => {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
    items.forEach((el) => io.observe(el));
  };

  const initHomeTopServices = () => {
    const grid = document.getElementById("top-services-grid");
    if (!grid) return;
    const cart = loadCart();
    const list = TOP_IDS.map((id) => SERVICES.find((s) => s.id === id)).filter(Boolean);
    grid.innerHTML = list.map((s, i) => renderServiceCard(s, cart, i)).join("");
  };

  const initServicesPage = () => {
    const grid = document.getElementById("services-grid");
    const tabsWrap = document.getElementById("service-tabs");
    if (!grid || !tabsWrap) return;
    const indicator = tabsWrap.querySelector(".tab-indicator");
    const buttons = Array.from(tabsWrap.querySelectorAll(".tab-btn"));

    const moveIndicator = (btn) => {
      if (!indicator || !btn) return;
      indicator.style.width = `${btn.offsetWidth}px`;
      indicator.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
    };

    const render = (cat) => {
      const cart = loadCart();
      const filtered = cat === "all" ? SERVICES : SERVICES.filter((s) => s.category === cat);
      grid.innerHTML = filtered.map((s, i) => renderServiceCard(s, cart, i)).join("");
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        moveIndicator(btn);
        render(btn.getAttribute("data-cat") || "all");
      });
    });

    const initial = buttons[0];
    render(initial ? initial.getAttribute("data-cat") || "all" : "all");
    requestAnimationFrame(() => moveIndicator(initial));
    window.addEventListener("resize", () => {
      const active = tabsWrap.querySelector(".tab-btn.active");
      moveIndicator(active);
    });
  };

  const generateRequestNumber = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `AK-${num}`;
  };

  const initBookingPage = () => {
    const listEl = document.getElementById("booking-cart-list");
    const totalEl = document.getElementById("booking-total");
    const form = document.getElementById("booking-form");
    const previewWrap = document.getElementById("request-preview-wrap");
    const previewText = document.getElementById("request-preview-text");
    const copyBtn = document.getElementById("copy-request-btn");
    const maxBtn = document.getElementById("max-handoff-btn");
    const clearBtn = document.getElementById("clear-cart-btn");
    if (!listEl || !totalEl || !form) return;

    let selectedClass = "Седан / Хэтчбек";
    let currentCode = generateRequestNumber();

    const chips = document.querySelectorAll(".class-chip");
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        selectedClass = chip.getAttribute("data-class") || "Седан / Хэтчбек";
        updatePreview();
      });
    });

    const renderCart = () => {
      const cart = loadCart();
      const entries = SERVICES.filter((s) => (Number(cart[s.id]) || 0) > 0);
      if (!entries.length) {
        listEl.innerHTML = `<div class="cart-empty">Пока не выбрана ни одна услуга. Перейдите в <a href="services.html" style="color:var(--accent);font-weight:500;">каталог услуг</a>, чтобы добавить позиции в расчёт.</div>`;
        totalEl.textContent = "0 ₽";
        if (clearBtn) clearBtn.style.display = "none";
      } else {
        listEl.innerHTML = entries.map((s) => {
          const q = Number(cart[s.id]) || 1;
          return `
            <div class="cart-row">
              <div class="cart-row-info">
                <div class="cart-row-title">${s.title}</div>
                <div class="cart-row-price">${s.prefix}${formatPrice(s.price * q)}${q > 1 ? ` (${s.priceText} × ${q})` : ""}</div>
              </div>
              <div class="qty-control">
                <button class="qty-btn" type="button" data-action="dec" data-id="${s.id}" aria-label="Уменьшить">−</button>
                <span class="qty-val">${q}</span>
                <button class="qty-btn" type="button" data-action="inc" data-id="${s.id}" aria-label="Увеличить">+</button>
              </div>
            </div>
          `;
        }).join("");
        const { total, hasFrom } = getCartTotal(cart);
        totalEl.textContent = `${hasFrom ? "от " : ""}${formatPrice(total)}`;
        if (clearBtn) clearBtn.style.display = "inline-flex";
      }
      updatePreview();
    };

    const buildMessage = () => {
      const cart = loadCart();
      const entries = SERVICES.filter((s) => (Number(cart[s.id]) || 0) > 0);
      const { total, hasFrom } = getCartTotal(cart);
      const name = (form.elements.name.value || "").trim() || "Не указано";
      const phone = (form.elements.phone.value || "").trim() || "Не указан";
      const car = (form.elements.car.value || "").trim() || "Не указан";
      const date = (form.elements.date.value || "").trim() || "По согласованию";
      const time = (form.elements.time.value || "").trim() || "По согласованию";
      const comment = (form.elements.comment.value || "").trim();

      const lines = [
        `Заявка № ${currentCode} — АКС Детейлинг (Анапа)`,
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        `Автомобиль: ${car} (${selectedClass})`,
        `Желаемая дата и время: ${date}, ${time}`,
        ""
      ];
      if (entries.length) {
        lines.push("Выбранные услуги:");
        entries.forEach((s) => {
          const q = Number(cart[s.id]) || 1;
          lines.push(`- ${s.title}${q > 1 ? ` × ${q}` : ""}: ${s.prefix}${formatPrice(s.price * q)}`);
        });
        lines.push(`Ориентировочный итог: ${hasFrom ? "от " : ""}${formatPrice(total)}`);
      } else {
        lines.push("Выбранные услуги: нужна консультация и подбор");
      }
      if (comment) {
        lines.push("", `Комментарий: ${comment}`);
      }
      lines.push("", `Адрес студии: Анапа, ул. Мирная, 53 (${PHONE_DISPLAY})`);
      return lines.join("\n");
    };

    const updatePreview = () => {
      if (previewText && previewWrap && !previewWrap.hidden) {
        previewText.textContent = buildMessage();
      }
    };

    form.addEventListener("input", updatePreview);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      currentCode = generateRequestNumber();
      if (previewWrap && previewText) {
        previewWrap.hidden = false;
        previewText.textContent = buildMessage();
        previewWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      showToast(`Заявка ${currentCode} сформирована`);
    });

    const copyText = async (text) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          return true;
        }
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        return true;
      } catch {
        return false;
      }
    };

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(buildMessage());
        showToast(ok ? "Заявка скопирована" : "Выделите текст заявки и скопируйте вручную");
      });
    }

    if (maxBtn) {
      maxBtn.addEventListener("click", async () => {
        const ok = await copyText(buildMessage());
        showToast(ok ? "Заявка скопирована — вставьте её в MAX" : "Открываем MAX — скопируйте заявку вручную");
        window.open(MAX_URL, "_blank", "noopener,noreferrer");
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveCart({});
        updateBadges(true);
        renderCart();
        showToast("Расчёт очищен");
      });
    }

    document.addEventListener("aks:cart-change", renderCart);
    renderCart();
  };

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initScrollEffects();
    initReveals();
    initHomeTopServices();
    initServicesPage();
    initBookingPage();
    bindDelegatedCartClicks();
    updateBadges(false);
  });
})();
