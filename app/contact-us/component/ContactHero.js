"use client";

import { Fragment, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const HEADING = "Contact Us";
const HEADING_WORDS = HEADING.split(" ");

export default function ContactHero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        // The photograph settles: a slow push-out
        tl.fromTo(
          ".contact-bg",
          { scale: 1.06 },
          { scale: 1, duration: 2.4, ease: "power3.out" },
          0
        );
        tl.fromTo(
          ".contact-shade",
          { opacity: 0 },
          { opacity: 1, duration: 1.6, ease: "power2.out" },
          0
        );

        // The heading rises out of its mask, letter by letter
        tl.fromTo(
          ".contact-char",
          { yPercent: 110, opacity: 0, filter: "blur(10px)" },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power4.out",
            stagger: 0.04,
          },
          0.35
        );

        // Supporting copy follows once the heading has landed
        tl.fromTo(
          ".contact-body",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" },
          "-=0.7"
        );

        return () => tl.kill();
      });

      // Reduced motion: show the final state, no movement
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".contact-bg", { scale: 1 });
        gsap.set(".contact-shade", { opacity: 1 });
        gsap.set(".contact-char", { yPercent: 0, opacity: 1, filter: "blur(0px)" });
        gsap.set(".contact-body", { opacity: 1, y: 0 });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative isolate h-[450px] w-full overflow-hidden bg-ink"
    >
      {/* Background image */}
      <Image
        src="/contact-hero.png"
        alt="A Studio R architectural interior in warm daylight"
        fill
        priority
        sizes="100vw"
        className="contact-bg object-cover object-center will-change-transform"
      />

      {/* Overlays for legibility */}
      <div className="contact-shade absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />

      {/* Centered content */}
      <div className="container-page relative z-10 flex h-full items-center justify-center">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 className="font-heading text-[44px] leading-[1.05] text-white md:text-[68px] lg:text-[96px]">
            <span className="sr-only">{HEADING}</span>
            <span aria-hidden="true">
              {HEADING_WORDS.map((word, i) => (
                <Fragment key={word}>
                  <span className="inline-block whitespace-nowrap">
                    {word.split("").map((char, j) => (
                      <span
                        key={`${char}-${j}`}
                        className="inline-block overflow-hidden align-bottom"
                      >
                        <span className="contact-char inline-block opacity-0 will-change-transform">
                          {char}
                        </span>
                      </span>
                    ))}
                  </span>
                  {i < HEADING_WORDS.length - 1 ? " " : null}
                </Fragment>
              ))}
            </span>
          </h1>

          <p className="contact-body mx-auto mt-6 max-w-[560px] text-white/85 opacity-0">
            Tell us about your project. We’ll get back to you within two
            business days.
          </p>
        </div>
      </div>
    </section>
  );
}
