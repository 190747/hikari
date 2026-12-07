import { useEffect } from "react";
import gsap from "gsap";
import { animate, stagger } from "animejs";

/**
 * Animaciones compartidas de HIKARI Academy.
 * - GSAP: entrada escalonada (.ac-reveal) e inclinación 3D de tarjetas (.ac-card).
 * - Anime.js: flotación continua de glifos (.ac-float).
 * Se desactivan si el usuario prefiere movimiento reducido.
 */
export default function useAcademyMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const cleanups = [];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ac-reveal",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity" }
      );

      // Inclinación suave solo con puntero fino (no en táctil)
      if (window.matchMedia("(hover: hover)").matches) {
        root.querySelectorAll(".ac-card").forEach((card) => {
          const onMove = (e) => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(card, { rotateY: x * 8, rotateX: -y * 8, y: -6, transformPerspective: 900, duration: 0.4, ease: "power2.out" });
          };
          const onLeave = () => gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        });
      }
    }, root);

    const floaters = root.querySelectorAll(".ac-float");
    const floatAnim = floaters.length
      ? animate(floaters, {
          translateY: [-10, 10],
          rotate: [-6, 6],
          duration: 3200,
          alternate: true,
          loop: true,
          ease: "inOutSine",
          delay: stagger(260),
        })
      : null;

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      floatAnim?.revert?.();
    };
  }, [rootRef]);
}

/** Actualiza el título del documento mientras la página está montada. */
export function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
