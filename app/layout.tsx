
import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/global/Navbar";
import { Footer } from "@/components/global/Footer";
import { FloatingWidgets } from "@/components/global/FloatingWidgets";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Permedica Lattice | Advancing Orthopaedic Solutions",
  description:
    "Explore the Permedica Orthopedics portfolio, technologies and educational initiatives through Permedica Lattice.",
  keywords: [
    "Permedica",
    "Permedica Lattice",
    "Orthopaedics",
    "Hip Implants",
    "Knee Implants",
    "Shoulder Implants",
    "Medical Technology",
  ],
  openGraph: {
    title: "Permedica Lattice | Orthopaedic Solutions",
    description:
      "Discover orthopaedic products, technology and educational initiatives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${plusJakarta.variable}`}>
        <Navbar />
        {children}
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
