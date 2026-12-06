"use client";

import { useLanguage } from "./language";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { salon } from "../salon";

function afterPagePaint(setup: () => void) {
  // Give Next's streamed components time to hydrate before GSAP sets inline styles.
  let animationFrame = 0;
  const schedule = () => {
    animationFrame = requestAnimationFrame(() => {
      animationFrame = requestAnimationFrame(setup);
    });
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    cancelAnimationFrame(animationFrame);
  };
}

export function SiteMotion() {
  const { language, t } = useLanguage();
  const pathname = usePathname();
  const opening = useRef<HTMLDialogElement>(null);
  const firstPath = useRef(pathname);
  const played = useRef(false);

  useEffect(() => {
    const dialog = opening.current;
    if (!dialog || firstPath.current !== "/" || window.location.hash) return;
    const motion = gsap.matchMedia();
    const cancelPaint = afterPagePaint(() => {
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        if (played.current || window.location.pathname !== "/" || window.location.hash || window.scrollY > 0 || document.querySelector("dialog[open]")) return;
        const photo = document.querySelector(".hero-photo .photo");
        if (!photo) return;

        const finish = () => {
          played.current = true;
          if (dialog.open) dialog.close();
        };

        let photoReveal: Animation | undefined;
        dialog.showModal();
        const timeline = gsap.timeline()
          .fromTo(".opening-type", { autoAlpha: 0, xPercent: 8 }, { autoAlpha: 1, xPercent: -9, duration: 1.12, ease: "power2.out" }, 0.04)
          .fromTo(".opening-statement", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.43, ease: "power3.out" }, 0.16)
          .to(".opening-statement, .opening-type", { autoAlpha: 0, duration: 0.21, ease: "power2.in" }, 1.03)
          .call(() => {
            photoReveal = photo.animate([{ clipPath: "inset(0 0 0 22%)" }, { clipPath: "inset(0)" }], {
              duration: 680,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            });
          }, [], 1.12)
          .to(dialog, { opacity: 0, duration: 0.34, ease: "power2.inOut" }, 1.21)
          .call(finish, [], 1.55);

        const skip = (event: Event) => {
          event.preventDefault();
          timeline.kill();
          photoReveal?.cancel();
          finish();
          document.getElementById("main")?.focus({ preventScroll: true });
        };
        const skipButton = dialog.querySelector("button");
        dialog.addEventListener("cancel", skip);
        skipButton?.addEventListener("click", skip);

        return () => {
          photoReveal?.cancel();
          if (dialog.open) dialog.close();
          dialog.removeEventListener("cancel", skip);
          skipButton?.removeEventListener("click", skip);
        };
      });
    });
    return () => {
      cancelPaint();
      motion.revert();
    };
  }, []);

  useEffect(() => {
    if (pathname === "/booking" || pathname === "/studio") return;
    const motion = gsap.matchMedia();
    const cancelPaint = afterPagePaint(() => {
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const animations: Animation[] = [];
        const heading = pathname === "/" ? null : document.querySelector(".page-heading");
        if (heading) {
          animations.push(heading.animate([
            { opacity: 0.45, transform: "translateY(7px)" },
            { opacity: 1, transform: "none" },
          ], { duration: 320, easing: "ease-out" }));
        }

        const observer = new IntersectionObserver((entries) => {
          entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            observer.unobserve(target);
            const startClip = target.getAttribute("data-reveal") === "image" ? "inset(0 0 0 16%)" : "inset(0 0 45% 0)";
            animations.push(target.animate([{ clipPath: startClip }, { clipPath: "inset(0)" }], {
              duration: 680,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            }));
          });
        });

        if (!window.location.hash) {
          document.querySelectorAll("[data-reveal]").forEach((element) => {
            if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
          });
        }

        return () => {
          observer.disconnect();
          animations.forEach((animation) => animation.cancel());
        };
      });
    });
    return () => {
      cancelPaint();
      motion.revert();
    };
  }, [pathname]);

  return (
    <dialog className="opening" ref={opening} aria-label={t("{salon} opening animation", { salon: salon.name })}>
      <div className="opening-type" aria-hidden="true">{t("Welcome to {salon}", { salon: salon.name })}</div>
      <p className="opening-statement">{t("Beauty begins")} <em>{language === "en" ? "with you." : "由你開始。"}</em></p>
      <button className="text-link opening-skip" type="button">{t("Skip intro")}</button>
    </dialog>
  );
}
