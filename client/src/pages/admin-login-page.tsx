import { FormEvent, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/field";
import { isAdminAuthenticated } from "../lib/admin-store";

export function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setError("Admin access is open now. Use the dashboard directly.");
  }

  return (
    <section className="flex h-full overflow-y-auto px-6 py-16">
      <div className="mx-auto flex w-full max-w-xl items-center">
        <div className="w-full rounded-[36px] border border-white/10 bg-white/[0.04] p-8 shadow-panel backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.28em] text-accent">Admin Access</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white">
            No login needed anymore
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Open the dashboard directly to add, edit, or remove projects locally in your browser.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
            <Input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Anything works here"
            />
            <Input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Anything works here too"
              type="password"
            />
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <div className="flex flex-wrap gap-3">
              <Button type="submit">Continue</Button>
              <Link
                to="/admin"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:bg-white/10"
              >
                Open dashboard
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
