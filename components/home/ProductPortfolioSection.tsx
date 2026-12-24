import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { PERMEDICA_URL, products } from "./data";
import { Button } from "@/components/ui/Button";

export function ProductPortfolioSection() {
  return (
    <>
      {/* PRODUCT PORTFOLIO */}

      <section id="products" className="bg-white px-5 py-24 sm:px-10 lg:px-14 lg:py-32">

        <div className="mx-auto max-w-[1400px]">

          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-clinical sm:text-4xl">
                Orthopaedic
                <span className="block text-brand-grey">solutions.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Explore the primary categories of the Permedica
                Orthopedics portfolio. Select a category to
                discover its corresponding products.
              </p>
            </div>
          </div>


          <div className="grid gap-5 md:grid-cols-3">

            {products.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col"
              >
                <Link
                  href={`#${product.id}-portfolio`}
                  aria-label={`Explore ${product.name} portfolio`}
                  className="relative block aspect-[4/3] overflow-hidden bg-paper-dark rounded-lg"
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-lg"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-5 pt-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-heading text-2xl font-semibold text-clinical sm:text-3xl">
                        {product.name}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {product.description}
                    </p>
                  </div>

                  <Button
                    href={`#${product.id}-portfolio`}
                    variant="ternary"
                    size="md"
                    className="w-fit"
                  >
                    Explore {product.name}
                  </Button>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>


    </>
  );
}
