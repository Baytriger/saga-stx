export function Footer() {
  return (
    <footer className="border-t border-hair px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 font-mono text-xs text-ink-muted md:flex-row">
        <p>© {new Date().getFullYear()} SAGA. Built on real Stacks ecosystem data.</p>
        <div className="flex gap-6">
          <a href="#ask-saga" className="hover:text-ink focus-ring">Ask SAGA</a>
          <a href="#profiles" className="hover:text-ink focus-ring">Profiles</a>
          <a href="#opportunities" className="hover:text-ink focus-ring">Opportunities</a>
        </div>
      </div>
    </footer>
  );
}
