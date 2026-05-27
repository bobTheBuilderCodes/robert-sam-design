import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>Designed and built to feel premium, calm, and conversion-ready.</p>
        <div className="flex items-center gap-4">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <a href="https://dribbble.com" target="_blank" rel="noreferrer">
            Dribbble
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
