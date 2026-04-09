import { cn } from "@/utils";
import { Icons } from "@/utils/icons";
import { Skeleton } from "../ui/skeleton";

interface StatsCardProps {
  title: string;
  icon: keyof typeof Icons;
  value?: string | number;
  valueText?: string;
  iconColor?: string;
  iconBgColor?: string;
  cardClass?: string;
  isLoading?: boolean;
}

const StatsCard = ({
  title,
  icon,
  value,
  valueText,
  iconColor,
  iconBgColor,
  cardClass,
  isLoading,
}: StatsCardProps) => {
  const DynamicIcon = Icons[icon];
  const hasValue = value !== undefined && value !== null;

  return (
    <div
      className={cn(
        "min-w-0 h-full rounded-2xl bg-primary/5 p-3 text-card-foreground shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-4 lg:p-6",
        cardClass,
      )}
      aria-busy={isLoading ? true : undefined}
    >
      <div className="flex h-full flex-col gap-3 sm:gap-4 lg:gap-5">
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          {isLoading ? (
            <>
              <Skeleton
                className="h-4 w-20 rounded-md sm:h-5 sm:w-28"
                aria-hidden
              />
              <Skeleton className="h-10 w-10 rounded-md" aria-hidden />
            </>
          ) : (
            <>
              <p
                title={title}
                className="line-clamp-1 text-xs font-medium leading-4 text-foreground sm:text-sm sm:leading-5 lg:text-base"
              >
                {title}
              </p>

              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-background/60 ring-1 ring-border/60 sm:h-10 sm:w-10 lg:h-11 lg:w-11",
                  iconBgColor,
                )}
              >
                <DynamicIcon
                  className={cn("size-4 sm:size-5 lg:size-6", iconColor)}
                />
              </div>
            </>
          )}
        </div>

        <div className="mt-auto">
          {isLoading ? (
            <Skeleton
              className="h-8 w-24 rounded-md sm:h-9 sm:w-32 lg:h-10 lg:w-36"
              aria-hidden
            />
          ) : hasValue || valueText ? (
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-2">
              <p className="wrap-break-word text-[28px] font-semibold leading-none text-foreground sm:text-3xl lg:text-[32px] lg:leading-10">
                {hasValue ? value : null}
              </p>

              {valueText ? (
                <span className="text-xs font-normal leading-4 text-muted-foreground sm:text-sm sm:leading-5 lg:text-base lg:leading-6">
                  {valueText}
                </span>
              ) : null}
            </div>
          ) : (
            <Skeleton
              className="h-8 w-24 rounded-md sm:h-9 sm:w-32 lg:h-10 lg:w-36"
              aria-hidden
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
