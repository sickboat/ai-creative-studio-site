import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export function Button({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2 text-white font-semibold hover:bg-brand-light focus:outline-none focus:ring-2 focus:ring-brand-light/50 active:scale-[0.98] transition",
        className
      )}
      {...props}
    />
  );
}
