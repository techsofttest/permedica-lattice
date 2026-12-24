"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const EDUCATION_CARDS = [
  {
    title: "Surgical Skills & Workshops",
    description:
      "Hands-on training sessions and clinical workshops focused on orthopaedic surgical techniques.",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Surgeons collaborating in an operating room",
  },
  {
    title: "Clinical Symposia & Events",
    description:
      "Educational gatherings and peer-led discussions across hip, knee and shoulder arthroplasty.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Medical professionals reviewing clinical data",
  },
  {
    title: "Technical & Product Resources",
    description:
      "Access approved surgical guides, product brochures and clinical documentation.",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Medical research and technical documentation",
  },
  {
    title: "Patient Education & Awareness",
    description:
      "Clear, accessible resources designed to help patients understand joint replacement care.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Doctor consulting with a patient",
  },
];

export function EducationSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    loop: true,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    setSelectedIndex(emblaApi.selectedScrollSnap());
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="education"
      className="bg-paper px-5 py-24 sm:px-10 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-clinical sm:text-4xl">
              Advancing knowledge.
              <span className="block text-brand-grey">Sharing expertise.</span>
            </h2>
          </div>

          <p className="text-lg leading-relaxed text-muted">
            Explore educational programs, professional learning initiatives,
            events and resources designed to support knowledge sharing within
            the orthopaedic community.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          {/* First Card (narrower width, same design) */}
          <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-md bg-clinical p-8 text-white sm:p-10">
            <img
              src="/images/products/hip/ProMotion + RM.png"
              alt="Healthcare professionals learning in a medical environment"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-clinical via-clinical/70 to-transparent" />

            <div className="relative z-10">
              <h3 className="max-w-lg font-heading text-3xl font-semibold sm:text-3xl">
                Learning that moves the profession forward.
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
                Discover professional programs, educational activities and
                relevant learning opportunities.
              </p>
              <Button
                href="#contact"
                variant="ternary"
                size="md"
                tone="dark"
                className="mt-8"
              >
                Enquire about programs
              </Button>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="relative flex min-w-0 flex-col justify-between">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="-ml-4 flex">
                {EDUCATION_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2"
                  >
                    <div className="group flex h-full flex-col justify-between transition-transform duration-300 hover:scale-[1.02]">
                      <div className="overflow-hidden bg-white">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="mt-4">
                        <p className="text-base font-bold text-clinical">
                          {card.title}
                        </p>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                          {card.description}
                        </p>
                        <Button
                          href="#contact"
                          variant="ternary"
                          size="sm"
                          className="mt-4 w-fit"
                        >
                          Know More
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {(() => {
                  const maxDots = 3;
                  const total = scrollSnaps.length;
                  if (total <= 1) return null;
                  const dotTargets =
                    total <= maxDots
                      ? scrollSnaps.map((_, i) => i)
                      : [0, Math.floor((total - 1) / 2), total - 1];
                  const activeDot =
                    total <= maxDots
                      ? selectedIndex
                      : selectedIndex === total - 1
                        ? 2
                        : selectedIndex > 0
                          ? 1
                          : 0;
                  return dotTargets.map((targetSnap, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(targetSnap)}
                      aria-label={`Go to slide group ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeDot
                          ? "w-6 bg-clinical"
                          : "w-1.5 bg-clinical/20 hover:bg-clinical/40"
                      }`}
                    />
                  ));
                })()}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous educational program"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-clinical/15 bg-white text-clinical transition-colors hover:bg-clinical hover:text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next educational program"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-clinical/15 bg-white text-clinical transition-colors hover:bg-clinical hover:text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
