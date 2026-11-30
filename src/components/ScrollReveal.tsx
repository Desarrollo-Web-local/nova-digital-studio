"use client";

import { useEffect } from "react";

/**
 * Activa la aparición al hacer scroll de los elementos con [data-reveal].
 * Solo oculta el contenido cuando JS está activo (html[data-reveal-ready]), así
 * sin JS todo se ve normal. Cada elemento se anima una sola vez.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-visible", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    const observed = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-reveal]:not([data-visible])").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
    };

    scan();
    root.setAttribute("data-reveal-ready", "");

    // El portafolio y las reseñas llegan después (streaming): se observan al aparecer
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.removeAttribute("data-reveal-ready");
    };
  }, []);

  return null;
}
