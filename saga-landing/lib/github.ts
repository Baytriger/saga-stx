import "server-only";

const GITHUB_API = "https://api.github.com";

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "saga-stacks-intelligence",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export type GithubRepoSummary = {
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  defaultBranch: string;
  license: string | null;
  archived: boolean;
  pushedAt: string;
  createdAt: string;
};

export type GithubRelease = {
  tagName: string;
  name: string | null;
  htmlUrl: string;
  publishedAt: string | null;
  prerelease: boolean;
};

export type GithubContributor = {
  login: string;
  htmlUrl: string;
  contributions: number;
  avatarUrl: string;
};

/** Fetch a repo's live summary. Returns null if the repo can't be reached — never fabricates a fallback. */
export async function getRepoSummary(
  ownerRepo: string
): Promise<GithubRepoSummary | null> {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${ownerRepo}`, {
      headers: githubHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const d = await res.json();
    return {
      fullName: d.full_name,
      description: d.description,
      htmlUrl: d.html_url,
      homepage: d.homepage || null,
      stars: d.stargazers_count,
      forks: d.forks_count,
      openIssues: d.open_issues_count,
      defaultBranch: d.default_branch,
      license: d.license?.spdx_id ?? null,
      archived: d.archived,
      pushedAt: d.pushed_at,
      createdAt: d.created_at,
    };
  } catch {
    return null;
  }
}

/** Fetch the latest release. Returns null if there is none or the request fails — a real "not available", not an error mask. */
export async function getLatestRelease(
  ownerRepo: string
): Promise<GithubRelease | null> {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${ownerRepo}/releases/latest`, {
      headers: githubHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null; // commonly 404 when a repo has no GitHub releases
    const d = await res.json();
    return {
      tagName: d.tag_name,
      name: d.name,
      htmlUrl: d.html_url,
      publishedAt: d.published_at,
      prerelease: d.prerelease,
    };
  } catch {
    return null;
  }
}

export async function getContributors(
  ownerRepo: string,
  limit = 6
): Promise<GithubContributor[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/repos/${ownerRepo}/contributors?per_page=${limit}`,
      { headers: githubHeaders(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const d = await res.json();
    if (!Array.isArray(d)) return [];
    return d.map((c: any) => ({
      login: c.login,
      htmlUrl: c.html_url,
      contributions: c.contributions,
      avatarUrl: c.avatar_url,
    }));
  } catch {
    return [];
  }
}

export type GithubOpenIssue = {
  number: number;
  title: string;
  htmlUrl: string;
  createdAt: string;
  commentsCount: number;
};

/** Recent open issues — used as evidence for Builder Opportunities in a later slice. */
export async function getRecentOpenIssues(
  ownerRepo: string,
  limit = 5
): Promise<GithubOpenIssue[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/repos/${ownerRepo}/issues?state=open&sort=created&direction=desc&per_page=${limit}`,
      { headers: githubHeaders(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const d = await res.json();
    if (!Array.isArray(d)) return [];
    return d
      .filter((i: any) => !i.pull_request)
      .map((i: any) => ({
        number: i.number,
        title: i.title,
        htmlUrl: i.html_url,
        createdAt: i.created_at,
        commentsCount: i.comments,
      }));
  } catch {
    return [];
  }
}
