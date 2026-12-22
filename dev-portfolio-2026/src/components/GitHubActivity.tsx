import { SiGithub } from "react-icons/si";
import { ArrowUpRight, GitFork, Star } from "lucide-react";

/*
 * GitHub activity panel, the same data K2's founder profile shows: account
 * stats, the contribution graph and the latest public repositories. Fetched on
 * the server and cached for an hour, so visitors never hit GitHub's rate limit.
 */

const USER = "K-Keerthivasan";

type GitHubUser = { public_repos: number; followers: number; following: number };
type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  CSS: "#563d7c",
  HTML: "#e34c26",
  "C#": "#239120",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Rust: "#dea584",
  PHP: "#4F5D95",
  Shell: "#89e051",
};

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

const ago = (iso: string) => {
  const days = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000));
  return days === 0 ? "today" : days === 1 ? "1 day ago" : days < 30 ? `${days} days ago` : `${Math.round(days / 30)} mo ago`;
};

export default async function GitHubActivity() {
  const [user, repos] = await Promise.all([
    getJson<GitHubUser>(`/users/${USER}`),
    getJson<GitHubRepo[]>(`/users/${USER}/repos?sort=pushed&per_page=12&type=owner`),
  ]);
  const recent = (repos ?? []).filter((r) => !r.fork).slice(0, 6);

  return (
    <div className="bp-gh">
      <div className="bp-gh-head">
        <div>
          <p className="bp-case-index">$ git log --author=kkvasan</p>
          <h2 className="mt-2 text-2xl font-bold text-[var(--text)] md:text-3xl">GitHub activity</h2>
        </div>
        <a href={`https://github.com/${USER}`} target="_blank" rel="noopener noreferrer" className="bp-btn">
          <SiGithub aria-hidden="true" /> View profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {user ? (
        <dl className="bp-gh-stats">
          {[
            { value: user.public_repos, label: "Public repos" },
            { value: user.followers, label: "Followers" },
            { value: user.following, label: "Following" },
          ].map((stat) => (
            <div key={stat.label}>
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      ) : null}

      <figure className="bp-gh-chart">
        <figcaption>Contribution graph</figcaption>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://ghchart.rshah.org/1fc8d8/${USER}`}
          alt={`${USER} GitHub contribution graph for the past year`}
          loading="lazy"
        />
      </figure>

      {recent.length ? (
        <div>
          <p className="bp-gh-label">Recently pushed</p>
          <ul className="bp-gh-repos">
            {recent.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  <strong>{repo.name}</strong>
                  {repo.description ? <span className="bp-gh-desc">{repo.description}</span> : null}
                  <span className="bp-gh-meta">
                    {repo.language ? (
                      <span>
                        <i style={{ background: LANG_COLORS[repo.language] ?? "#6b7280" }} aria-hidden="true" />
                        {repo.language}
                      </span>
                    ) : null}
                    {repo.stargazers_count > 0 ? (
                      <span>
                        <Star className="h-3 w-3" aria-hidden="true" /> {repo.stargazers_count}
                      </span>
                    ) : null}
                    {repo.forks_count > 0 ? (
                      <span>
                        <GitFork className="h-3 w-3" aria-hidden="true" /> {repo.forks_count}
                      </span>
                    ) : null}
                    <span>{ago(repo.pushed_at)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
