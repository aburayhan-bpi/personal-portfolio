import { cn } from "@/lib/utils";
import Image from "next/image";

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
          "relative inline-flex items-center justify-center px-4 py-3 text-[1.5rem] md:text-[2rem] font-bold tracking-wide text-white",
          centered && "mx-auto"
        )}
      >
        <span className="relative z-10 text-sm">{eyebrow}</span>
        <div className="pointer-events-none absolute inset-x-[-12%] inset-y-[-20%] z-0 h-[140%] w-[124%]">
          <Image
            src="/Vector.png"
            alt=""
            fill
            className="object-fill"
            priority
            quality={100}
            unoptimized
          />
        </div>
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
