import { Reveal } from "./reveal";

const STEPS = [
  {
    n: "01",
    title: "Collect",
    body: "Pull real data from Hiro, GitHub, the SIP repository, and public project documentation.",
  },
  {
    n: "02",
    title: "Connect",
    body: "Link projects to their contracts, releases, SIPs, and related projects — only where a real relationship exists.",
  },
  {
    n: "03",
    title: "Understand",
    body: "Retrieve the relevant indexed sources for a question, then send that context to Groq to generate a grounded answer.",
  },
  {
    n: "04",
    title: "Explore",
    body: "Read the answer alongside its sources, related projects, and documentation — nothing without a trail back to where it came from.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-hair px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
            How SAGA works
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            A pipeline, not a guess.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-hair bg-hair md:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08} className="bg-surface p-6">
              <span className="font-mono text-sm text-orange">{step.n}</span>
              <p className="mt-3 text-lg font-semibold text-ink">
                {step.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
