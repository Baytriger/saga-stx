import Link from "next/link";
import { Reveal } from "./reveal";

const FIELDS = [
  "Website",
  "Documentation",
  "GitHub activity",
  "Smart contracts",
  "Latest release",
  "Related SIPs",
];

export function ProfilesPreview() {
  return (
    <section id="profiles" className="border-b border-hair px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
            Living project profiles
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            One page per project, built from real sources.
          </h2>
          <Link
            href="/profiles"
            className="focus-ring mt-4 inline-block font-mono text-sm text-orange hover:underline"
          >
            View live profiles →
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-hair bg-surface p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-orange-dim font-mono text-sm font-semibold text-orange">
                Ax
              </div>
              <div>
                <p className="font-semibold text-ink">Project profile</p>
                <p className="font-mono text-xs text-ink-muted">
                  indexed from public sources
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-y-3 font-mono text-xs">
              {FIELDS.map((f) => (
                <div key={f} className="col-span-2 flex items-center justify-between border-b border-hair pb-2">
                  <dt className="text-ink-muted">{f}</dt>
                  <dd className="text-ink">Not available</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-[11px] text-ink-muted">
              Fields render "Not available" until a verified public source is
              indexed — never a fabricated value.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-hair bg-surface p-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-ink-muted">
                Why this matters
              </p>
              <p className="mt-3 leading-relaxed text-ink-muted">
                Profiles for the initial release cover a focused set of
                major Stacks projects rather than the whole ecosystem —
                each one only as complete as what can be verified through
                the Hiro API, GitHub, project documentation, and the SIP
                repository.
              </p>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-orange">
              10–15 projects at launch
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
