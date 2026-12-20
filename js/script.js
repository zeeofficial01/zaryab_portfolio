/* ==========================================================================
   Muhammad Zaryab Khan — Personal Portfolio
   Vanilla JavaScript · no frameworks, no external APIs
   --------------------------------------------------------------------------
   1. Helpers & reduced-motion preference
   2. Dynamic year
   3. Header state, scroll progress & back-to-top
   4. Mobile navigation
   5. Scroll-spy for active nav links
   6. Reveal-on-scroll animations
   7. Cursor-following card spotlight
   8. Hero particle canvas
   9. Portrait tilt effect
   10. Project detail modals & photo lightbox
   11. Copy-email button
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. HELPERS
  ------------------------------------------------------------------------ */
  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (selector, context = doc) => context.querySelector(selector);
  const $$ = (selector, context = doc) => Array.from(context.querySelectorAll(selector));

  /* ------------------------------------------------------------------------
     2. DYNAMIC YEAR
  ------------------------------------------------------------------------ */
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------------
     3. HEADER STATE, SCROLL PROGRESS & BACK-TO-TOP
  ------------------------------------------------------------------------ */
  const header = $("#site-header");
  const progressBar = $("#scroll-progress-bar");
  const backToTop = $("#back-to-top");
  let scrollTicking = false;

  const updateScrollUI = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 24);

    if (progressBar) {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(Math.max(y / max, 0), 1);
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (backToTop) backToTop.classList.toggle("is-visible", y > 560);
    scrollTicking = false;
  };

  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     4. MOBILE NAVIGATION
  ------------------------------------------------------------------------ */
  const nav = $("#primary-nav");
  const navToggle = $("#nav-toggle");
  const navBackdrop = $("#nav-backdrop");

  const setNavOpen = (open, restoreFocus = false) => {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    doc.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      let attempts = 0;
      const focusFirstLink = () => {
        if (!nav.classList.contains("is-open")) return;
        const firstLink = $(".nav-link", nav);
        if (!firstLink) return;
        // The mobile panel transitions from visibility: hidden, so wait until
        // it is actually visible before moving focus into it.
        if (getComputedStyle(nav).visibility !== "visible" && attempts < 120) {
          attempts += 1;
          window.requestAnimationFrame(focusFirstLink);
          return;
        }
        firstLink.focus({ preventScroll: true });
      };
      window.requestAnimationFrame(focusFirstLink);
    } else if (restoreFocus) {
      navToggle.focus({ preventScroll: true });
    }
  };

  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      setNavOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link) setNavOpen(false);
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setNavOpen(false, true));
    }

    doc.addEventListener("keydown", (event) => {
      if (!nav.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        setNavOpen(false, true);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = [navToggle, ...$$("a[href], button:not([disabled])", nav)].filter(
        (el) => el && el.getClientRects().length > 0
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = doc.activeElement;

      if (event.shiftKey && (active === first || !focusable.includes(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080 && nav.classList.contains("is-open")) {
        setNavOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. SCROLL-SPY
  ------------------------------------------------------------------------ */
  const navLinks = $$(".nav-link");
  const spySections = navLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      return href.startsWith("#") ? doc.getElementById(href.slice(1)) : null;
    })
    .filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && spySections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    spySections.forEach((section) => spyObserver.observe(section));

    // Make sure the final section highlights when the page bottom is reached.
    window.addEventListener(
      "scroll",
      () => {
        if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
          setActiveLink("contact");
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     6. REVEAL-ON-SCROLL
  ------------------------------------------------------------------------ */
  const revealEls = $$("[data-reveal]");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. CURSOR-FOLLOWING SPOTLIGHT ON CARDS
  ------------------------------------------------------------------------ */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$(".spotlight").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerType === "touch") return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(1)}px`);
        },
        { passive: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     8. HERO PARTICLE CANVAS
  ------------------------------------------------------------------------ */
  const canvas = $("#hero-canvas");
  const hero = $("#home");

  if (canvas && hero && !reduceMotion.matches) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const palette = ["56, 189, 248", "129, 140, 248", "94, 234, 212"];
      const pointer = { x: -9999, y: -9999, active: false };
      let width = 0;
      let height = 0;
      let nodes = [];
      let rafId = 0;
      let running = false;
      let heroVisible = true;

      const resizeCanvas = () => {
        const rect = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(56, Math.max(24, Math.round((width * height) / 24000)));
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.6 + 0.7,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: Math.random() * 0.5 + 0.25
        }));
      };

      const drawFrame = () => {
        ctx.clearRect(0, 0, width, height);
        const linkDistance = Math.min(150, Math.max(95, width / 9));

        for (let i = 0; i < nodes.length; i += 1) {
          const node = nodes[i];
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < -10) node.x = width + 10;
          else if (node.x > width + 10) node.x = -10;
          if (node.y < -10) node.y = height + 10;
          else if (node.y > height + 10) node.y = -10;

          if (pointer.active) {
            const pdx = node.x - pointer.x;
            const pdy = node.y - pointer.y;
            const pd = Math.hypot(pdx, pdy) || 0.001;
            if (pd < 140) {
              const force = ((140 - pd) / 140) * 0.016;
              node.vx += (pdx / pd) * force;
              node.vy += (pdy / pd) * force;
            }
          }

          // Keep motion calm over time.
          const speed = Math.hypot(node.vx, node.vy);
          if (speed > 0.7) {
            node.vx *= 0.97;
            node.vy *= 0.97;
          }

          // Connections between nearby particles.
          for (let j = i + 1; j < nodes.length; j += 1) {
            const other = nodes[j];
            const dx = node.x - other.x;
            const dy = node.y - other.y;
            const dist = Math.hypot(dx, dy);
            if (dist < linkDistance) {
              const alpha = (1 - dist / linkDistance) * 0.16;
              ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(other.x, other.y);
              ctx.stroke();
            }
          }

          // Subtle thread towards the cursor.
          if (pointer.active) {
            const dx = node.x - pointer.x;
            const dy = node.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 160) {
              const alpha = (1 - dist / 160) * 0.26;
              ctx.strokeStyle = `rgba(94, 234, 212, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }
        }

        for (let i = 0; i < nodes.length; i += 1) {
          const node = nodes[i];
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${node.color}, ${node.alpha.toFixed(3)})`;
          ctx.fill();
        }

        if (running) rafId = window.requestAnimationFrame(drawFrame);
      };

      const startCanvas = () => {
        if (running) return;
        running = true;
        rafId = window.requestAnimationFrame(drawFrame);
      };

      const stopCanvas = () => {
        running = false;
        window.cancelAnimationFrame(rafId);
      };

      resizeCanvas();
      if (!doc.hidden) startCanvas();

      let resizeTimer = 0;
      window.addEventListener(
        "resize",
        () => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(resizeCanvas, 160);
        },
        { passive: true }
      );

      hero.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerType === "touch") return;
          const rect = canvas.getBoundingClientRect();
          pointer.x = event.clientX - rect.left;
          pointer.y = event.clientY - rect.top;
          pointer.active = true;
        },
        { passive: true }
      );
      hero.addEventListener("pointerleave", () => {
        pointer.active = false;
      });

      doc.addEventListener("visibilitychange", () => {
        if (doc.hidden) stopCanvas();
        else if (heroVisible) startCanvas();
      });

      if ("IntersectionObserver" in window) {
        const heroObserver = new IntersectionObserver(
          (entries) => {
            heroVisible = entries[0].isIntersecting;
            if (heroVisible && !doc.hidden) startCanvas();
            else stopCanvas();
          },
          { threshold: 0.02 }
        );
        heroObserver.observe(hero);
      }
    }
  }

  /* ------------------------------------------------------------------------
     9. PORTRAIT TILT EFFECT
  ------------------------------------------------------------------------ */
  const stage = $("#visual-stage");
  const portraitFrame = $(".portrait-frame");

  if (
    stage &&
    portraitFrame &&
    !reduceMotion.matches &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    let tiltFrame = 0;
    let targetX = 0;
    let targetY = 0;

    const applyTilt = () => {
      tiltFrame = 0;
      portraitFrame.style.setProperty("--rx", `${targetX.toFixed(2)}deg`);
      portraitFrame.style.setProperty("--ry", `${targetY.toFixed(2)}deg`);
    };

    stage.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        const rect = stage.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        targetY = px * 9;
        targetX = -py * 7;
        if (!tiltFrame) tiltFrame = window.requestAnimationFrame(applyTilt);
      },
      { passive: true }
    );

    stage.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      applyTilt();
    });
  }

  /* ------------------------------------------------------------------------
     10. PROJECT MODALS & PHOTO LIGHTBOX
  ------------------------------------------------------------------------ */
  const dialogs = $$("dialog");

  const syncModalState = () => {
    doc.body.classList.toggle("modal-open", Boolean(doc.querySelector("dialog[open]")));
  };

  const openDialog = (dialog) => {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    syncModalState();
  };

  const closeDialog = (dialog) => {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    syncModalState();
  };

  $$("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = doc.getElementById(`project-${button.dataset.project}`);
      openDialog(dialog);
    });
  });

  $$("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = doc.getElementById("photo-dialog");
      const img = dialog ? $("img", dialog) : null;
      if (img && button.dataset.lightbox) img.src = button.dataset.lightbox;
      openDialog(dialog);
    });
  });

  dialogs.forEach((dialog) => {
    // Clicking the dimmed backdrop closes the dialog.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });

    // Covers Escape-triggered closes and native close buttons.
    dialog.addEventListener("close", syncModalState);
    dialog.addEventListener("cancel", () => {
      window.setTimeout(syncModalState, 0);
    });

    $$("[data-close]", dialog).forEach((button) => {
      button.addEventListener("click", () => {
        closeDialog(dialog);
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. COPY-EMAIL BUTTON
  ------------------------------------------------------------------------ */
  const copyNote = $("#copy-note");
  const copyButtons = $$("[data-copy-email]");
  const copyResetTimers = new WeakMap();
  let copyNoteTimer = 0;

  const setCopyNote = (message, state = "") => {
    if (!copyNote) return;
    copyNote.textContent = message;
    copyNote.classList.toggle("is-error", state === "error");
    copyNote.classList.toggle("is-success", state === "success");
    window.clearTimeout(copyNoteTimer);
    if (message) {
      copyNoteTimer = window.setTimeout(
        () => {
          copyNote.textContent = "";
          copyNote.classList.remove("is-error", "is-success");
        },
        state === "error" ? 6000 : 3400
      );
    }
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // Fall through to the legacy fallback below.
    }

    const helper = doc.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-1000px";
    helper.style.left = "-1000px";
    helper.style.opacity = "0";
    doc.body.appendChild(helper);
    helper.select();

    let copied = false;
    try {
      copied = doc.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    helper.remove();
    return copied;
  };

  const getCopyLabel = (button) => button.querySelector(".contact-copy-label");

  const resetCopyButton = (button) => {
    window.clearTimeout(copyResetTimers.get(button));
    copyResetTimers.delete(button);
    button.classList.remove("is-copied", "is-copy-error");
    button.removeAttribute("data-copy-state");
    const label = getCopyLabel(button);
    if (label) label.textContent = button.dataset.copyLabel || "Copy email";
  };

  const setCopyButtonState = (button, state) => {
    window.clearTimeout(copyResetTimers.get(button));
    const copied = state === "copied";
    const failed = state === "error";
    button.classList.toggle("is-copied", copied);
    button.classList.toggle("is-copy-error", failed);
    button.dataset.copyState = state;

    const label = getCopyLabel(button);
    if (label) {
      label.textContent = copied
        ? "Copied!"
        : failed
          ? "Copy failed"
          : button.dataset.copyLabel || "Copy email";
    }

    copyResetTimers.set(
      button,
      window.setTimeout(() => resetCopyButton(button), failed ? 4000 : 3200)
    );
  };

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.dataset.copyEmail || "";
      const copied = await copyText(email);
      if (copied) {
        setCopyButtonState(button, "copied");
        setCopyNote("Email address copied to clipboard.", "success");
      } else {
        setCopyButtonState(button, "error");
        setCopyNote(`Could not copy automatically — email: ${email}`, "error");
      }
    });
  });
})();
