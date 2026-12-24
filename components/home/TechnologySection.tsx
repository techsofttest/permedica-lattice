import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PERMEDICA_URL } from "./data";

export function TechnologySection() {
  return (
    <>
      {/* TECHNOLOGY */}

      <section id="technology" className="bg-clinical text-white">

        <div className="grid lg:grid-cols-2">

          <div className="relative min-h-[450px] lg:min-h-[650px]">
            <img
              src="/home-technologies/b1.png"
              alt="Advanced technology and engineering workspace"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-clinical/20" />

            <div className="absolute bottom-8 left-8 right-8 sm:bottom-12 sm:left-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                Technology & innovation
              </p>
              <p className="mt-3 max-w-md font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                Where engineering meets orthopaedic care.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">

            
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              The thinking behind every solution.
            </h2>

            <p className="mt-7 text-lg leading-relaxed text-white/65">
              Explore the engineering, technologies and product developments that
              shape the Permedica Orthopedics portfolio.
            </p>

            <div className="mt-12 space-y-7">

              <div className="group flex gap-5 border-b border-white/15 pb-7">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 h-7 w-7 shrink-0 overflow-visible text-white transition-transform duration-500 group-hover:scale-110"
                >
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    01 — Product Engineering
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    Explore the engineering principles and design considerations
                    behind the orthopaedic portfolio.
                  </p>
                </div>
              </div>

              <div className="group flex gap-5 border-b border-white/15 pb-7">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 h-7 w-7 shrink-0 overflow-visible text-white transition-transform duration-500 group-hover:scale-110"
                >
                  <path d="M12 2.5 19.5 6.8v8.4L12 19.5l-7.5-4.3V6.8L12 2.5z" />
                  <path
                    d="M12 2.5v17M4.5 6.8 12 11l7.5-4.2"
                    className="[stroke-dasharray:40] [stroke-dashoffset:0] transition-all duration-500 group-hover:[stroke-dashoffset:40]"
                  />
                </svg>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    02 — Material Technologies
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    Discover approved information about the materials used
                    across the product portfolio.
                  </p>
                </div>
              </div>

              <div className="group flex gap-5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 h-7 w-7 shrink-0 text-white transition-transform duration-500 group-hover:scale-110"
                >
                  <circle cx="12" cy="12" r="9.5" />
                  <polygon
                    points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"
                    className="origin-center transition-transform duration-500 group-hover:rotate-45"
                  />
                </svg>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    03 — Design &amp; Development
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    Learn about the technologies and product developments
                    associated with Permedica Orthopedics.
                  </p>
                </div>
              </div>

            </div>

            <Button
              href="#contact"
              variant="primary"
              size="lg"
              tone="dark"
              className="mt-12 w-fit"
            >
              Enquire Now
            </Button>
          </div>
        </div>
      </section>


    </>
  );
}
