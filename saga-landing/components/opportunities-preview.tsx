import { Reveal } from "./reveal";

export function OpportunitiesPreview() {
  return (
    <section id="opportunities" className="border-b border-hair px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
            Builder opportunities
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Every opportunity ships with its evidence.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="rounded-lg border border-hair bg-surface p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-orange">
              Documentation gap
            </p>
            <p className="mt-2 text-lg font-medium text-ink">
              Example: missing quickstart for a contract integration
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-md border border-hair bg-surface2 px-4 py-3">
                <p className="text-xs uppercase tracking-widest text-ink-muted">
                  Evidence
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Linked GitHub issue or documentation page — shown, not
                  paraphrased away
                </p>
              </div>
              <div className="rounded-md border border-hair bg-surface2 px-4 py-3">
                <p className="text-xs uppercase tracking-widest text-ink-muted">
                  Why it matters
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Short AI-generated explanation, grounded in the evidence
                  above
                </p>
              </div>
            </div>

            <p className="mt-6 border-t border-hair pt-4 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Illustrative layout — opportunities are only ever surfaced when
              real evidence exists
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
