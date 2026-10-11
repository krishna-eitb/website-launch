"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Splits a word into per-character spans so each letter animates on its own.
function SplitWord({ text }) {
  return (
    <span className="block whitespace-nowrap" aria-hidden="true">
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="char inline-block origin-bottom-left opacity-0 will-change-transform"
        >
          {char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        // 1. The photograph settles: slow push-out, shade fades in with it
        tl.fromTo(
          ".bg",
          { scale: 1.12 },
          { scale: 1, duration: 3.2, ease: "power3.out" },
          0
        );
        tl.fromTo(
          ".shade",
          { opacity: 0 },
          { opacity: 1, duration: 2, ease: "power2.out" },
          0
        );

        // 2. Brand mark and subheading: a quiet arrival, no movement
        tl.to(".fade", { opacity: 1, duration: 1.4, stagger: 0.2, ease: "power2.out" }, 0.5);
        tl.fromTo(
          ".track",
          { letterSpacing: "0.38em" },
          { letterSpacing: "0.2em", duration: 2.2, ease: "power3.out" },
          0.5
        );

        // 3. The one big moment: letters glide in from the left, leaning
        //    forward, and settle with a single soft overshoot
        tl.fromTo(
          ".char",
          { x: () => -window.innerWidth * 0.75, skewX: -16, opacity: 0 },
          {
            x: 0,
            skewX: 0,
            opacity: 1,
            duration: 1.9,
            ease: "back.out(1.15)",
            stagger: { each: 0.07, from: "start" },
            force3D: true,
          },
          0.8
        );

        // 4. Supporting text follows once the title has landed
        tl.fromTo(
          ".late",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 1.4, stagger: 0.2, ease: "power3.out" },
          "-=0.9"
        );
      });

      // Reduced motion: show everything, no movement
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".fade", ".char", ".late"], { opacity: 1 });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative isolate min-h-screen w-full overflow-hidden bg-[#0d1b2e] font-body text-white"
    >
      {/* Background image */}
      <div
        className="bg absolute inset-0 -z-20 bg-cover bg-[72%_center] bg-no-repeat will-change-transform md:bg-center"
        style={{ backgroundImage: "url('/hero.png')" }}
        role="img"
        aria-label="A modern cliffside villa with an infinity pool at dusk"
      />
      {/* Shade on the left for legibility; the building on the right stays clear */}
      <div className="shade absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent md:via-transparent" />
      <div className="shade absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="flex min-h-screen flex-col justify-between px-6 py-8 sm:px-10 md:px-14 md:py-10">
        {/* Top: brand mark */}
        <h2 className="fade text-sm font-medium leading-tight tracking-[0.22em] opacity-0 sm:text-base">
          STUDIO R
        </h2>

        {/* Middle: subheading, title, tagline */}
        <div className="py-16">
          <p className="fade track mb-5 text-[0.7rem] tracking-[0.2em] text-white/75 opacity-0 sm:text-xs">
            ARCHITECTURE · ENGINEERING · CONSTRUCTION
          </p>

          <h1
            className="text-[clamp(4rem,13.5vw,13rem)] font-medium uppercase leading-[0.86] tracking-[-0.04em]"
            aria-label="Coming soon"
          >
            <SplitWord text="COMING" />
            <SplitWord text="SOON" />
          </h1>

        </div>

        {/* Bottom: paragraph */}
        <div className="max-w-md space-y-4 text-sm font-light leading-relaxed text-white/85 sm:text-[0.95rem]">
          <p className="late opacity-0">
            Great architecture is not simply built. It is envisioned, refined,
            and brought to life with purpose.
          </p>
        </div>
      </div>
    </section>
  );
}