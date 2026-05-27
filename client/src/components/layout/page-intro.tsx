interface PageIntroProps {
  title: string;
  description?: string;
  className?: string;
}

export function PageIntro({ title, description, className }: PageIntroProps) {
  return (
    <div className={className ?? "max-w-4xl"}>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-8 text-slate-300 md:text-sm">{description}</p>
      ) : null}
    </div>
  );
}
