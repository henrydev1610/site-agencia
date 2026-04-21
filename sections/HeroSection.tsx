"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeroInteractiveBackground } from "@/components/hero/HeroInteractiveBackground";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const utilityItems = [
  "AVAILABLE FOR SELECT PROJECTS",
  "BASED IN BRAZIL",
  "FRONTEND / CREATIVE DEV",
  "2026"
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const utilityRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const lines = Array.from(section.querySelectorAll<HTMLElement>("[data-hero-line]"));
    const utilityItemsNode = Array.from(
      utilityRef.current?.querySelectorAll<HTMLElement>("[data-utility-item]") ?? []
    );

    if (reducedMotion) {
      gsap.set([lines, utilityItemsNode, subtitleRef.current, scrollCueRef.current], {
        clearProps: "all"
      });
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

      timeline.fromTo(
        utilityItemsNode,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 1.5 }
      );

      timeline.fromTo(
        lines,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 1.5 },
        "-=1.05"
      );

      timeline.fromTo(
        subtitleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5 },
        "-=1.0"
      );

      timeline.fromTo(
        scrollCueRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5 },
        "-=1.1"
      );

      gsap.to("[data-float]", {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate min-h-screen border-b border-white/20 bg-base text-paper"
      aria-label="Hero"
    >
      <HeroInteractiveBackground />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/20" aria-hidden />

      <div className="site-grid relative z-10">
        <div className="grid min-h-screen grid-cols-12 border-x border-white/20">
          <div ref={utilityRef} className="col-span-12 grid grid-cols-12 border-b border-white/20">
            {utilityItems.map((item, index) => (
              <div
                key={item}
                data-utility-item
                className={`col-span-12 px-5 py-3 text-[clamp(0.62rem,0.52vw,0.76rem)] uppercase tracking-[0.2em] text-paper/70 md:col-span-3 md:px-8 lg:px-10 ${
                  index < utilityItems.length - 1 ? "md:border-r md:border-white/20" : ""
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="col-span-12 grid grid-cols-12">
            <div className="col-span-12 border-b border-white/20 p-5 pb-8 md:col-span-9 md:p-8 md:pb-12 lg:p-10">
              <div className="hero-line-wrap">
                <p data-hero-line className="hero-display-headline uppercase text-paper">
                  BUILD
                </p>
              </div>
              <div className="hero-line-wrap md:pl-[6%]">
                <p data-hero-line className="hero-display-headline uppercase text-paper">
                  <span className="text-sage">BOLD</span> DIGITAL
                </p>
              </div>
              <div className="hero-line-wrap md:pl-[14%]">
                <p data-hero-line className="hero-display-headline uppercase text-paper">
                  <em className="not-italic md:italic">EXPERIENCES</em>
                </p>
              </div>
              <div className="hero-line-wrap md:pl-[8%]">
                <p data-hero-line className="hero-display-headline uppercase text-paper">
                  WITH PRECISION
                </p>
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-between border-b border-white/20 p-5 md:col-span-3 md:p-8 lg:p-10">
              <div ref={subtitleRef} className="space-y-5">
                <p className="text-[clamp(0.7rem,0.58vw,0.82rem)] uppercase tracking-[0.18em] text-paper/52">
                  Creative Portfolio
                </p>
                <p className="text-[clamp(0.93rem,1vw,1.08rem)] leading-[1.35] text-paper/84">
                  Editorial UX, creative coding e engenharia front-end para marcas que exigem clareza, presenca e alta performance.
                </p>
                <Link
                  href="#work"
                  className="invert-button w-fit border-paper text-paper hover:bg-paper hover:text-base"
                >
                  View Cases
                </Link>
              </div>
              <p
                data-float
                className="mt-10 text-[clamp(0.72rem,0.6vw,0.84rem)] uppercase tracking-[0.15em] text-paper/55"
              >
                Studio-grade interfaces.
              </p>
            </div>

            <div
              ref={scrollCueRef}
              className="col-span-12 flex items-end justify-between px-5 py-4 md:px-8 lg:px-10"
            >
              <p className="text-[clamp(0.68rem,0.56vw,0.78rem)] uppercase tracking-[0.2em] text-paper/60">
                Scroll
              </p>
              <div className="flex items-center gap-3">
                <span className="block h-8 w-px bg-paper/45" aria-hidden />
                <span className="text-[clamp(0.95rem,0.8vw,1.05rem)] text-paper/65" aria-hidden>
                  &darr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
