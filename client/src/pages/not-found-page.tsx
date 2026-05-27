import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="flex h-full overflow-y-auto px-6">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center text-center">
      <p className="text-sm uppercase tracking-[0.28em] text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-white">
        This page drifted out of orbit.
      </h1>
      <p className="mt-5 text-lg text-slate-300">
        Head back to the homepage and continue exploring the portfolio.
      </p>
      <Link to="/" className="mt-8 text-sm text-white underline underline-offset-4">
        Return home
      </Link>
      </div>
    </section>
  );
}
