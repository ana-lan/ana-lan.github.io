// Fetches a repo's README at build time and renders it to HTML.
// Runs during `astro build` (and in the GitHub Action), not in the visitor's browser.
import { marked } from 'marked';

export async function loadReadme(repoUrl: string): Promise<string | null> {
  const m = repoUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  if (!m) return null;
  const [, owner, repo] = m;
  const raw = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`;
  const blob = `https://github.com/${owner}/${repo}/blob/HEAD/`;
  try {
    const res = await fetch(`${raw}README.md`);
    if (!res.ok) return null;
    let html = await marked.parse(await res.text());
    // Make relative image and link paths point back to GitHub.
    html = html
      .replace(/(<img[^>]*\ssrc=")(?!https?:|data:|\/\/)\.?\/?([^"]+)"/g, `$1${raw}$2"`)
      .replace(/(<a[^>]*\shref=")(?!https?:|mailto:|#|\/\/)\.?\/?([^"]+)"/g, `$1${blob}$2"`)
      .replace(/<a /g, '<a target="_blank" rel="noopener" ')
      // Drop anything executable, just in case.
      .replace(/<(script|iframe|object|embed)[\s\S]*?<\/\1>/gi, '')
      .replace(/\son\w+="[^"]*"/gi, '');
    return html;
  } catch {
    return null;
  }
}
