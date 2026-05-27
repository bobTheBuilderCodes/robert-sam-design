import { PropsWithChildren } from "react";

export function Chip({ children }: PropsWithChildren) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
      {children}
    </span>
  );
}
