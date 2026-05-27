import { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "../../lib/utils";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost";
  }
>;

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300",
        variant === "primary" &&
          "bg-white text-slate-950 shadow-glow hover:-translate-y-0.5 hover:bg-slate-100",
        variant === "secondary" &&
          "border border-white/15 bg-white/5 text-white backdrop-blur-xl hover:bg-white/10",
        variant === "ghost" && "text-slate-300 hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
