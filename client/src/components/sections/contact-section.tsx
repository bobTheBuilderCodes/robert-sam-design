import { Mail, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "../ui/button";
import { Input, Textarea } from "../ui/field";
import { sendContactMessage } from "../../lib/api";

export function ContactSection() {
  const [state, setState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    try {
      await sendContactMessage(state);
      setStatus("sent");
      setState({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("idle");
    }
  }

  return (
    <section className="px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 rounded-[36px] border border-white/10 bg-white/[0.04] p-8 shadow-panel backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-accent">Contact</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white">
            Let&apos;s build a portfolio-worthy product together.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
            Whether you need a standout landing page, a product redesign, or a new system for scale, this setup is ready for serious work.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-sm text-slate-400">
            <a
              href="mailto:robertksam2000@gmail.com"
              className="inline-flex items-center gap-3 text-slate-300 transition hover:text-white"
            >
              <Mail className="size-4 text-accent" />
              <span>robertksam2000@gmail.com</span>
            </a>
            <a
              href="tel:+233208597629"
              className="inline-flex items-center gap-3 text-slate-300 transition hover:text-white"
            >
              <Phone className="size-4 text-accent" />
              <span>+233208597629</span>
            </a>
            <p>Available worldwide for remote collaboration</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <Input
            value={state.name}
            onChange={(event) => setState((current) => ({ ...current, name: event.target.value }))}
            placeholder="Your name"
            required
          />
          <Input
            value={state.email}
            onChange={(event) => setState((current) => ({ ...current, email: event.target.value }))}
            placeholder="Email address"
            type="email"
            required
          />
          <Textarea
            value={state.message}
            onChange={(event) =>
              setState((current) => ({ ...current, message: event.target.value }))
            }
            placeholder="Tell me about the project, goals, and timeline."
            required
          />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-400">
              {status === "sent" ? "Message sent successfully." : "Replies typically within 24 hours."}
            </p>
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send inquiry"}
            </Button>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
