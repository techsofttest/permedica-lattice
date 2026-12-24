"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const HERO_SLIDES = [
  {
    eyebrow: "PERMEDICA ORTHOPEDICS · INDIA",
    titleLine1: "Engineering",
    titleLine2: "possibilities.",
    titleLine3: "Advancing mobility.",
    description:
      "Discover the Permedica orthopaedic portfolio through a focused collection of hip, knee and shoulder solutions, brought closer to the Indian healthcare community.",
    image: "/images/hero/hero-implants.jpg",
    imageAlt: "Permedica precision hip, knee and shoulder orthopaedic implants",
  },
  {
    eyebrow: "KNEE ARTHROPLASTY · PORTFOLIO",
    titleLine1: "Precision",
    titleLine2: "knee systems.",
    titleLine3: "Built for motion.",
    description:
      "Explore primary and revision knee solutions engineered for anatomical alignment, stability and long-term clinical confidence.",
    image: "/images/hero/hero-knee.jpg",
    imageAlt: "Permedica knee arthroplasty implants",
  },
  {
    eyebrow: "SHOULDER ARTHROPLASTY · PORTFOLIO",
    titleLine1: "Modular",
    titleLine2: "shoulder care.",
    titleLine3: "Clinical versatility.",
    description:
      "Discover modular shoulder replacement systems designed to support anatomical adaptability across diverse surgical needs.",
    image: "/images/hero/hero-shoulder.jpg",
    imageAlt: "Permedica shoulder arthroplasty implants",
  },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section id="home" className="bg-white px-3 py-4 sm:px-5 lg:px-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-xl bg-clinical text-white">
        <img
          src={slide.image}
          alt={slide.imageAlt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-90 transition-opacity duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-clinical via-clinical/85 to-transparent" />

        <div className="relative z-10 flex min-h-[440px] flex-col justify-center px-6 py-12 sm:px-10 lg:min-h-[480px] lg:px-14">
          <div className="max-w-2xl">
            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-5xl">
              {slide.titleLine1}
              <span className="block text-white/65">{slide.titleLine2}</span>
              <span className="block text-brand-red">{slide.titleLine3}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {slide.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="#products" variant="primary" size="lg" tone="dark">
                Explore Our Portfolio
              </Button>

              <Button href="#about" variant="ternary" size="lg" tone="dark">
                Discover Permedica
              </Button>
            </div>
          </div>
        </div>

        {/* Simple small carousel indicator on the bottom */}
        <div className="relative z-10 flex items-center justify-center gap-1.5 pb-5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.eyebrow}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === activeSlide
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
