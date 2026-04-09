import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type HeadingProps = {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  containerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
};

export default function Heading({
  title,
  subtitle,
  action,
  containerClassName,
  titleClassName,
  subtitleClassName,
}: HeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        containerClassName,
      )}
    >
      <div className="space-y-1">
        <h1
          className={cn(
            "text-2xl font-semibold tracking-tight text-[#101828] md:text-3xl",
            titleClassName,
          )}
        >
          {title}
        </h1>

        {subtitle ? (
          <div
            className={cn(
              "text-sm text-[#6b7280] md:text-base",
              subtitleClassName,
            )}
          >
            {subtitle}
          </div>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
