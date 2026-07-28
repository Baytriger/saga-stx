export type ProjectEntry = {
  slug: string;
  name: string;
  category: string;
  /** owner/repo, verified to exist on GitHub at the time this registry was built */
  githubRepo: string;
  /** Only set when independently verified — never guessed */
  docsUrl?: string;
  note?: string;
};

/**
 * Seed registry for the SAGA MVP.
 *
 * This intentionally covers a small, focused set of projects rather than
 * the whole ecosystem, per the brief. Every `githubRepo` value here was
 * checked against the live GitHub API before being added — nothing here
 * is guessed. Everything else about a project (description, stars,
 * forks, latest release, last-updated time) is fetched live from GitHub
 * in lib/github.ts, never hardcoded.
 *
 * To extend: add an entry with a verified owner/repo. If you're not sure
 * a repo is current, check it with `curl -I https://api.github.com/repos/OWNER/REPO`
 * before adding it — a stale or wrong slug here would surface as fabricated
 * data on the profile page, which is exactly what this project sets out
 * to avoid.
 */
export const PROJECT_REGISTRY: ProjectEntry[] = [
  {
    slug: "stacks-core",
    name: "Stacks",
    category: "Layer",
    githubRepo: "stacks-network/stacks-core",
    docsUrl: "https://docs.stacks.co",
  },
  {
    slug: "stacks-blockchain-api",
    name: "Stacks Blockchain API (Hiro)",
    category: "Infrastructure",
    githubRepo: "hirosystems/stacks-blockchain-api",
    docsUrl: "https://docs.hiro.so",
  },
  {
    slug: "sbtc",
    name: "sBTC",
    category: "Bitcoin peg",
    githubRepo: "stacks-sbtc/sbtc",
  },
  {
    slug: "alex",
    name: "ALEX",
    category: "DeFi",
    githubRepo: "alexgo-io/alex-sdk",
  },
  {
    slug: "xverse",
    name: "Xverse",
    category: "Wallet",
    githubRepo: "secretkeylabs/xverse-web-extension",
  },
  {
    slug: "leather",
    name: "Leather",
    category: "Wallet",
    githubRepo: "leather-io/extension",
    note: "This repo is archived — Leather's web extension now lives in their monorepo. Kept here to demonstrate handling of an archived/deprecated source honestly rather than silently dropping it.",
  },
  {
    slug: "sips",
    name: "Stacks Improvement Proposals",
    category: "Governance",
    githubRepo: "stacksgov/sips",
    docsUrl: "https://github.com/stacksgov/sips",
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECT_REGISTRY.find((p) => p.slug === slug) ?? null;
}
