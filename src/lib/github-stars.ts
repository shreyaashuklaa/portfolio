import { cacheLife } from "next/cache";
import { config } from "@/data/config";

// Unauthenticated GitHub API = 60 req/hr per IP; 5min cache -> ~12 req/hr.
// Returns null on rate limit or private/unpublished repo so builds never fail.
export async function getGithubStars(): Promise<number | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300 });

  try {
    const res = await fetch(
      `https://api.github.com/repos/${config.githubUsername}/${config.githubRepo}`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return null;

    const data = await res.json();
    if (typeof data.stargazers_count !== "number") return null;
    return data.stargazers_count;
  } catch {
    return null;
  }
}
