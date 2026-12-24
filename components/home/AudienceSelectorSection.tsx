import { Button } from "@/components/ui/Button";

const AUDIENCE_CARDS = [
  {
    id: "hcp",
    title: "Healthcare Professionals",
    description:
      "Explore orthopaedic products, relevant technical resources, product brochures and educational initiatives.",
    href: "#products",
    image: "/images/audience/hcp2.png",
    imageAlt: "Healthcare professionals collaborating in a clinical setting",
  },
  {
    id: "patient",
    title: "Patients",
    description:
      "Discover accessible information, educational resources and general awareness about orthopaedic solutions.",
    href: "#education",
    image: "/images/audience/patients2.png",
    imageAlt: "Active patient enjoying restored mobility outdoors",
  },
];

export function AudienceSelectorSection() {
  return (
    <section className="bg-white px-5 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 text-center">
          <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-clinical sm:text-4xl">
            Information that
            <span className="block text-brand-grey">matters to you.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {AUDIENCE_CARDS.map((card) => (
            <div
              key={card.id}
              className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-xl p-7 text-left sm:p-9"
            >
              <img
                src={card.image}
                alt={card.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              <div className="relative z-10 flex items-end justify-between gap-4 text-white">
                <div className="max-w-xs">
                  <h3 className="font-heading text-2xl font-bold">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {card.description}
                  </p>
                </div>

                <Button
                  href={card.href}
                  variant="ternary"
                  size="sm"
                  tone="dark"
                  className="shrink-0"
                >
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
