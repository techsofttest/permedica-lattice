export const PERMEDICA_URL = "https://www.permedica.it/en/";

// Replace with the client's confirmed WhatsApp number.
export const WHATSAPP_URL = "https://wa.me/";

// Replace these generic category destinations with approved
// individual product URLs when the catalogue is received.
export const products = [
  {
    id: "hip",
    number: "01",
    name: "Hip",
    description:
      "Explore the Permedica hip portfolio and its range of orthopaedic products.",
    image: "/images/categories/hip-anatomy.png",
    imageAlt: "Medical professional in a clinical environment",
  },
  {
    id: "knee",
    number: "02",
    name: "Knee",
    description:
      "Discover the Permedica knee portfolio and its range of orthopaedic solutions.",
    image: "/images/categories/knee-anatomy.png",
    imageAlt: "Orthopaedic medical care environment",
  },
  {
    id: "shoulder",
    number: "03",
    name: "Shoulder",
    description:
      "Explore the Permedica shoulder portfolio and its corresponding products.",
    image: "/images/categories/shoulder-anatomy.png",
    imageAlt: "Medical science and clinical technology",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Educational Programs", href: "#education" },
  { label: "Contact Us", href: "#contact" },
];
