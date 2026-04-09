import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface HeaderTitleProps {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  titleClassName?: string;
  subtitleClassName?: string;
  containerClassName?: string;
}

const HeaderTitle = ({
  title,
  subtitle,
  action,
  titleClassName,
  subtitleClassName,
  containerClassName,
}: HeaderTitleProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
        containerClassName,
      )}
    >
      <div className="space-y-1">
        <h1
          className={cn(
            "text-2xl font-semibold tracking-tight text-foreground md:text-3xl",
            titleClassName,
          )}
        >
          {title}
        </h1>
        {subtitle ? (
          <div
            className={cn(
              "text-sm text-muted-foreground md:text-base",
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
};

export default HeaderTitle;
