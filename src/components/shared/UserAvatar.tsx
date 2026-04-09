"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type UserAvatarProps = {
  name: string;
  initials: string;
  tone: string;
  className?: string;
};

export function UserAvatar({
  name,
  initials,
  tone,
  className,
}: UserAvatarProps) {
  return (
    <Avatar
      className={cn(
        "size-12 shrink-0 border border-white shadow-sm",
        className,
      )}
    >
      <AvatarFallback
        className={cn(
          "text-xs font-semibold text-white",
          "bg-linear-to-br",
          tone,
        )}
      >
        {initials || name.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
