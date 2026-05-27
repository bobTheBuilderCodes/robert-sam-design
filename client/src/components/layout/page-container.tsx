import { PropsWithChildren } from "react";
import { cn } from "../../lib/utils";

interface PageContainerProps extends PropsWithChildren {
  className?: string;
  innerClassName?: string;
}

export function PageContainer({
  children,
  className,
  innerClassName
}: PageContainerProps) {
  return (
    <section className={cn("px-6 py-10 lg:px-8", className)}>
      <div className={cn("mx-auto max-w-6xl", innerClassName)}>{children}</div>
    </section>
  );
}
