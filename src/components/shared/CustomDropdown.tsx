import { useEffect, useRef, useState } from "react";

type DropdownOption<T extends string> = {
  label: string;
  value: T;
};

export function CustomDropdown<T extends string>({
  placeholder,
  options,
  value,
  onChange,
}: {
  placeholder: string;
  options: readonly DropdownOption<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-sm border border-soft bg-white px-3 text-sm text-muted transition-colors hover:cursor-pointer hover:border-primary"
      >
        <span className="min-w-0 truncate whitespace-nowrap">
          {selectedOption?.label ?? placeholder}
        </span>

        <svg
          className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 w-full overflow-hidden rounded-sm border border-soft bg-white py-1 shadow-soft">
          <p className="px-3 py-1.5 text-xs font-medium text-muted">
            {placeholder}
          </p>
          {options.map((option) => (
            <button
              type="button"
              key={option.label}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-sm transition-colors hover:cursor-pointer ${value === option.value ? "bg-primary text-white" : "text-foreground hover:bg-muted"}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
