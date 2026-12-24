"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { PERMEDICA_URL, navLinks, products } from "../home/data";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <>
      {/* FOOTER */}

      <footer className="bg-clinical px-5 pt-16 text-white sm:px-10 lg:px-14">

        <div className="mx-auto max-w-[1400px]">

          <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr]">

            <div>
              <Link href="#home" className="inline-flex">
                <img
                  src="/logo/logo2.png"
                  alt="Permedica Orthopedics"
                  className="h-24 w-auto object-contain brightness-0 invert"
                />
              </Link>

              <p className="mt-7 max-w-sm text-sm leading-relaxed text-white/55">
                Discover the Permedica Orthopedics portfolio,
                technologies and educational initiatives through
                Permedica Lattice.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-clinical transition-colors hover:bg-brand-red hover:text-white"
                >
                  <FaLinkedinIn size={15} />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-clinical transition-colors hover:bg-brand-red hover:text-white"
                >
                  <FaInstagram size={15} />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-clinical transition-colors hover:bg-brand-red hover:text-white"
                >
                  <FaYoutube size={15} />
                </a>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-clinical transition-colors hover:bg-brand-red hover:text-white"
                >
                  <FaFacebookF size={14} />
                </a>
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-white/45">
                Permedica × Lattice Medtech
              </p>
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold">
                Explore
              </h3>

              <div className="mt-7 flex flex-col gap-4">
                {navLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="w-fit text-sm text-white/60 transition-colors hover:text-brand-red"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold">
                Our portfolio
              </h3>

              <div className="mt-7 flex flex-col gap-4">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`#${product.id}-portfolio`}
                    className="inline-flex w-fit items-center gap-3 text-sm text-white/60 transition-colors hover:text-brand-red"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                    {product.name}
                  </Link>
                ))}
                <Link
                  href="#products"
                  className="mt-2 inline-flex w-fit items-center gap-2 text-sm text-white/60 transition-colors hover:text-brand-red"
                >
                  <ArrowUpRight size={15} />
                  Healthcare Professionals
                </Link>
                <Link
                  href="#education"
                  className="inline-flex w-fit items-center gap-2 text-sm text-white/60 transition-colors hover:text-brand-red"
                >
                  <ArrowUpRight size={15} />
                  Patients
                </Link>
              </div>
            </div>

            <div>
              <p className="font-heading text-lg font-semibold text-white">
                Contact
              </p>

              <div className="mt-5 flex flex-col gap-3 text-sm text-white/75">
                <a
                  href="mailto:contact@permedica-lattice.in"
                  className="transition-colors hover:text-brand-red"
                >
                  hello@permedica-lattice.example

                </a>
                <a
                  href="tel:+918041234567"
                  className="transition-colors hover:text-brand-red"
                >
                  +91 00 0000 0000
                </a>
                <p className="leading-relaxed text-white/55">
                  Bengaluru, Karnataka, India
                </p>
              </div>

              <Button
                href="#contact"
                variant="secondary"
                size="sm"
                tone="dark"
                className="mt-5 w-fit"
              >
                Contact us
              </Button>
            </div>

          </div>

          <div className="flex flex-col items-center justify-center gap-4 py-7 text-center sm:flex-row sm:gap-8">

            <p className="text-xs text-white/45">
              © {currentYear ?? 2026} Permedica Lattice.
              All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="https://www.techsoftweb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-normal text-gray-400 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Web Design Company in Kochi Techsoft
              </a>
              <Link
                href="#home"
                className="text-xs text-white/50 transition-colors hover:text-white"
              >
                Back to top ↑
              </Link>
            </div>

          </div>
        </div>
      </footer>


    </>
  );
}
