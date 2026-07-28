import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getProjectBySlug, PROJECT_REGISTRY } from "@/lib/projects";
import {
  getRepoSummary,
  getLatestRelease,
  getContributors,
  getRecentOpenIssues,
} from "@/lib/github";
import { getNetworkStatus } from "@/lib/hiro";
import { NotAvailable, timeAgo } from "@/components/not-available";

export const revalidate = 300;

export function generateStaticParams() {
  return PROJECT_REGISTRY.map((p) => ({ slug: p.slug }));
}

export default async function ProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const [repo, release, contributors, issues, networkStatus] =
    await Promise.all([
      getRepoSummary(project.githubRepo),
      getLatestRelease(project.githubRepo),
      getContributors(project.githubRepo),
      getRecentOpenIssues(project.githubRepo),
      getNetworkStatus(),
    ]);

  return (
    <main className="min-h-screen bg-bg text-ink">
      <Header />

      <section className="border-b border-hair px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/profiles"
            className="focus-ring font-mono text-xs text-ink-muted hover:text-ink"
          >
            ← All profiles
          </Link>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-orange">
                {project.category}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                {project.name}
              </h1>
              <p className="mt-3 max-w-xl text-ink-muted">
                {repo?.description ?? <NotAvailable />}
              </p>
            </div>

            {repo?.archived && (
              <span className="rounded-full border border-hair px-3 py-1 font-mono text-xs uppercase tracking-widest text-ink-muted">
                Archived source
              </span>
            )}
          </div>

          {project.note && (
            <p className="mt-4 rounded-md border border-hair bg-surface2 px-4 py-3 text-xs text-ink-muted">
              {project.note}
            </p>
          )}
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {/* left: overview fields */}
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-lg border border-hair bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Overview
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-y-4 text-sm">
                <Field label="GitHub">
                  {repo ? (
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-orange hover:underline"
                    >
                      {repo.fullName}
                    </a>
                  ) : (
                    <NotAvailable />
                  )}
                </Field>
                <Field label="Website">
                  {repo?.homepage ? (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="text-orange hover:underline"
                    >
                      {repo.homepage.replace(/^https?:\/\//, "")}
                    </a>
                  ) : (
                    <NotAvailable />
                  )}
                </Field>
                <Field label="Documentation">
                  {project.docsUrl ? (
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-orange hover:underline"
                    >
                      {project.docsUrl.replace(/^https?:\/\//, "")}
                    </a>
                  ) : (
                    <NotAvailable />
                  )}
                </Field>
                <Field label="License">
                  {repo?.license ?? <NotAvailable />}
                </Field>
                <Field label="Stars">{repo?.stars ?? <NotAvailable />}</Field>
                <Field label="Forks">{repo?.forks ?? <NotAvailable />}</Field>
                <Field label="Open issues">
                  {repo?.openIssues ?? <NotAvailable />}
                </Field>
                <Field label="Last push">
                  {repo ? timeAgo(repo.pushedAt) : <NotAvailable />}
                </Field>
                <Field label="Latest release">
                  {release ? (
                    <a
                      href={release.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-orange hover:underline"
                    >
                      {release.tagName}
                    </a>
                  ) : (
                    <NotAvailable />
                  )}
                </Field>
                <Field label="Smart contracts">
                  <NotAvailable />
                </Field>
                <Field label="Related SIPs">
                  <NotAvailable />
                </Field>
                <Field label="Related projects">
                  <NotAvailable />
                </Field>
              </dl>
              <p className="mt-5 border-t border-hair pt-3 font-mono text-[11px] text-ink-muted">
                Overview fields fetched live from the GitHub API just now.
                "Smart contracts", "Related SIPs", and "Related projects"
                show "Not available" until this MVP's contract-linking and
                SIP-indexing pipeline (a later build slice) verifies a real
                relationship.
              </p>
            </div>

            <div className="rounded-lg border border-hair bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Recent open issues
              </p>
              {issues.length === 0 ? (
                <p className="mt-3 text-sm text-ink-muted">
                  <NotAvailable /> — none fetched, or the repository has none
                  open.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {issues.map((issue) => (
                    <li key={issue.number}>
                      <a
                        href={issue.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-ink hover:text-orange"
                      >
                        #{issue.number} {issue.title}
                      </a>
                      <span className="ml-2 font-mono text-xs text-ink-muted">
                        {issue.commentsCount} comments
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* right: contributors + network status */}
          <div className="space-y-6">
            <div className="rounded-lg border border-hair bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Top contributors
              </p>
              {contributors.length === 0 ? (
                <p className="mt-3 text-sm">
                  <NotAvailable />
                </p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {contributors.map((c) => (
                    <li key={c.login} className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.avatarUrl}
                        alt=""
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                      <a
                        href={c.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-ink hover:text-orange"
                      >
                        {c.login}
                      </a>
                      <span className="ml-auto font-mono text-xs text-ink-muted">
                        {c.contributions}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg border border-hair bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Stacks network status
              </p>
              {networkStatus ? (
                <dl className="mt-3 space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Status</dt>
                    <dd className="text-ink">{networkStatus.status}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Chain tip height</dt>
                    <dd className="text-ink">
                      {networkStatus.chainTipHeight}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">API version</dt>
                    <dd className="truncate text-ink" title={networkStatus.serverVersion}>
                      {networkStatus.serverVersion}
                    </dd>
                  </div>
                </dl>
              ) : (
                <p className="mt-3 text-sm">
                  <NotAvailable />
                </p>
              )}
              <p className="mt-4 border-t border-hair pt-3 font-mono text-[11px] text-ink-muted">
                Live from api.hiro.so/extended/v1/status. Per-project
                contract activity requires a verified deployed contract ID,
                which this project doesn't have on file yet — shown as
                network-wide context instead of a guessed contract.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="col-span-1">
      <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
        {label}
      </dt>
      <dd className="mt-1 text-ink">{children}</dd>
    </div>
  );
}
