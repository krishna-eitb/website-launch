"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const GOLD = "#C3A83F"; // sampled from the logo "r"

function SplitWord({ text }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="char inline-block origin-bottom-left opacity-0 will-change-transform"
          aria-hidden="true"
        >
          {char}
        </span>
      ))}
    </span>
  );
}

// Real brush texture taken from the logo (public/brush.png)
function BrushStroke() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brush.png"
      alt=""
      aria-hidden="true"
      className="brush pointer-events-none absolute -left-[8%] -bottom-[0.18em] -z-10 h-[0.44em] w-[112%] max-w-none select-none"
    />
  );
}

export default function Hero() {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          noPreference: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduceMotion } = context.conditions;

          if (reduceMotion) {
            gsap.set(".bg, .shade, .fade, .track, .char, .late", {
              clearProps: "all",
            });
            gsap.set(".shade, .fade, .track, .char, .late", {
              opacity: 1,
              visibility: "visible",
            });
            return;
          }

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.fromTo(".bg", { scale: 1.12 }, { scale: 1, duration: 2.2, ease: "power2.out" })
            .fromTo(".shade", { opacity: 0 }, { opacity: 1, duration: 1.4 }, "-=1.8")
            .fromTo(
              ".fade",
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
              "-=1.2"
            )
            // brush paints from left to right
            .fromTo(
              ".brush",
              { clipPath: "inset(-50% 100% -50% 0%)" },
              { clipPath: "inset(-50% 0% -50% 0%)", duration: 0.9, ease: "power2.inOut" },
              "-=0.3"
            )
            .fromTo(
              ".char",
              { opacity: 0, x: -22, y: 18, skewX: -8 },
              { opacity: 1, x: 0, y: 0, skewX: 0, duration: 0.65, stagger: 0.035 },
              "-=0.5"
            )
            .fromTo(
              ".late",
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
              "-=0.35"
            );
        }
      );

      return () => mm.revert();
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="relative isolate flex min-h-screen w-full flex-col overflow-hidden bg-[#1D1D1F] text-white"
      aria-label="Studio R — Architecture, Engineering and Construction"
    >
      {/* Background image */}
      <div className="bg absolute inset-0 -z-20">
        <Image
          src="/hero.png"
          alt="Contemporary cliffside villa"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Image overlays */}
      <div className="shade absolute inset-0 -z-10 bg-black/35 opacity-0" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/10 to-black/55" />

      {/* Header */}
      <header className="flex w-full items-center justify-between px-6 py-7 md:px-12 lg:px-16">
        <div className="fade opacity-0">
          <Image
            src="/1000108362.png"
            alt="Studio R"
            width={150}
            height={60}
            priority
            className="h-auto w-[110px] object-contain md:w-[140px]"
          />
        </div>
      </header>

      {/* Main hero content */}
      <main className="flex flex-1 items-center px-6 py-16 md:px-12 lg:px-16">
        <div className="w-full max-w-[1440px]">
          <p className="fade mb-5 text-[10px] font-medium uppercase tracking-[2.4px] text-white/75 opacity-0 md:text-xs">
            Architecture · Engineering · Construction
          </p>

          {/* Primary heading */}
          <h1 className="fade max-w-5xl text-[clamp(44px,7vw,96px)] font-medium leading-[1.02] tracking-[-0.055em] text-white opacity-0">
            <span className="relative isolate inline-block">
              Architecture
              <BrushStroke />
            </span>{" "}
            designed around <span style={{ color: GOLD }}>life.</span>
          </h1>

          {/* Secondary heading */}
          <h2
            className="mt-6 whitespace-nowrap text-[clamp(32px,5vw,64px)] font-medium leading-[1.05] tracking-[-0.045em] text-white"
            aria-label="Coming soon"
          >
            <SplitWord text="Coming" /> <SplitWord text="soon" />
          </h2>

          <p className="late mt-7 max-w-md text-sm leading-7 text-white/75 opacity-0 md:text-base">
            Thoughtfully designed spaces. A new perspective on architecture
            and the way we live.
          </p>
        </div>
      </main>
    </section>
  );
}