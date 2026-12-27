import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const main = document.querySelector("main");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!main || prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const targets = new Set<HTMLElement>();
    const mark = (element: Element, kind: string) => {
      if (!(element instanceof HTMLElement)) return;
      element.dataset.scrollReveal = "";
      element.dataset.revealKind = kind;
      targets.add(element);
    };

    main.querySelectorAll("section h1, section h2").forEach((heading) => mark(heading, "heading"));
    main.querySelectorAll("section img").forEach((image) => mark(image, "image"));
    main.querySelectorAll("section .grid").forEach((grid) => {
      Array.from(grid.children).forEach((item, index) => {
        mark(item, index % 2 === 0 ? "from-left" : "from-right");
        (item as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(index, 5) * 70}ms`);
      });
    });

    const callToActionHeading = document.querySelector("#root > div > section h2");
    if (callToActionHeading) mark(callToActionHeading, "heading");

    let observer: IntersectionObserver;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).dataset.revealed = "true";
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
      );

      targets.forEach((element) => {
        observer.observe(element);
        element.dataset.scrollRevealReady = "true";
      });
    } catch {
      targets.forEach((element) => {
        delete element.dataset.scrollReveal;
        delete element.dataset.revealKind;
        delete element.dataset.scrollRevealReady;
        delete element.dataset.revealed;
        element.style.removeProperty("--reveal-delay");
      });
      return;
    }

    const parallaxElements = Array.from(main.querySelectorAll<HTMLElement>("[data-parallax]"));
    let animationFrame = 0;
    const updateParallax = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        parallaxElements.forEach((element) => {
          const rect = element.getBoundingClientRect();
          const centerOffset = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight;
          const offset = Math.max(-0.75, Math.min(0.75, centerOffset)) * 20;
          element.style.setProperty("--parallax-y", `${offset}px`);
        });
        animationFrame = 0;
      });
    };

    if (parallaxElements.length) {
      updateParallax();
      window.addEventListener("scroll", updateParallax, { passive: true });
      window.addEventListener("resize", updateParallax);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      targets.forEach((element) => {
        delete element.dataset.scrollReveal;
        delete element.dataset.revealKind;
        delete element.dataset.scrollRevealReady;
        delete element.dataset.revealed;
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
};

export default ScrollReveal;