"use client";

import { ChevronDownIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

type AccordionContextValue = {
  openValue: string | null;
  setOpenValue: (value: string | null) => void;
  collapsible: boolean;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(
  null,
);
const AccordionItemContext = React.createContext<string | null>(null);

function Accordion({
  className,
  defaultValue,
  value,
  onValueChange,
  collapsible = false,
  type = "single",
  ...props
}: React.ComponentProps<"div"> & {
  type?: "single" | "multiple";
  collapsible?: boolean;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string | null) => void;
}) {
  const [internalValue, setInternalValue] = React.useState<string | null>(
    defaultValue ?? null,
  );

  const openValue = value ?? internalValue;

  const setOpenValue = React.useCallback(
    (nextValue: string | null) => {
      if (value === undefined) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    },
    [onValueChange, value],
  );

  return (
    <AccordionContext.Provider
      value={{
        openValue,
        setOpenValue,
        collapsible: collapsible || type !== "single",
      }}
    >
      <div data-slot="accordion" className={className} {...props} />
    </AccordionContext.Provider>
  );
}

function AccordionItem({
  className,
  value,
  ...props
}: React.ComponentProps<"div"> & { value: string }) {
  return (
    <AccordionItemContext.Provider value={value}>
      <div
        data-slot="accordion-item"
        data-state="closed"
        className={cn("border-b last:border-b-0", className)}
        {...props}
      />
    </AccordionItemContext.Provider>
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const accordion = React.useContext(AccordionContext);
  const itemValue = React.useContext(AccordionItemContext);

  if (!accordion || !itemValue) {
    return null;
  }

  const isOpen = accordion.openValue === itemValue;

  return (
    <div className="flex">
      <button
        aria-expanded={isOpen}
        className={cn(
          "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className,
        )}
        data-slot="accordion-trigger"
        data-state={isOpen ? "open" : "closed"}
        type="button"
        onClick={() => {
          if (isOpen && accordion.collapsible) {
            accordion.setOpenValue(null);
            return;
          }

          if (!isOpen) {
            accordion.setOpenValue(itemValue);
          }
        }}
        {...props}
      >
        {children}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </button>
    </div>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const accordion = React.useContext(AccordionContext);
  const itemValue = React.useContext(AccordionItemContext);

  if (!accordion || !itemValue) {
    return null;
  }

  const isOpen = accordion.openValue === itemValue;

  return (
    <div
      data-slot="accordion-content"
      data-state={isOpen ? "open" : "closed"}
      className="overflow-hidden text-sm transition-all duration-300"
      style={{ maxHeight: isOpen ? 480 : 0, opacity: isOpen ? 1 : 0 }}
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </div>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
