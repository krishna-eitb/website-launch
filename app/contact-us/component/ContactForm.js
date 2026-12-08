"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

function validate(values) {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const digits = values.phone.replace(/\D/g, "");

  if (!digits) {
    errors.phone = "Phone number is required.";
  } else if (digits.length !== 10) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }

  return errors;
}

function fieldClass(hasError) {
  return `w-full rounded-[8px] border bg-white/10 px-4 py-3 text-white placeholder:text-white/45 outline-none transition focus:ring-2 ${
    hasError
      ? "border-red-300/70 focus:border-red-300 focus:ring-red-300/30"
      : "border-white/25 focus:border-gold focus:ring-gold/40"
  }`;
}

const labelClass = "mb-2 block font-body text-sm font-medium text-white/80";

export default function ContactForm() {
  const root = useRef(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.fromTo(
          ".contact-form-card",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" }
        );

        return () => tl.kill();
      });

      // Reduced motion: show the final state, no movement
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".contact-form-card", { opacity: 1, y: 0 });
      });
    },
    { scope: root }
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValue =
      name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-ink py-20 md:py-28"
    >
      <div className="container-page">
        <div className="contact-form-card mx-auto max-w-[720px] rounded-[16px] border border-white/20 bg-white/10 p-6 font-body opacity-0 shadow-2xl backdrop-blur-xl sm:p-8 lg:p-10">
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={labelClass}>
                  First name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder="Jane"
                  value={values.firstName}
                  onChange={handleChange}
                  className={fieldClass(false)}
                />
              </div>

              <div>
                <label htmlFor="lastName" className={labelClass}>
                  Last name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Doe"
                  value={values.lastName}
                  onChange={handleChange}
                  className={fieldClass(false)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email <span className="text-gold">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={fieldClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-2 text-sm text-red-200">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone <span className="text-gold">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                autoComplete="tel"
                placeholder="10-digit number"
                value={values.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={fieldClass(Boolean(errors.phone))}
              />
              {errors.phone && (
                <p id="phone-error" role="alert" className="mt-2 text-sm text-red-200">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us a little about the project…"
                value={values.message}
                onChange={handleChange}
                className={`${fieldClass(false)} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-[10px] bg-gold px-8 py-3 font-medium text-ink transition hover:bg-gold-deep hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
            >
              Send enquiry
            </button>

            {submitted && (
              <p role="status" className="text-center text-sm text-white/85">
                Thanks — we’ll be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
