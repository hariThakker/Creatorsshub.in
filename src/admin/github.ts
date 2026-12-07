/**
 * Minimal GitHub Contents API client for the admin panel.
 * Saving = a commit to the repo; Vercel (or any Git-connected host) then redeploys.
 */

export interface RepoConfig {
  owner: string;
  repo: string;
  branch: string;
  token: string;
}

export const CONTENT_PATH = 'src/content/site.json';
const API = 'https://api.github.com';

function headers(cfg: RepoConfig) {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${cfg.token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

export class GitHubError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function call<T>(cfg: RepoConfig, path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, { ...init, headers: { ...headers(cfg), ...(init?.headers || {}) } });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const msg =
      res.status === 401 ? 'GitHub rejected the token. Check that it was copied in full and has not expired.'
      : res.status === 403 ? 'The token does not have permission. Give it "Contents: Read and write" on this repository.'
      : res.status === 404 ? 'Repository, branch or file not found. Check the repository name and branch.'
      : res.status === 409 ? 'The site changed on GitHub since you opened the admin. Reload to get the latest version, then make your change again.'
      : res.status === 422 ? `GitHub refused the change: ${body?.message || 'invalid request'}.`
      : body?.message || `GitHub answered ${res.status}.`;
    throw new GitHubError(res.status, msg);
  }
  return res.json() as Promise<T>;
}

export function toBase64Utf8(text: string) {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

function fromBase64Utf8(b64: string) {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export async function checkAccess(cfg: RepoConfig) {
  const repo = await call<{ permissions?: { push?: boolean }; default_branch: string }>(cfg, `/repos/${cfg.owner}/${cfg.repo}`);
  if (repo.permissions && !repo.permissions.push) {
    throw new GitHubError(403, 'This token can read the repository but not write to it. Give it "Contents: Read and write".');
  }
  return repo;
}

export async function readContent(cfg: RepoConfig) {
  const f = await call<{ content: string; sha: string }>(
    cfg,
    `/repos/${cfg.owner}/${cfg.repo}/contents/${CONTENT_PATH}?ref=${encodeURIComponent(cfg.branch)}`,
    { cache: 'no-store' },
  );
  return { text: fromBase64Utf8(f.content), sha: f.sha };
}

interface PutResult { content: { sha: string; path: string }; commit: { sha: string; html_url: string } }

export function putFile(cfg: RepoConfig, path: string, base64: string, message: string, sha?: string) {
  return call<PutResult>(cfg, `/repos/${cfg.owner}/${cfg.repo}/contents/${path}`, {
    method: 'PUT',
    body: JSON.stringify({ message, content: base64, branch: cfg.branch, ...(sha ? { sha } : {}) }),
  });
}

/** Resizes an image in the browser to WebP (max 1600 px) and returns base64 without the data: prefix. */
export async function imageToWebpBase64(file: File, max = 1600): Promise<{ base64: string; dataUrl: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/webp', 0.85);
  return { base64: dataUrl.split(',')[1], dataUrl };
}
