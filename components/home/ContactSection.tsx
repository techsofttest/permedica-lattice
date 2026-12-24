"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const [formNotice, setFormNotice] = useState("");

  return (
    <section
      id="contact"
      className="bg-white px-5 py-20 sm:px-10 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Large Editorial Display Heading */}
        <h2 className="font-heading text-5xl font-semibold leading-[1.02] tracking-tight text-clinical sm:text-7xl lg:text-8xl">
          We&apos;re here to{" "}
          <span className="text-brand-grey">connect.</span>
        </h2>

        {/* 2-Column Split: Details Left, Underline Form Right */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="space-y-8 text-sm leading-relaxed text-muted">
            <p className="max-w-xs text-base text-clinical/80">
              Whether you are a healthcare professional or a patient, connect
              with the Permedica Lattice team for information about our
              orthopaedic portfolio and available resources.
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-grey">
                Location
              </p>
              <p className="mt-2 font-medium text-clinical">
                Bengaluru, Karnataka
                <br />
                India
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-grey">
                Enquiries
              </p>
              <p className="mt-2 text-muted">
                Healthcare Professionals · Patients · General
              </p>
            </div>
          </div>

          <form
            className="space-y-7"
            onSubmit={(event) => {
              event.preventDefault();
              setFormNotice(
                "The enquiry form UI is ready. Connect your email or CRM endpoint before accepting live enquiries."
              );
            }}
          >
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-bold uppercase tracking-[0.16em] text-clinical"
                >
                  Full name *
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-none border-0 border-b border-clinical/25 bg-transparent px-0 py-3 text-sm font-medium text-clinical placeholder:text-muted/60 focus:border-clinical focus:outline-none! focus-visible:outline-none!"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-[0.16em] text-clinical"
                >
                  Email address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-none border-0 border-b border-clinical/25 bg-transparent px-0 py-3 text-sm font-medium text-clinical placeholder:text-muted/60 focus:border-clinical focus:outline-none! focus-visible:outline-none!"
                />
              </div>
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-bold uppercase tracking-[0.16em] text-clinical"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  className="mt-2 w-full rounded-none border-0 border-b border-clinical/25 bg-transparent px-0 py-3 text-sm font-medium text-clinical placeholder:text-muted/60 focus:border-clinical focus:outline-none! focus-visible:outline-none!"
                />
              </div>

              <div className="relative">
                <label
                  htmlFor="type"
                  className="block text-xs font-bold uppercase tracking-[0.16em] text-clinical"
                >
                  Enquiry type *
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  defaultValue=""
                  className="mt-2 w-full appearance-none rounded-none border-0 border-b border-clinical/25 bg-transparent px-0 py-3 pr-8 text-sm font-medium text-clinical focus:border-clinical focus:outline-none! focus-visible:outline-none!"
                >
                  <option value="" disabled>
                    Select audience
                  </option>
                  <option value="hcp">Healthcare Professional</option>
                  <option value="patient">Patient</option>
                  <option value="general">General Enquiry</option>
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute bottom-3.5 right-0 text-brand-grey"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-bold uppercase tracking-[0.16em] text-clinical"
              >
                Your message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                required
                placeholder="How can we help you?"
                className="mt-2 w-full resize-none rounded-none border-0 border-b border-clinical/25 bg-transparent px-0 py-3 text-sm font-medium text-clinical placeholder:text-muted/60 focus:border-clinical focus:outline-none! focus-visible:outline-none!"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" size="lg">
                Submit enquiry
              </Button>
            </div>

            {formNotice && (
              <p className="border-l-2 border-brand-red bg-paper px-4 py-3 text-xs font-medium text-clinical">
                {formNotice}
              </p>
            )}
          </form>
        </div>

        {/* Bottom Email & Phone Row */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 pt-2">
          <Button
            href="mailto:hello@permedica-lattice.example"
            variant="ternary"
            size="lg"
          >
            hello@permedica-lattice.example
          </Button>
          <Button
            href="tel:+910000000000"
            variant="ternary"
            size="lg"
          >
            +91 00 0000 0000
          </Button>
        </div>
      </div>
    </section>
  );
}
