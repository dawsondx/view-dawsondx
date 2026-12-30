"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SiteMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".film", {
        scale: 1.09,
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>(".photo").forEach((photo) => {
        const trigger = { trigger: photo, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(
          photo.querySelector("img"),
          { scale: 1.23, yPercent: 6 },
          { scale: 1.03, yPercent: -1, ease: "none", scrollTrigger: trigger },
        );
      });
      gsap.utils
        .toArray<HTMLElement>(".story, .projects article, .bottom, .bio blockquote, .case-study")
        .forEach((el) => {
          const index = el.matches("article")
            ? Array.from(document.querySelectorAll(".projects article")).indexOf(el)
            : 0;
          gsap.from(el, {
            y: 30,
            duration: 0.85,
            delay: window.innerWidth > 900 ? index * 0.11 : 0,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          });
        });
      // Play each illustration once on touch screens, where hover is unavailable.
      const covers = gsap.utils.toArray<HTMLElement>(".workart");
      if (matchMedia("(hover:none)").matches) {
        covers.forEach((cover) =>
          ScrollTrigger.create({
            trigger: cover,
            start: "top 75%",
            once: true,
            onEnter: () => cover.classList.add("playing"),
          }),
        );
      }
      // Align the chapter scenes again after native disclosures change the page height.
      const size = new ResizeObserver(() => ScrollTrigger.refresh());
      size.observe(document.body);
      return () => {
        size.disconnect();
        covers.forEach((cover) => cover.classList.remove("playing"));
      };
    });
    return () => media.revert();
  }, []);
  return <div className="reading-progress" aria-hidden="true" />;
}
