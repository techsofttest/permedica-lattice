import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PERMEDICA_URL } from "./data";
import { Button } from "@/components/ui/Button";

export function AboutSection() {
  return (
    <>
      {/* INTRODUCTION / ABOUT */}

      <section id="about" className="bg-paper px-5 py-24 sm:px-10 lg:px-14 lg:py-32">

        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2 lg:items-center">

          <div className="relative">
            <div className="relative aspect-square overflow-hidden">

              <img
                src="/home-about/d1.jpeg"
                alt="Healthcare professionals working in a modern clinical environment"
                className="h-full w-full object-cover"
              />

            </div>

            <div className="absolute -bottom-8 right-0 max-w-xs bg-brand-red p-7 text-white sm:-right-6">
              <p className="font-heading text-2xl font-semibold">
                Permedica
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Orthopaedic portfolio and technology.
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pl-12">

            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-clinical sm:text-4xl">
              Connecting global orthopaedic expertise with the Indian healthcare community.
            </h2>

            <p className="mt-8 text-lg leading-relaxed text-clinical/75">
              Permedica Lattice brings together the Permedica Orthopedics
              portfolio and Lattice Medtech&apos;s Indian market presence. The
              platform provides healthcare professionals and patients with a
              clear way to explore orthopaedic products, discover relevant
              technologies and access educational resources.
            </p>

            <Button
              href={PERMEDICA_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="ternary"
              size="md"
              className="mt-9"
            >
              Discover Permedica
            </Button>
          </div>
        </div>
      </section>


    </>
  );
}
