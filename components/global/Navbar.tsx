"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { navLinks } from "../home/data";
import { ProductsDropdown } from "./ProductsDropdown";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeNavCat, setActiveNavCat] = useState<"hip" | "knee" | "shoulder">("hip");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAVIGATION */}

      <header
        onMouseLeave={() => setProductsOpen(false)}
        className={`sticky top-0 z-50 bg-white transition-colors ${
          scrolled ? "border-b border-clinical/15" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-2 sm:px-8 lg:px-14">

          <Link href="#home" className="flex shrink-0 items-center">
            <img
              src="/logo/logo2.png"
              alt="Permedica Orthopedics"
              className="h-12 w-auto object-contain sm:h-20"
            />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {navLinks.map((item) => {
              if (item.label === "Products") {
                return (
                  <div
                    key={item.label}
                    className="py-2"
                    onMouseEnter={() => setProductsOpen(true)}
                  >
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-clinical/75 transition-colors hover:text-brand-red sm:text-base"
                    >
                      {item.label}
                      <Plus
                        size={15}
                        className={`transition-transform duration-200 ${
                          productsOpen ? "rotate-45 text-brand-red" : ""
                        }`}
                      />
                    </Link>

                    {productsOpen && (
                      <ProductsDropdown
                        activeCat={activeNavCat}
                        onSelectCat={setActiveNavCat}
                        onClose={() => setProductsOpen(false)}
                      />
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-semibold text-clinical/75 transition-colors hover:text-brand-red sm:text-base"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <Button href="#contact" variant="primary" size="md">
              Get in touch
            </Button>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
            className="flex h-11 w-11 items-center justify-center bg-clinical text-white xl:hidden"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="absolute left-0 top-full w-full border-t border-white/10 bg-clinical px-6 py-7 text-white shadow-xl xl:hidden">
            <nav className="flex flex-col">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  className="border-b border-white/10 py-4 text-base font-semibold transition-colors hover:text-brand-red"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setMobileMenu(false)}
                className="mt-6 flex items-center justify-between bg-brand-red px-5 py-4 font-bold"
              >
                Get in touch <ArrowUpRight size={18} />
              </Link>
            </nav>
          </div>
        )}
      </header>


    </>
  );
}
