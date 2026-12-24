"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PERMEDICA_URL, products } from "./data";
import { Button } from "@/components/ui/Button";

interface ShowcaseItem {
  name: string;
  subcategory: string;
  description: string;
  image: string;
}

export const SHOWCASE_CATEGORIES: {
  id: "hip" | "knee" | "shoulder";
  anchorId: string;
  title: string;
  items: ShowcaseItem[];
}[] = [
    {
      id: "hip",
      anchorId: "hip-portfolio",
      title: "Hip",
      items: [
        {
          name: "Exacta RS",
          subcategory: "Hip Stem",
          description: "Femoral hip stem solution from the Permedica hip portfolio.",
          image: "/images/products/hip/Exacta RS/Exacta RS No ombra.png",
        },
        {
          name: "Jump System TRASER",
          subcategory: "Acetabular Cup",
          description: "Acetabular cup system designed for primary and complex hip arthroplasty.",
          image: "/images/products/hip/Jump System TRASER/JSTraser-vitalXE.png",
        },
        {
          name: "Acorn TRASER",
          subcategory: "Acetabular System",
          description: "Acetabular component engineered for reliable hip joint fixation.",
          image: "/images/products/hip/Acorn/Acorn traser singolo.png",
        },
        {
          name: "SL",
          subcategory: "Hip Stem",
          description: "Classic hip stem option within the Permedica orthopaedic range.",
          image: "/images/products/hip/SL/Autobloccante_Standard real2.png",
        },
        {
          name: "PM ProMotion",
          subcategory: "Revision System",
          description: "Modular hip revision system for complex orthopaedic reconstructions.",
          image: "/images/products/hip/PM ProMotion/Modulo Trocanterico-tappo.png",
        },
        {
          name: "Exacta HaX-Pore / Plus",
          subcategory: "Hip Stem",
          description: "Uncemented hip stem with porous surface coating.",
          image:
            "/images/products/hip/Exacta HaX Pore - Exacta Plus/EXACTA HaX-Pore_collo lucido.png",
        },
        {
          name: "Jump Cemented",
          subcategory: "Acetabular Cup",
          description: "Cemented acetabular cup for primary hip arthroplasty.",
          image: "/images/products/hip/Jump cemented/JUMP SYSTEM Cemented_Neutral.png",
        },
        {
          name: "Jump System HaX-Pore",
          subcategory: "Acetabular Cup",
          description: "Uncemented acetabular system with HaX-Pore coating.",
          image:
            "/images/products/hip/Jump System HaX Pore/Inserto System DM_VITAL-B.png",
        },
        {
          name: "Jump System TRASER RM",
          subcategory: "Acetabular Cup",
          description: "Revision-ready acetabular cup with TRASER structure.",
          image: "/images/products/hip/Jump System TRASER RM/cotileRM.jpg",
        },
        {
          name: "Kone",
          subcategory: "Revision Stem",
          description: "Conical revision hip stem for diaphyseal fixation.",
          image: "/images/products/hip/Kone/KONE 3quarti.png",
        },
      ],
    },
    {
      id: "knee",
      anchorId: "knee-portfolio",
      title: "Knee",
      items: [
        {
          name: "GKS Prime Flex",
          subcategory: "Primary Knee",
          description: "Primary knee arthroplasty system designed for physiological motion.",
          image: "/images/products/knee/GKS Prime Flex/AS.png",
        },
        {
          name: "GKS Prime Flex TRASER",
          subcategory: "Primary Knee",
          description: "Knee replacement solution within the GKS Prime Flex portfolio.",
          image:
            "/images/products/knee/GKS Prime Flex TRASER/componente femorale traser profili.jpg",
        },
        {
          name: "GKS Butterfly",
          subcategory: "Knee System",
          description: "Total knee system developed for joint stability and mobility.",
          image: "/images/products/knee/GKS Butterfly/Butterfly Fem-Tibia.png",
        },
        {
          name: "GKS Smart Revision",
          subcategory: "Revision Knee",
          description: "Modular revision knee system for complex surgical cases.",
          image: "/images/products/knee/GKS SMART REVISION/PS Modulo - Alto.png",
        },
        {
          name: "TRASER Cones",
          subcategory: "Revision Augmentation",
          description: "Augmentation cones supporting bone defect management in revision knee.",
          image: "/images/products/knee/TRASER CONES/Composizione_Nuova 26.png",
        },
        {
          name: "GKS Butterfly T",
          subcategory: "Knee System",
          description: "Total knee system variant within the GKS Butterfly portfolio.",
          image: "/images/products/knee/GKS Butterfly T/Bitmap in Senza titolo-1.png",
        },
        {
          name: "GKS Prime Flex Mobile",
          subcategory: "Mobile-Bearing Knee",
          description: "Mobile-bearing primary knee replacement system.",
          image:
            "/images/products/knee/GKS Prime Flex Mobile/GKS PRIME FLEX - TIBIA Mobile BIOLOY.png",
        },
        {
          name: "GKS Prime Flex PS Mobile",
          subcategory: "Posterior Stabilized",
          description: "Posterior-stabilized mobile-bearing knee solution.",
          image:
            "/images/products/knee/GKS PRIME FLEX PS MOBILE/PRIME FLEX PS Microloy_Mobile_esploso VITAL-E_sito.png",
        },
        {
          name: "GKS Prime Flex Smart Revision",
          subcategory: "Revision Knee",
          description: "Modular revision knee components for complex reconstructions.",
          image:
            "/images/products/knee/GKS PRIME FLEX SMART REVISION/Fittone cementato RK_30mm.png",
        },
        {
          name: "GS Prime Flex RK",
          subcategory: "Revision Knee",
          description: "Revision knee system with modular augments and wedges.",
          image: "/images/products/knee/GS Prime Flex RK/Dettaglio Wedges RK.png",
        },
      ],
    },
    {
      id: "shoulder",
      anchorId: "shoulder-portfolio",
      title: "Shoulder",
      items: [
        {
          name: "Mirai",
          subcategory: "Shoulder System",
          description: "Modular shoulder arthroplasty system for anatomical and reverse procedures.",
          image:
            "/images/products/shoulder/Composizione spalla_core omerale conico_Mirai r.jpg",
        },
        {
          name: "Core + Glenosfera",
          subcategory: "Reverse Shoulder",
          description: "Reverse shoulder configuration from the Permedica shoulder range.",
          image: "/images/products/shoulder/core-glenosfera1.jpg",
        },
        {
          name: "Baseplate 0°",
          subcategory: "Glenoid Component",
          description: "Standard glenoid baseplate component for shoulder reconstruction.",
          image: "/images/products/shoulder/baseplate0deg.png",
        },
        {
          name: "Baseplate 10°",
          subcategory: "Glenoid Component",
          description: "Angled glenoid baseplate option for tailored joint alignment.",
          image: "/images/products/shoulder/baseplate10deg.png",
        },
        {
          name: "Circular Baseplate",
          subcategory: "Glenoid Component",
          description: "Circular glenoid baseplate within the Permedica shoulder portfolio.",
          image: "/images/products/shoulder/circular_shape_baseplate.png",
        },
      ],
    },
  ];

