import { SiteContent } from "../../types";

export function BrandsSection({ brands }: { brands: SiteContent["brands"] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-8 backdrop-blur-xl">
        <p className="text-center text-sm uppercase tracking-[0.32em] text-slate-500">
          Trusted by product teams building for scale
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 text-center text-lg font-medium text-slate-200 md:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <div key={brand} className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-4">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
