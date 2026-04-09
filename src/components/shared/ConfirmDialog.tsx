"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDashboardLanguage } from "@/context/dashboard-language-context";
import { cn } from "@/lib/utils";
import { X, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  icon?: LucideIcon;
  iconToneClassName?: string;
  confirmTone?: "danger" | "primary" | "success";
  confirmDisabled?: boolean;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  confirmTone = "danger",
  icon: Icon,
  iconToneClassName,
  confirmDisabled = false,
}: ConfirmDialogProps) {
  const { t } = useDashboardLanguage();

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="overflow-hidden rounded-[24px] border border-primary/15 p-0 shadow-2xl sm:max-w-105">
        <div className="space-y-5 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              {Icon ? (
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full",
                    iconToneClassName ?? "bg-[#ffe8e8] text-primary",
                  )}
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
              ) : null}

              <AlertDialogHeader className="space-y-1 text-left">
                <AlertDialogTitle>{title}</AlertDialogTitle>
                <AlertDialogDescription>{description}</AlertDialogDescription>
              </AlertDialogHeader>
            </div>

            <AlertDialogCancel asChild>
              <button
                type="button"
                className="rounded-full p-1.5 text-muted-foreground transition-colors hover:cursor-pointer hover:bg-muted hover:text-foreground"
                aria-label={t("common.close-dialog")}
              >
                <X className="size-4" />
              </button>
            </AlertDialogCancel>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel>
              {cancelLabel ?? t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={onConfirm}
              disabled={confirmDisabled}
              className={cn(
                "hover:cursor-pointer",
                confirmTone === "danger"
                  ? "bg-primary text-white hover:bg-primary-dark"
                  : confirmTone === "success"
                    ? "bg-[#118f63] text-white hover:bg-[#0f7f57]"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90",
              )}
            >
              {confirmLabel}
            </AlertDialogAction>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
