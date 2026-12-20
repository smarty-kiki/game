/* PLAY/ARCHIVE — site.js
   Small, dependency-free enhancements. All content remains readable without it. */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const header = document.querySelector("[data-header]");
  const progress = document.querySelector("[data-progress]");
  const about = document.getElementById("about");
  const ticker = document.querySelector(".ticker-track");

  let ticking = false;
  let headerHeight = header ? header.offsetHeight : 0;

  const measure = () => {
    headerHeight = header ? header.offsetHeight : 0;
  };

  const paintPageState = () => {
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) {
      header.classList.toggle("is-scrolled", y > 24);

      if (about) {
        const rect = about.getBoundingClientRect();
        const probe = headerHeight * 0.62;
        const onPaper = rect.top <= probe && rect.bottom > probe;
        header.classList.toggle("on-paper", onPaper);
      }
    }

    if (progress) {
      const max = root.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  const requestPaint = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      paintPageState();
      ticking = false;
    });
  };

  if (header || progress || about) {
    paintPageState();
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      requestPaint();
    }, { passive: true });
    window.addEventListener("load", () => {
      measure();
      paintPageState();
    }, { once: true });
  }

  /* Reveal content on scroll, but only ever hide it after JS has armed it. */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  if (revealItems.length) {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

      revealItems.forEach((el) => {
        el.classList.add("reveal-armed");
        observer.observe(el);
      });

      // Anything already above the fold should not wait for a scroll gesture.
      window.requestAnimationFrame(() => {
        revealItems.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      });
    }
  }

  /* A soft light that follows the pointer across the hero. */
  const hero = document.querySelector("[data-hero]");
  const spot = document.querySelector("[data-hero-spot]");

  if (hero && spot && finePointer.matches) {
    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const applySpot = () => {
      frame = 0;
      spot.style.setProperty("--mx", `${targetX}%`);
      spot.style.setProperty("--my", `${targetY}%`);
    };

    hero.addEventListener("pointermove", (event) => {
      if (reduceMotion.matches) return;
      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 100;
      targetY = ((event.clientY - rect.top) / rect.height) * 100;
      spot.classList.add("is-active");
      if (!frame) frame = window.requestAnimationFrame(applySpot);
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      spot.classList.remove("is-active");
    }, { passive: true });
  }

  /* Pause the marquee when it is off-screen; reduces needless work. */
  if (ticker && "IntersectionObserver" in window && !reduceMotion.matches) {
    const tickerObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        ticker.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      });
    }, { threshold: 0 });
    tickerObserver.observe(ticker);
  }

  /* Copy the contact address, with a fallback for non-secure local previews. */
  const copyButtons = document.querySelectorAll("[data-copy]");

  const legacyCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }

    area.remove();
    return ok;
  };

  copyButtons.forEach((button) => {
    const feedback = button.parentElement
      ? button.parentElement.querySelector(".copy-feedback")
      : null;
    let resetTimer = 0;
    const originalLabel = button.textContent;

    const showFeedback = (message) => {
      if (!feedback) return;
      window.clearTimeout(resetTimer);
      feedback.textContent = message;
      button.textContent = "已复制";
      resetTimer = window.setTimeout(() => {
        feedback.textContent = "";
        button.textContent = originalLabel;
      }, 2600);
    };

    button.addEventListener("click", async () => {
      const text = button.getAttribute("data-copy") || "";
      if (!text) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (error) {
          copied = false;
        }
      }

      if (!copied) copied = legacyCopy(text);

      if (copied) {
        showFeedback("已复制到剪贴板");
      } else if (feedback) {
        feedback.textContent = "复制失败，请手动选择邮箱";
      }
    });
  });
  /* Archive tools: keyword search, tag filter and ordering. Cards stay in the
     DOM; without JavaScript the archive keeps its source order. */
  const archiveTools = document.querySelector("[data-archive-tools]");

  if (archiveTools) {
    const archive = document.getElementById("archive");
    const cards = Array.from(document.querySelectorAll(".world-card"));
    const nextAside = archive ? archive.querySelector(".archive-next") : null;
    const searchInput = archiveTools.querySelector("[data-archive-search]");
    const clearButton = archiveTools.querySelector("[data-archive-search-clear]");
    const sortButtons = Array.from(archiveTools.querySelectorAll("[data-archive-sort]"));
    const tagList = archiveTools.querySelector("[data-archive-tags]");
    const tagToggle = archiveTools.querySelector("[data-archive-tags-toggle]");
    const countEl = archiveTools.querySelector("[data-archive-count]");
    const resetButton = archiveTools.querySelector("[data-archive-reset]");
    const emptyEl = archiveTools.querySelector("[data-archive-empty]");
    const VISIBLE_TAGS = 14;

    if (archive && cards.length && searchInput && tagList && sortButtons.length) {
      const state = { query: "", tag: "", sort: "new" };
      const orderLabels = { new: "最新收录在前", num: "按编号 001 → 071", random: "随机顺序" };

      const numberOf = (card) => Number(card.dataset.num || 0);
      const tagsOf = (card) => (card.dataset.tags || "").split("|").filter(Boolean);
      const lowerText = (card, selector) => {
        const el = card.querySelector(selector);
        return el ? el.textContent.toLowerCase() : "";
      };
      const searchText = new Map(cards.map((card) => {
        const haystack = [
          card.dataset.num || "",
          "world no " + (card.dataset.num || ""),
          card.dataset.slug || "",
          lowerText(card, ".world-title"),
          lowerText(card, ".world-subtitle"),
          lowerText(card, ".world-desc"),
          tagsOf(card).join(" "),
        ].join(" ");
        return [card, haystack.toLowerCase()];
      }));

      /* Tag chips ordered by how many worlds carry each tag. */
      const tagCounts = new Map();
      cards.forEach((card) => {
        tagsOf(card).forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1));
      });
      const sortedTags = Array.from(tagCounts.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-Hans-CN"));
      const tagButtons = [];
      let tagsExpanded = false;

      sortedTags.forEach(([tag, count], index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "archive-tag";
        button.dataset.tag = tag;
        button.setAttribute("aria-pressed", "false");
        button.textContent = tag;
        const tally = document.createElement("span");
        tally.textContent = String(count);
        tally.setAttribute("aria-hidden", "true");
        button.appendChild(tally);
        if (index >= VISIBLE_TAGS) button.hidden = true;
        button.addEventListener("click", () => {
          state.tag = state.tag === tag ? "" : tag;
          apply();
        });
        tagList.appendChild(button);
        tagButtons.push(button);
      });

      if (tagToggle) {
        if (tagButtons.length <= VISIBLE_TAGS) {
          tagToggle.hidden = true;
        } else {
          tagToggle.addEventListener("click", () => {
            tagsExpanded = !tagsExpanded;
            tagButtons.forEach((button, index) => {
              if (index >= VISIBLE_TAGS) button.hidden = !tagsExpanded;
            });
            tagToggle.setAttribute("aria-expanded", String(tagsExpanded));
            tagToggle.textContent = tagsExpanded ? "收起标签" : "展开全部标签";
          });
        }
      }

      const shuffle = (list) => {
        const copy = list.slice();
        for (let i = copy.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };

      let order = cards.slice();
      let randomOrder = null;

      const orderCards = () => {
        if (state.sort === "random") {
          if (!randomOrder) randomOrder = shuffle(cards);
          order = randomOrder;
        } else {
          randomOrder = null;
          const direction = state.sort === "num" ? 1 : -1;
          order = cards.slice().sort((a, b) => (numberOf(a) - numberOf(b)) * direction);
        }
        const current = Array.from(archive.querySelectorAll(".world-card"));
        const unchanged = order.length === current.length && order.every((card, index) => card === current[index]);
        if (unchanged) return;
        const parent = nextAside ? nextAside.parentElement : cards[0].parentElement;
        const fragment = document.createDocumentFragment();
        order.forEach((card) => fragment.appendChild(card));
        if (nextAside && nextAside.parentElement === parent) parent.insertBefore(fragment, nextAside);
        else parent.appendChild(fragment);
      };

      const matches = (card) => {
        if (state.tag && !tagsOf(card).includes(state.tag)) return false;
        const tokens = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (!tokens.length) return true;
        const haystack = searchText.get(card);
        return tokens.every((token) => haystack.includes(token));
      };

      const apply = () => {
        let shown = 0;
        order.forEach((card) => {
          const visible = matches(card);
          card.hidden = !visible;
          if (visible) shown += 1;
        });

        tagButtons.forEach((button) => {
          const active = button.dataset.tag === state.tag;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });
        sortButtons.forEach((button) => {
          const active = button.dataset.archiveSort === state.sort;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });

        const filtered = Boolean(state.tag || state.query.trim());
        if (clearButton) clearButton.hidden = !state.query;
        if (resetButton) resetButton.hidden = !filtered;
        if (emptyEl) emptyEl.hidden = shown > 0;
        if (countEl) {
          countEl.textContent = filtered
            ? `找到 ${shown} / ${cards.length} 个世界 · ${orderLabels[state.sort]}`
            : `共 ${cards.length} 个世界 · ${orderLabels[state.sort]}`;
        }
      };

      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        apply();
      });
      searchInput.addEventListener("search", () => {
        state.query = searchInput.value;
        apply();
      });
      if (clearButton) {
        clearButton.addEventListener("click", () => {
          searchInput.value = "";
          state.query = "";
          apply();
          searchInput.focus();
        });
      }
      if (resetButton) {
        resetButton.addEventListener("click", () => {
          searchInput.value = "";
          state.query = "";
          state.tag = "";
          apply();
        });
      }
      sortButtons.forEach((button) => {
        button.addEventListener("click", () => {
          state.sort = button.dataset.archiveSort || "new";
          if (state.sort === "random") randomOrder = null;
          orderCards();
          apply();
        });
      });

      archiveTools.hidden = false;
      orderCards();
      apply();
    }
  }

})();
