"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SiteMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        compact: "(max-width: 900px)",
      },
      (context) => {
        const { motion, compact } = context.conditions ?? {};
        if (!motion) return;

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

        // Lift the final paper sheet to uncover the dark collaboration workbench underneath.
        const aboutStage = document.querySelector<HTMLElement>(".about-stage");
        const paperSheet = aboutStage?.querySelector<HTMLElement>(".paper-sheet");
        if (aboutStage && paperSheet) {
          const radius = compact ? "14px" : "24px";
          const paperShadow = aboutStage.querySelector<HTMLElement>(".paper-shadow");
          const edge1 = aboutStage.querySelector<HTMLElement>(".paper-edge-1");
          const edge2 = aboutStage.querySelector<HTMLElement>(".paper-edge-2");
          const folioTail = aboutStage.querySelector<HTMLElement>(".folio-tail");
          const servicesReveal = document.querySelector<HTMLElement>(".services-reveal");
          const servicesGlow = document.querySelector<HTMLElement>(".services-glow");

          const peel = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: aboutStage,
              start: "bottom 96%",
              end: compact ? "bottom 24%" : "bottom 16%",
              scrub: true,
            },
          });

          peel.fromTo(
            paperSheet,
            {
              scale: 1,
              y: 0,
              borderBottomLeftRadius: "0px",
              borderBottomRightRadius: "0px",
            },
            {
              scale: compact ? 0.962 : 0.952,
              y: compact ? -14 : -24,
              borderBottomLeftRadius: radius,
              borderBottomRightRadius: radius,
            },
            0,
          );

          if (paperShadow) {
            peel.fromTo(paperShadow, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1 }, 0);
          }
          if (edge1) {
            peel.fromTo(
              edge1,
              {
                opacity: 0.42,
                y: 3,
                scaleX: 1,
                borderBottomLeftRadius: "0px",
                borderBottomRightRadius: "0px",
              },
              {
                opacity: 0.9,
                y: compact ? -6 : -14,
                scaleX: compact ? 0.928 : 0.922,
                borderBottomLeftRadius: radius,
                borderBottomRightRadius: radius,
              },
              0,
            );
          }
          if (edge2) {
            peel.fromTo(
              edge2,
              {
                opacity: 0,
                y: 0,
                scaleX: 0.96,
                borderBottomLeftRadius: "0px",
                borderBottomRightRadius: "0px",
              },
              {
                opacity: 0.65,
                y: compact ? 2 : -5,
                scaleX: compact ? 0.892 : 0.888,
                borderBottomLeftRadius: radius,
                borderBottomRightRadius: radius,
              },
              0,
            );
          }
          if (folioTail) {
            peel.fromTo(
              folioTail,
              { opacity: 1, y: 0 },
              { opacity: 0, y: -8, duration: 0.38 },
              0,
            );
          }
          if (servicesReveal) {
            peel.fromTo(
              servicesReveal,
              { y: compact ? -34 : -62, scale: 0.986 },
              { y: 0, scale: 1 },
              0,
            );
          }
          if (servicesGlow) {
            peel.fromTo(servicesGlow, { opacity: 0.28 }, { opacity: 1 }, 0);
          }
        }

        // Ink-reveal the 04 teaching quote clause by clause as it enters the reading zone.
        const quote = document.querySelector<HTMLElement>(".bio blockquote");
        const inkSegments = quote
          ? gsap.utils.toArray<HTMLElement>(".ink-segment", quote)
          : [];
        if (quote && inkSegments.length > 0) {
          const accentSegment = quote.querySelector<HTMLElement>(".ink-accent");
          const copperColor =
            getComputedStyle(document.documentElement).getPropertyValue("--copper").trim() ||
            "#87451e";
          const baseTextColor = getComputedStyle(quote).color || "#19302d";

          const inkReveal = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: quote,
              start: compact ? "top 88%" : "top 84%",
              end: compact ? "bottom 56%" : "bottom 52%",
              scrub: true,
            },
          });

          inkReveal.fromTo(
            inkSegments,
            { opacity: 0.42 },
            { opacity: 1, duration: 0.55, stagger: 0.28 },
            0,
          );

          if (accentSegment) {
            const accentStart = Math.max(0, (inkSegments.length - 1) * 0.28);
            inkReveal.fromTo(
              accentSegment,
              { color: baseTextColor },
              { color: copperColor, duration: 0.55 },
              accentStart,
            );
          }
        }

        gsap.utils
          .toArray<HTMLElement>(".story, .projects article, .bottom, .bio blockquote, .case-study")
          .forEach((el) => {
            const isProjectCard = el.matches("article");
            const index = isProjectCard
              ? Array.from(document.querySelectorAll(".projects article")).indexOf(el)
              : 0;
            gsap.from(el, {
              y: isProjectCard ? 16 : 30,
              duration: isProjectCard ? 0.68 : 0.85,
              delay: compact ? 0 : index * 0.055,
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
      },
    );
    return () => media.revert();
  }, []);
  return <div className="reading-progress" aria-hidden="true" />;
}
