export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[rgba(198,124,58,0.12)] bg-black" aria-labelledby="footer-title">
      <div className="section-shell grid gap-10 py-12 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p id="footer-title" className="font-script mb-3 text-xl text-[var(--parchment)] opacity-85">Small code. Visible seams.</p>
          <p className="max-w-[560px] text-sm leading-7 text-[rgba(232,201,160,0.55)]">
            Sabi is Arnav Panigrahi’s Rust coding-agent harness: CLI-first, approval-aware, and intentionally lean enough to inspect after a weird agent turn.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[rgba(232,201,160,0.36)]">
            &copy; 2026 Arnav Panigrahi. Built with Rust and wabi-sabi restraint.
          </p>
        </div>

        <nav aria-label="Project links" className="flex flex-wrap gap-5 text-sm text-[var(--parchment-dim)]">
          <a href="https://github.com/notquite28/sabi-agent" target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
          <a href="https://arnavpanigrahi.com/posts/2026-05-27-building-sabi-agent/" target="_blank" rel="noopener noreferrer" className="nav-link">Source article</a>
          <a href="https://www.linkedin.com/in/arnavpanigrahi/" target="_blank" rel="noopener noreferrer" className="nav-link">LinkedIn</a>
        </nav>
      </div>

      <div className="font-script pointer-events-none absolute right-[5%] top-1/2 select-none text-[clamp(6rem,15vw,12rem)] text-[var(--copper)] opacity-[0.035]" aria-hidden="true">
        錆
      </div>
    </footer>
  )
}
