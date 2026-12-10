"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { clamp } from "./planetMath";
import { useLanguage } from "../components/LanguageProvider";

export function useRevealAndLenis(deps = []) {
  const { lang } = useLanguage();
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isLowPowerOrTouch =
      reducedMotion ||
      window.innerWidth <= 768 ||
      window.matchMedia("(pointer: coarse)").matches ||
      (typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4);

    let lenis = null;
    if (!isLowPowerOrTouch) {
      try {
        lenis = new Lenis({
          duration: 1.15,
          smoothWheel: true,
          touchMultiplier: 1.5,
        });
      } catch (_) {
        lenis = null;
      }
    }

    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id === "#" || id === "#work-preview") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -84 });
        else target.scrollIntoView({ behavior: "smooth" });
      }
    };
    document.addEventListener("click", onAnchorClick);

    const revealEls = document.querySelectorAll("[data-reveal]");
    const timers = [];
    function revealElement(el) {
      el.classList.add("in");
      if (el.hasAttribute("data-depth") || el.classList.contains("card")) {
        const rd =
          parseInt(getComputedStyle(el).getPropertyValue("--rd"), 10) || 0;
        const tid = setTimeout(() => el.classList.add("revealed"), rd + 720);
        timers.push(tid);
      }
    }

    let io = null;
    let checkVisibleFallback = null;
    if (reducedMotion) {
      revealEls.forEach((el) => revealElement(el));
    } else {
      io = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              revealElement(entry.target);
              obs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
      );
      revealEls.forEach((el) => io.observe(el));

      checkVisibleFallback = () => {
        const cutoff = window.innerHeight * 0.98;
        revealEls.forEach((el) => {
          if (!el.classList.contains("in")) {
            const rect = el.getBoundingClientRect();
            if (rect.top < cutoff) {
              revealElement(el);
              io.unobserve(el);
            }
          }
        });
      };
      window.addEventListener("scroll", checkVisibleFallback, {
        passive: true,
      });
      if (lenis) {
        lenis.on("scroll", checkVisibleFallback);
      }
      requestAnimationFrame(checkVisibleFallback);
      const safetyTimer = setTimeout(() => {
        revealEls.forEach((el) => {
          if (!el.classList.contains("in")) {
            revealElement(el);
            io.unobserve(el);
          }
        });
      }, 1500);
      timers.push(safetyTimer);
    }

    const depthItems = isLowPowerOrTouch
      ? []
      : Array.from(document.querySelectorAll("[data-depth]")).map((el) => ({
          el,
          depth: parseFloat(el.getAttribute("data-depth")) || 28,
          curY: 0,
          curS: 1,
        }));

    let uiRafId = 0;
    let uiLastT = performance.now() * 0.001;
    let curScrollP = 0;
    const aboutBgEl = document.querySelector(".about-static-bg img");
    const valuesGrid = document.querySelector(".st-values-grid");
    const needsRaf =
      !isLowPowerOrTouch && (Boolean(lenis) || Boolean(aboutBgEl) || Boolean(valuesGrid) || depthItems.length > 0);
    function uiTick(nowMs) {
      if (needsRaf) {
      uiRafId = requestAnimationFrame(uiTick);
    }
      if (lenis) lenis.raf(nowMs);
      const now = nowMs * 0.001;
      const dt = Math.min(Math.max(now - uiLastT, 0), 0.05);
      uiLastT = now;

      if (aboutBgEl) {
        const maxS = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const targetP = clamp((window.scrollY || 0) / maxS, 0, 1);
        curScrollP += (targetP - curScrollP) * Math.min(1, dt * 6);
        const sc = 1.04 + curScrollP * 0.4;
        aboutBgEl.style.transform = `translate3d(0, 0, 0) scale(${sc.toFixed(4)})`;
      }

      if (valuesGrid) {
        const gridRect = valuesGrid.getBoundingClientRect();
        const gridProgress = clamp(
          (gridRect.top +
            gridRect.height * 0.5 -
            (window.innerHeight || 900) * 0.5) /
            ((window.innerHeight || 900) * 0.75),
          -1,
          1,
        );
        const valuesOrbit = (curScrollP * 360 + gridProgress * -28).toFixed(2);
        valuesGrid.style.setProperty("--values-orbit", `${valuesOrbit}deg`);
      }

      if (depthItems.length) {
        const vh = window.innerHeight || 900;
        const damp = Math.min(1, dt * 8.5);
        for (const item of depthItems) {
          if (!item.el.classList.contains("revealed")) continue;
          const rect = item.el.getBoundingClientRect();
          const baseCenterY = rect.top + rect.height * 0.5 - item.curY;
          const rel = clamp(
            (baseCenterY - vh * 0.5) / (vh * 0.65),
            -1.25,
            1.25,
          );
          const targetY = rel * item.depth;
          const targetS = 1 - Math.abs(rel) * 0.032;
          item.curY += (targetY - item.curY) * damp;
          item.curS += (targetS - item.curS) * damp;
          item.el.style.setProperty("--sy", item.curY.toFixed(2) + "px");
          item.el.style.setProperty("--sc", item.curS.toFixed(4));
        }
      }
    }
    if (needsRaf) {
      uiRafId = requestAnimationFrame(uiTick);
    }

    return () => {
      cancelAnimationFrame(uiRafId);
      document.removeEventListener("click", onAnchorClick);
      if (checkVisibleFallback)
        window.removeEventListener("scroll", checkVisibleFallback);
      if (io) io.disconnect();
      timers.forEach((t) => clearTimeout(t));
      if (lenis) lenis.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, ...deps]);
}
