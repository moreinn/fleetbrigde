import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}