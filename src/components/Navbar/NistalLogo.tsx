interface NistalLogoProps {
  className?: string;
  compact?: boolean;
}

export function NistalLogo({ className = '', compact = false }: NistalLogoProps) {
  return (
    <a
      href="#home"
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] rounded-2xl ${className}`}
      aria-label="Nistal Pre School Home"
    >
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFE58A] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-7 w-7"
          aria-hidden="true"
        >
          {/* Playful rising sun & sprouting leaf symbol */}
          <circle cx="20" cy="22" r="9" fill="#FFB9A8" />
          <path
            d="M11 24c0-4.97 4.03-9 9-9s9 4.03 9 9"
            stroke="#344054"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M20 6v4M10.5 10.5l2.8 2.8M29.5 10.5l-2.8 2.8"
            stroke="#344054"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M13 28h14"
            stroke="#344054"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col">
          <span className="font-heading text-lg sm:text-xl font-extrabold tracking-tight text-[#344054] leading-none">
            Nistal
          </span>
          <span className="font-body text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#667085] mt-0.5">
            Pre School
          </span>
        </div>
      )}
    </a>
  );
}

