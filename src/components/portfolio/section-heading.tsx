import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "space-y-4",
        centered ? "text-center" : "text-left",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex rounded-full border border-[rgba(239,69,2,0.24)] bg-[rgba(239,69,2,0.06)] px-4 py-2 text-sm font-medium text-[#ff8a52]",
          centered && "mx-auto"
        )}
      >
        {eyebrow}
      </div>
      <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.05em] text-white">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-[38rem] text-base leading-8 text-white/72",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
