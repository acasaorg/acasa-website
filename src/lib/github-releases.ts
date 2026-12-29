import type { Loader } from 'astro/loaders';

interface GitHubReleaseApi {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
}

export interface GitHubReleasesLoaderOptions {
  owner: string;
  repo: string;
}

/**
 * Build-time Astro Content Layer loader that fetches published GitHub Releases
 * from a repository (e.g. `acasaorg/acasa`).
 *
 * Runs strictly at build time with zero client-side network requests.
 * Gracefully yields an empty collection when running offline, when no releases
 * exist yet, or if the GitHub API is unreachable.
 */
export function githubReleasesLoader({ owner, repo }: GitHubReleasesLoaderOptions): Loader {
  return {
    name: 'acasa-github-releases',
    async load({ store, logger, parseData, generateDigest, renderMarkdown }) {
      store.clear();

      if (process.env.OFFLINE_BUILD === '1') {
        logger.info(`OFFLINE_BUILD=1 set; skipping GitHub releases fetch for ${owner}/${repo}.`);
        return;
      }

      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'acasa-website-build',
        'X-GitHub-Api-Version': '2022-11-28',
      };

      const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const url = `https://api.github.com/repos/${owner}/${repo}/releases?per_page=50`;

      let releases: GitHubReleaseApi[] = [];
      try {
        const response = await fetch(url, {
          headers,
          signal: AbortSignal.timeout(8000),
        });

        if (response.status === 404) {
          logger.info(`No public GitHub releases found yet at ${owner}/${repo}.`);
          return;
        }

        if (!response.ok) {
          logger.warn(
            `GitHub releases API returned ${response.status} for ${owner}/${repo}; continuing with empty releases list.`,
          );
          return;
        }

        const payload = (await response.json()) as unknown;
        if (!Array.isArray(payload)) {
          logger.warn(`Unexpected GitHub releases payload for ${owner}/${repo}; skipping.`);
          return;
        }

        releases = payload as GitHubReleaseApi[];
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.warn(`Could not fetch GitHub releases for ${owner}/${repo} (${message}); continuing offline.`);
        return;
      }

      const published = releases.filter((item) => !item.draft && Boolean(item.tag_name));

      for (const rel of published) {
        const id = rel.tag_name.replace(/^v/i, '').replace(/[^a-zA-Z0-9._-]/g, '-');
        const body = (rel.body ?? '').trim();
        const publishedDate = rel.published_at ?? rel.created_at;

        const data = await parseData({
          id,
          data: {
            tag: rel.tag_name,
            title: rel.name?.trim() || rel.tag_name,
            publishedAt: new Date(publishedDate),
            prerelease: Boolean(rel.prerelease),
            htmlUrl: rel.html_url,
            summary: extractSummary(body),
          },
        });

        const rendered = await renderMarkdown(body || 'See the release on GitHub for details.');

        store.set({
          id,
          data,
          body,
          rendered,
          digest: generateDigest({ id, data, body }),
        });
      }

      logger.info(`Loaded ${published.length} GitHub release(s) from ${owner}/${repo}.`);
    },
  };
}

function extractSummary(markdown: string): string {
  const firstParagraph = markdown
    .split(/\r?\n\r?\n/)
    .map((block) => block.trim())
    .find((block) => block.length > 0 && !block.startsWith('#') && !block.startsWith('<!--'));

  if (!firstParagraph) {
    return 'Release notes from GitHub.';
  }

  return firstParagraph
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 220);
}
