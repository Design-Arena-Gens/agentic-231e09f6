"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function Providers({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!gsap.core.globals().ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    lenisRef.current = new Lenis({
      duration: 1.4,
      smoothWheel: true,
      smoothTouch: false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });

    const lenis = lenisRef.current;

    let animationFrameId = null;

    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.defaults({ scroller: null });

    const ctx = gsap.context(() => {
      ScrollTrigger.scrollerProxy(document.body, {
        scrollTop(value) {
          if (arguments.length && lenis) {
            lenis.scrollTo(value, { immediate: true });
          }
          return lenis ? lenis.scroll : window.scrollY || window.pageYOffset;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight
          };
        }
      });

      const revealSections = gsap.utils.toArray(".reveal-section");
      revealSections.forEach((section, index) => {
        gsap.set(section, { autoAlpha: 0, y: 60 });
        ScrollTrigger.create({
          trigger: section,
          start: "top 75%",
          once: true,
          onEnter: () => {
            gsap.to(section, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              delay: index === 0 ? 0.2 : 0
            });
            if (lenis && index > 0) {
              lenis.scrollTo(section, { offset: -120, duration: 1.1 });
            }
          }
        });
      });
    }, document.body);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      ctx.revert();
      lenis?.destroy();
      ScrollTrigger.killAll();
    };
  }, []);

  return <>{children}</>;
}
