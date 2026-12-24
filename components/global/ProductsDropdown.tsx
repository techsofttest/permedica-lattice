import Link from "next/link";
import { PERMEDICA_URL, products } from "../home/data";
import { SHOWCASE_CATEGORIES } from "../home/CategoryAnchorsSection";
import { Button } from "@/components/ui/Button";

interface ProductsDropdownProps {
  activeCat: "hip" | "knee" | "shoulder";
  onSelectCat: (cat: "hip" | "knee" | "shoulder") => void;
  onClose: () => void;
}

export function ProductsDropdown({
  activeCat,
  onSelectCat,
  onClose,
}: ProductsDropdownProps) {
  const currentCat =
    SHOWCASE_CATEGORIES.find((c) => c.id === activeCat) ??
    SHOWCASE_CATEGORIES[0];

  return (
    <div className="absolute left-0 right-0 top-full z-50 border-y border-clinical/10 bg-white shadow-xl">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-8 py-8 lg:grid-cols-[260px_1fr] lg:px-14">
        {/* Left: Category Switcher */}
        <div className="flex flex-col gap-2 border-r border-clinical/10 pr-6">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-grey">
            Categories
          </p>
          {SHOWCASE_CATEGORIES.map((cat) => {
            const catImage = products.find((p) => p.id === cat.id)?.image;
            return (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={() => onSelectCat(cat.id)}
                onClick={() => onSelectCat(cat.id)}
                className={`flex items-center gap-3 rounded-md px-4 py-3 text-left text-sm font-bold transition-colors ${
                  activeCat === cat.id
                    ? "bg-clinical text-white"
                    : "text-clinical hover:bg-paper"
                }`}
              >
                {catImage && (
                  <img
                    src={catImage}
                    alt={cat.title}
                    className="h-6 w-6 rounded-full object-cover"
                  />
                )}
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Right: Products under selected category */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-grey">
              {currentCat.title} Portfolio ({currentCat.items.length})
            </p>
            <Button
              href={`#${currentCat.anchorId}`}
              variant="ternary"
              size="sm"
              onClick={onClose}
            >
              View in page
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-5">
            {currentCat.items.map((prod) => (
              <Link
                key={prod.name}
                href={PERMEDICA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col transition-transform duration-200 hover:scale-[1.02]"
              >
                <div className="flex h-24 items-center justify-center bg-paper/40 p-2">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="max-h-20 w-auto object-contain"
                  />
                </div>
                <p className="mt-2.5 truncate text-xs font-bold text-clinical group-hover:text-brand-red">
                  {prod.name}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">
                  {prod.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
