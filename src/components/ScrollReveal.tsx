"use client";

import { useEffect } from "react";

/** Fracción del elemento que debe verse para animarlo (equivale a viewport={{ amount: 0.15 }}) */
const AMOUNT = 0.15;

/**
 * Activa la aparición al hacer scroll de los elementos con [data-reveal].
 * Solo oculta el contenido cuando JS está activo (html[data-reveal-ready]), así
 * sin JS todo se ve normal. Cada elemento se anima una sola vez (once: true).
 *
 * Salvaguardas para pantallas táctiles:
 * - Elementos más altos que la pantalla: basta con que cubran el 15% del viewport.
 * - Si se salta una sección (ancla, scroll muy rápido), lo que quedó arriba se muestra igual.
 * - Al llegar al final de la página se muestra todo lo pendiente.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const pending = new Set<Element>();

    const show = (el: Element) => {
      el.setAttribute("data-visible", "");
      pending.delete(el);
      io.unobserve(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const vh = entry.rootBounds?.height ?? window.innerHeight;
          const enough =
            entry.intersectionRatio >= AMOUNT || entry.intersectionRect.height >= vh * AMOUNT;
          if (enough) show(entry.target);
        }
      },
      { threshold: [0, AMOUNT, 0.3, 0.6, 1] },
    );

    const scan = () => {
      document.querySelectorAll("[data-reveal]:not([data-visible])").forEach((el) => {
        if (pending.has(el)) return;
        pending.add(el);
        io.observe(el);
      });
    };

    // Revisión barata por frame mientras se hace scroll: nada debe quedar oculto por encima
    let frame = 0;
    const sweep = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
      pending.forEach((el) => {
        if (atBottom || el.getBoundingClientRect().bottom < 0) show(el);
      });
    };
    const onScroll = () => {
      if (!frame && pending.size > 0) frame = requestAnimationFrame(sweep);
    };

    scan();
    root.setAttribute("data-reveal-ready", "");
    window.addEventListener("scroll", onScroll, { passive: true });

    // El portafolio y las reseñas llegan después (streaming): se observan al aparecer
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-reveal-ready");
    };
  }, []);

  return null;
}
