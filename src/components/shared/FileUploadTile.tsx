"use client";

import { useDashboardLanguage } from "@/context/dashboard-language-context";
import { cn } from "@/lib/utils";
import { Icons } from "@/utils/icons";
import Image from "next/image";
import {
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type DragEvent,
} from "react";

type FileUploadTileProps = {
  preview: string | null;
  onFileSelect: (file: File) => void;
  label?: string;
  helperText?: string;
  className?: string;
  previewClassName?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick">;

export function FileUploadTile({
  preview,
  onFileSelect,
  label,
  helperText,
  className,
  previewClassName,
  ...buttonProps
}: FileUploadTileProps) {
  const { t } = useDashboardLanguage();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepthRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    onFileSelect(file);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];
    if (!file) return;

    onFileSelect(file);
  };

  return (
    <div
      className={cn("w-full", className)}
      onDragEnter={(event) => {
        event.preventDefault();
        dragDepthRef.current += 1;
        setIsDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
      }}
      onDragLeave={() => {
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) {
          setIsDragging(false);
        }
      }}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={handleFileChange}
      />

      <button
        {...buttonProps}
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group flex w-full items-center gap-4 rounded-2xl border border-dashed bg-linear-to-br from-[#fffafa] via-white to-[#fff3f3] p-4 text-left transition-all hover:cursor-pointer hover:border-primary hover:shadow-[0_12px_24px_rgba(198,58,57,0.08)]",
          isDragging
            ? "border-primary bg-[#fff7f7] shadow-[0_12px_24px_rgba(198,58,57,0.12)]"
            : "border-primary/25",
          className,
        )}
      >
        <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm">
          {preview ? (
            <Image
              src={preview}
              alt={label ?? t("common.upload-icon")}
              fill
              sizes="80px"
              className={cn("object-cover", previewClassName)}
            />
          ) : (
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-105">
              <Icons.Upload className="size-5" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              {label ?? t("common.upload-icon")}
            </span>
            <span className=" rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
              {t("common.optional")}
            </span>
            {isDragging ? (
              <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-white">
                {t("common.drop-to-upload")}
              </span>
            ) : null}
          </div>

          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {preview
              ? t("common.drop-replacement")
              : (helperText ?? t("common.png-jpg"))}
          </p>
        </div>
      </button>
    </div>
  );
}
