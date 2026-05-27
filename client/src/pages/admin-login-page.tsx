import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../lib/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/field";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      const response = await adminLogin(email, password);
      localStorage.setItem("portfolio-admin-token", response.token);
      navigate("/admin");
    } catch (submitError) {
      setError("Invalid login details.");
    }
  }

  return (
    <section className="flex h-full overflow-y-auto px-6 py-16">
      <div className="mx-auto flex w-full max-w-xl items-center">
      <div className="w-full rounded-[36px] border border-white/10 bg-white/[0.04] p-8 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.28em] text-accent">Admin Login</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white">
          Secure access to the portfolio CMS
        </h1>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
          <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
          <Input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            type="password"
          />
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <Button type="submit">Log in</Button>
        </form>
      </div>
      </div>
    </section>
  );
}
