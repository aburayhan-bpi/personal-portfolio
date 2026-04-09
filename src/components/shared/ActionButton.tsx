"use client";

import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

type ActionButtonProps = {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  className?: string;
  iconClassName?: string;
};

export function ActionButton({
  icon: Icon,
  label,
  onClick,
  className,
  iconClassName,
}: ActionButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full transition-colors hover:cursor-pointer hover:bg-[#fff4f4]",
        className,
      )}
    >
      <Icon className={cn("size-4", iconClassName)} strokeWidth={1.8} />
    </button>
  );
}
