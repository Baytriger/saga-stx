import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PROJECT_REGISTRY } from "@/lib/projects";
import { getRepoSummary } from "@/lib/github";
import { NotAvailable, timeAgo } from "@/components/not-available";

export const revalidate = 300;

export default async function ProfilesPage() {
  const cards = await Promise.all(
    PROJECT_REGISTRY.map(async (project) => {
      const repo = await getRepoSummary(project.githubRepo);
      return { project, repo };
    })
  );

  return (
    <main className="min-h-screen bg-bg text-ink">
      <Header />

      <section className="border-b border-hair px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange">
            Living project profiles
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Real GitHub data, fetched live — not cached facts.
          </h1>
          <p className="mt-4 max-w-xl text-ink-muted">
            Each card below is populated from a live call to the GitHub API
            for that project's repository. Fields that can't be verified
            show "Not available" rather than a guess.
          </p>
        </div>
      </section>

      <section className="px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ project, repo }) => (
            <Link
              key={project.slug}
              href={`/profiles/${project.slug}`}
              className="focus-ring group rounded-lg border border-hair bg-surface p-6 transition-colors hover:border-orange"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-orange">
                    {project.category}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-ink">
                    {project.name}
                  </h2>
                </div>
                {repo?.archived && (
                  <span className="rounded-full border border-hair px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Archived
                  </span>
                )}
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-ink-muted">
                {repo?.description ?? <NotAvailable />}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-hair pt-4 font-mono text-xs text-ink-muted">
                <div>
                  <p className="text-ink">{repo?.stars ?? "—"}</p>
                  <p>Stars</p>
                </div>
                <div>
                  <p className="text-ink">{repo?.forks ?? "—"}</p>
                  <p>Forks</p>
                </div>
                <div>
                  <p className="text-ink">
                    {repo ? timeAgo(repo.pushedAt) : "—"}
                  </p>
                  <p>Last push</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
