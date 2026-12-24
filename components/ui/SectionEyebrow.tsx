interface SectionEyebrowProps {
  label: string;
  light?: boolean;
}

export function SectionEyebrow({ label, light = false }: SectionEyebrowProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-9 bg-brand-red" />
      <p
        className={`text-xs font-bold uppercase tracking-[0.22em] ${
          light ? "text-white/65" : "text-brand-grey"
        }`}
      >
        {label}
      </p>
    </div>
  );
}
