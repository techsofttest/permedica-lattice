import { Button } from "@/components/ui/Button";

export function ContactBannerSection() {
  return (
    <section className="relative overflow-hidden bg-brand-red text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full border-2 border-white/15"
      />
      <div className="relative z-10 grid min-h-[420px] lg:min-h-[520px] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-14 lg:py-20">
          <h2 className="max-w-xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s move the conversation forward.
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Connect with the Permedica Lattice team for product information,
            professional resources and enquiries.
          </p>

          <div className="mt-8">
            <Button
              href="#contact"
              variant="primary"
              size="lg"
              className="shrink-0 bg-white! text-clinical!"
            >
              Contact our team
            </Button>
          </div>
        </div>

        <div className="relative min-h-[380px] lg:min-h-full">
          <img
            src="/cta-banner/b1.png"
            alt="Connect with the Permedica Lattice team"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