export function CategoryAnchorsSection() {
  const [activeCategory, setActiveCategory] = useState<
    "hip" | "knee" | "shoulder"
  >("hip");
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

  useEffect(() => {
    if (emblaApi) {
      emblaApi.scrollTo(0);
      setScrollSnaps(emblaApi.scrollSnapList());
      setSelectedIndex(0);
    }
  }, [activeCategory, emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const current =
    SHOWCASE_CATEGORIES.find((c) => c.id === activeCategory) ??
    SHOWCASE_CATEGORIES[0];

  return (
    <section id={current.anchorId} className="bg-paper px-5 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 text-center">
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-clinical sm:text-4xl">
            Hip, Knee &amp;
            <span className="block text-brand-grey">Shoulder Portfolio.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Select a category below to browse the Permedica orthopaedic product <br />
            range across hip, knee and shoulder solutions.
          </p>

          {/* Centered Category Switcher */}
          <div className="mt-6 inline-flex items-center gap-1.5 rounded-md border border-clinical/15 bg-white p-1.5">
            {SHOWCASE_CATEGORIES.map((cat) => {
              const catImage = products.find((p) => p.id === cat.id)?.image;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2.5 rounded px-6 py-2.5 text-sm font-semibold! transition-colors ${activeCategory === cat.id
                    ? "bg-clinical text-white"
                    : "text-clinical bg-gray-50 hover:bg-paper"
                    }`}
                >
                  {catImage && (
                    <img
                      src={catImage}
                      alt={cat.title}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  )}
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous products"
            className="absolute -left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-md border border-clinical/15 bg-white text-clinical shadow-sm transition-colors hover:bg-clinical hover:text-white sm:-left-6"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next products"
            className="absolute -right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-md border border-clinical/15 bg-white text-clinical shadow-sm transition-colors hover:bg-clinical hover:text-white sm:-right-6"
          >
            <ChevronRight size={22} />
          </button>

          <div ref={emblaRef} className="overflow-hidden">
            <div className="-ml-4 flex">
              {current.items.map((item) => (
                <div
                  key={item.name}
                  className="min-w-0 shrink-0 grow-0 basis-4/5 pl-4 sm:basis-1/2 md:basis-1/3 lg:basis-[23.25%]"
                >
                  <Link
                    href={PERMEDICA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <div className="flex min-h-[220px] items-center justify-center bg-white p-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="max-h-48 w-auto max-w-full object-contain"
                      />
                    </div>

                    <div className="mt-5">
                      <p className="truncate text-base font-bold text-clinical">
                        {item.name}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </Link>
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
                    className={`h-1.5 rounded-full transition-all ${idx === activeDot
                      ? "w-6 bg-clinical"
                      : "w-1.5 bg-clinical/20 hover:bg-clinical/40"
                      }`}
                  />
                ));
              })()}
            </div>

            <Button
              href={PERMEDICA_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="ternary"
              size="md"
            >
              View All Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
