import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ImagePlus, LogOut, RotateCcw, Upload } from 'lucide-react';
import { usePageMeta } from '../components/usePageMeta';
import { DRAFT_KEY, publishedContent } from '../content/ContentProvider';
import type { Project, SiteContent } from '../content/types';
import {
  CONTENT_PATH, checkAccess, imageToWebpBase64, putFile, readContent, toBase64Utf8, type RepoConfig,
} from '../admin/github';
import { Area, ItemList, Lines, Text, Toggle } from '../admin/fields';
import { Monogram } from '../home/Nav';

const CFG_KEY = 'creatorsshub.admin';
const DEFAULT_REPO = 'hariThakker/Creatorsshub.in';

type Tab = 'projects' | 'profile' | 'services' | 'about' | 'solidify' | 'advanced';
const TABS: { id: Tab; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'profile', label: 'Profile and hero' },
  { id: 'services', label: 'Services and process' },
  { id: 'about', label: 'About' },
  { id: 'solidify', label: 'Solidify page' },
  { id: 'advanced', label: 'Advanced' },
];

function loadCfg(): RepoConfig | null {
  for (const store of [sessionStorage, localStorage]) {
    try {
      const raw = store.getItem(CFG_KEY);
      if (raw) return JSON.parse(raw) as RepoConfig;
    } catch { /* ignore */ }
  }
  return null;
}

/** Drop blank lines from list fields before saving. */
function clean(c: SiteContent): SiteContent {
  const nonEmpty = (a: string[]) => a.map((s) => s.trim()).filter(Boolean);
  return {
    ...c,
    projects: c.projects.map((p) => ({ ...p, stack: nonEmpty(p.stack) })),
    services: c.services.map((s) => ({ ...s, deliverables: nonEmpty(s.deliverables) })),
    about: { ...c.about, bio: nonEmpty(c.about.bio) },
  };
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'project';

/* ---------- Sign in ---------- */

function SignIn({ onReady }: { onReady: (cfg: RepoConfig) => void }) {
  const [repo, setRepo] = useState(DEFAULT_REPO);
  const [branch, setBranch] = useState('main');
  const [token, setToken] = useState('');
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault();
    const [owner, name] = repo.trim().split('/');
    if (!owner || !name) { setErr('Write the repository as owner/name, for example hariThakker/Creatorsshub.in.'); return; }
    const cfg = { owner, repo: name, branch: branch.trim() || 'main', token: token.trim() };
    setBusy(true); setErr('');
    try {
      await checkAccess(cfg);
      (remember ? localStorage : sessionStorage).setItem(CFG_KEY, JSON.stringify(cfg));
      onReady(cfg);
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : 'Could not reach GitHub.');
    } finally { setBusy(false); }
  }

  return (
    <main className="page flex min-h-screen items-center justify-center py-16">
      <form onSubmit={submit} className="grid w-full max-w-md gap-5 rounded-[28px] bg-white/70 p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <Monogram className="h-9 w-9" />
          <h1 className="text-3xl font-semibold">Site admin</h1>
        </div>
        <p className="text-sm text-muted">
          Changes are saved as commits to your GitHub repository, and your host redeploys the site from there.
          Sign in with a GitHub fine-grained token that has <strong>Contents: Read and write</strong> on this repository only.
        </p>
        <Text label="Repository" value={repo} onChange={setRepo} />
        <Text label="Branch" value={branch} onChange={setBranch} />
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">GitHub token</span>
          <input className="field !py-2.5 font-mono" type="password" value={token} onChange={(e) => setToken(e.target.value)} required autoComplete="off" />
          <a className="text-xs text-copper underline underline-offset-2" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">
            Create a token on GitHub
          </a>
        </label>
        <Toggle label="Remember on this device" hint="Leave off on shared computers. Otherwise you'll sign in again when the tab closes." checked={remember} onChange={setRemember} />
        {err && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{err}</p>}
        <button className="btn-primary" disabled={busy}>{busy ? 'Checking access…' : 'Sign in'}</button>
        <Link to="/" className="text-center text-sm text-muted underline underline-offset-4">Back to the site</Link>
      </form>
    </main>
  );
}

/* ---------- Editors ---------- */

function ProjectsEditor({ c, set, upload, local }: {
  c: SiteContent; set: (c: SiteContent) => void; upload: (file: File, name: string) => Promise<string>;
  local: Record<string, string>;
}) {
  const [busy, setBusy] = useState<number | null>(null);
  const [err, setErr] = useState('');
  return (
    <>
      <p className="mb-6 text-sm text-muted">
        Projects marked "Show on the home page" appear in "Selected work", in this order. Uploaded images are saved
        to GitHub straight away and appear on the live site after the next deploy.
      </p>
      {err && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{err}</p>}
      <ItemList<Project>
        items={c.projects}
        onChange={(projects) => set({ ...c, projects })}
        title={(p) => `${p.title}${p.featured ? '' : ' (hidden)'}`}
        addLabel="Add a project"
        blank={() => ({ id: `project-${Date.now()}`, title: 'New project', category: '', year: '', summary: '', details: '', stack: [], image: '', link: '', linkLabel: '', featured: true })}
        render={(p, up, i) => (
          <>
            <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
              <div className="grid gap-2">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-mask">
                  {p.image ? <img src={local[p.image] ?? p.image} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-xs text-silk/60">No image</div>}
                </div>
                <label className="btn-ghost cursor-pointer !px-3 !py-2 text-xs">
                  <ImagePlus size={14} /> {busy === i ? 'Uploading…' : 'Upload image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    disabled={busy !== null}
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setBusy(i); setErr('');
                      try { up({ image: await upload(f, slug(p.title)) }); }
                      catch (e2) { setErr(e2 instanceof Error ? e2.message : 'Upload failed.'); }
                      finally { setBusy(null); e.target.value = ''; }
                    }}
                  />
                </label>
              </div>
              <div className="grid gap-4">
                <Text label="Title" value={p.title} onChange={(v) => up({ title: v })} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Text label="Category" value={p.category} onChange={(v) => up({ category: v })} placeholder="Mobile, Security, Web…" />
                  <Text label="Year" value={p.year} onChange={(v) => up({ year: v })} placeholder="2026" />
                </div>
              </div>
            </div>
            <Area label="One-line summary" value={p.summary} onChange={(v) => up({ summary: v })} rows={2} />
            <Area label="More detail (optional)" value={p.details} onChange={(v) => up({ details: v })} hint="What you built, for whom, and the result." />
            <Text label="Built with" value={p.stack.join(', ')} onChange={(v) => up({ stack: v.split(',').map((s) => s.trimStart()) })} hint="Separate with commas." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Text label="Link (optional)" value={p.link} onChange={(v) => up({ link: v })} placeholder="https://… or /solidify" />
              <Text label="Link text" value={p.linkLabel} onChange={(v) => up({ linkLabel: v })} placeholder="Visit the app" />
            </div>
            <Text label="Image path" value={p.image} onChange={(v) => up({ image: v })} hint="Filled in when you upload. You can also paste a path or URL." />
            <Toggle label="Show on the home page" checked={p.featured} onChange={(v) => up({ featured: v })} />
          </>
        )}
      />
    </>
  );
}

function ProfileEditor({ c, set }: { c: SiteContent; set: (c: SiteContent) => void }) {
  const p = c.profile;
  const up = (patch: Partial<SiteContent['profile']>) => set({ ...c, profile: { ...p, ...patch } });
  return (
    <div className="grid gap-5">
      <h3 className="text-xl font-semibold">Hero</h3>
      <Area label="Headline" value={c.hero.headline} onChange={(v) => set({ ...c, hero: { ...c.hero, headline: v } })} rows={2} />
      <Area label="Introduction" value={c.hero.intro} onChange={(v) => set({ ...c, hero: { ...c.hero, intro: v } })} />
      <div className="grid gap-4 rounded-2xl border border-ink/10 bg-white/60 p-5">
        <Toggle label="Available for new projects" hint="Shows a green status light in the hero." checked={p.availability.open} onChange={(v) => up({ availability: { ...p.availability, open: v } })} />
        <Text label="Availability text" value={p.availability.text} onChange={(v) => up({ availability: { ...p.availability, text: v } })} />
      </div>

      <h3 className="mt-6 text-xl font-semibold">Contact details</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Name" value={p.name} onChange={(v) => up({ name: v })} />
        <Text label="Role" value={p.role} onChange={(v) => up({ role: v })} />
        <Text label="Email" value={p.email} onChange={(v) => up({ email: v })} />
        <Text label="Phone" value={p.phone} onChange={(v) => up({ phone: v })} hint="Leave empty to hide it." />
        <Text label="Location" value={p.location} onChange={(v) => up({ location: v })} />
        <Text label="Résumé link" value={p.resumeUrl} onChange={(v) => up({ resumeUrl: v })} />
        <Text label="Formspree form ID" value={p.formspreeId} onChange={(v) => up({ formspreeId: v })} hint="Where contact and waitlist messages are sent." />
      </div>

      <h3 className="mt-6 text-xl font-semibold">Links in the footer</h3>
      <ItemList
        items={p.socials}
        onChange={(socials) => up({ socials })}
        title={(s) => s.label}
        addLabel="Add a link"
        blank={() => ({ label: 'LinkedIn', url: 'https://' })}
        render={(s, u) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Text label="Label" value={s.label} onChange={(v) => u({ label: v })} />
            <Text label="URL" value={s.url} onChange={(v) => u({ url: v })} />
          </div>
        )}
      />

      <h3 className="mt-6 text-xl font-semibold">Search results</h3>
      <Text label="Page title" value={c.seo.title} onChange={(v) => set({ ...c, seo: { ...c.seo, title: v } })} />
      <Area label="Description" value={c.seo.description} onChange={(v) => set({ ...c, seo: { ...c.seo, description: v } })} rows={2} />
    </div>
  );
}

function ServicesEditor({ c, set }: { c: SiteContent; set: (c: SiteContent) => void }) {
  return (
    <div className="grid gap-5">
      <ItemList
        items={c.services}
        onChange={(services) => set({ ...c, services })}
        title={(s) => s.title}
        addLabel="Add a service"
        blank={() => ({ id: `service-${Date.now()}`, title: 'New service', summary: '', deliverables: [] })}
        render={(s, u) => (
          <>
            <Text label="Title" value={s.title} onChange={(v) => u({ title: v })} />
            <Area label="Summary" value={s.summary} onChange={(v) => u({ summary: v })} rows={2} />
            <Lines label="What's included" value={s.deliverables} onChange={(v) => u({ deliverables: v })} />
          </>
        )}
      />
      <p className="text-xs text-muted">The four board parts in the hero link to services by their ID (mobile, backend, security, hardware).</p>
      <h3 className="mt-6 text-xl font-semibold">How a project runs</h3>
      <ItemList
        items={c.process}
        onChange={(process) => set({ ...c, process })}
        title={(s, i) => `${i + 1}. ${s.title}`}
        addLabel="Add a step"
        blank={() => ({ title: 'New step', text: '' })}
        render={(s, u) => (
          <>
            <Text label="Step" value={s.title} onChange={(v) => u({ title: v })} />
            <Area label="Description" value={s.text} onChange={(v) => u({ text: v })} rows={2} />
          </>
        )}
      />
    </div>
  );
}

function AboutEditor({ c, set }: { c: SiteContent; set: (c: SiteContent) => void }) {
  const a = c.about;
  const up = (patch: Partial<SiteContent['about']>) => set({ ...c, about: { ...a, ...patch } });
  return (
    <div className="grid gap-5">
      <Area
        label="Biography"
        hint="Leave a blank line between paragraphs."
        rows={8}
        value={a.bio.join('\n\n')}
        onChange={(v) => up({ bio: v.split(/\n\s*\n/) })}
      />
      <h3 className="mt-4 text-xl font-semibold">Quick facts</h3>
      <ItemList
        items={a.facts}
        onChange={(facts) => up({ facts })}
        title={(f) => `${f.label}: ${f.value}`}
        addLabel="Add a fact"
        blank={() => ({ label: '', value: '' })}
        render={(f, u) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Text label="Label" value={f.label} onChange={(v) => u({ label: v })} />
            <Text label="Value" value={f.value} onChange={(v) => u({ value: v })} />
          </div>
        )}
      />
      <h3 className="mt-4 text-xl font-semibold">Recognition</h3>
      <ItemList
        items={a.recognitions}
        onChange={(recognitions) => up({ recognitions })}
        title={(r) => r.title}
        addLabel="Add a recognition"
        blank={() => ({ title: '', note: '' })}
        render={(r, u) => (
          <>
            <Text label="Title" value={r.title} onChange={(v) => u({ title: v })} />
            <Area label="Note" value={r.note} onChange={(v) => u({ note: v })} rows={2} />
          </>
        )}
      />
    </div>
  );
}

function SolidifyEditor({ c, set }: { c: SiteContent; set: (c: SiteContent) => void }) {
  const s = c.solidify;
  const up = (patch: Partial<SiteContent['solidify']>) => set({ ...c, solidify: { ...s, ...patch } });
  return (
    <div className="grid gap-5">
      <Text label="Status line" value={s.status} onChange={(v) => up({ status: v })} hint="Shown at the top of the Solidify page." />
      <Toggle label="Waitlist open" hint="Shows the waitlist form and buttons." checked={s.waitlistOpen} onChange={(v) => up({ waitlistOpen: v })} />
      <h3 className="mt-4 text-xl font-semibold">Questions</h3>
      <ItemList
        items={s.faq}
        onChange={(faq) => up({ faq })}
        title={(f) => f.q}
        addLabel="Add a question"
        blank={() => ({ q: 'New question', a: '' })}
        render={(f, u) => (
          <>
            <Text label="Question" value={f.q} onChange={(v) => u({ q: v })} />
            <Area label="Answer" value={f.a} onChange={(v) => u({ a: v })} />
          </>
        )}
      />
      <p className="text-xs text-muted">The rest of the Solidify page is written in src/pages/Solidify.tsx.</p>
    </div>
  );
}

function AdvancedEditor({ c, set }: { c: SiteContent; set: (c: SiteContent) => void }) {
  const [text, setText] = useState(() => JSON.stringify(c, null, 2));
  const [err, setErr] = useState('');
  useEffect(() => setText(JSON.stringify(c, null, 2)), [c]);
  return (
    <div className="grid gap-4">
      <p className="text-sm text-muted">Every setting on the site as JSON. Edit carefully, then apply.</p>
      <textarea className="field min-h-[60vh] font-mono text-xs" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      {err && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{err}</p>}
      <button className="btn-ghost justify-self-start" onClick={() => {
        try { set(JSON.parse(text) as SiteContent); setErr(''); }
        catch (e) { setErr(`That isn't valid JSON: ${e instanceof Error ? e.message : ''}`); }
      }}>Apply JSON</button>
    </div>
  );
}

/* ---------- Main ---------- */

export default function Admin() {
  usePageMeta('Site admin', undefined, true);
  const [cfg, setCfg] = useState<RepoConfig | null>(loadCfg);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [saved, setSaved] = useState<string>('');
  const [sha, setSha] = useState('');
  const [tab, setTab] = useState<Tab>('projects');
  // images uploaded this session, shown from memory until the site redeploys
  const [local, setLocal] = useState<Record<string, string>>({});
  const [state, setState] = useState<{ kind: 'idle' | 'loading' | 'saving' | 'done' | 'error'; msg?: string; url?: string }>({ kind: 'idle' });

  const dirty = useMemo(() => content !== null && JSON.stringify(content) !== saved, [content, saved]);

  async function load(c: RepoConfig) {
    setState({ kind: 'loading' });
    try {
      const { text, sha: s } = await readContent(c);
      const parsed = JSON.parse(text) as SiteContent;
      setContent(parsed); setSaved(JSON.stringify(parsed)); setSha(s);
      setState({ kind: 'idle' });
    } catch (e) {
      // first run: the repo may not have the content file yet
      setContent(publishedContent); setSaved(''); setSha('');
      setState({ kind: 'error', msg: e instanceof Error ? `${e.message} Showing the content this build was made with.` : 'Could not load content.' });
    }
  }

  useEffect(() => { if (cfg) load(cfg); }, [cfg]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!cfg) return <SignIn onReady={setCfg} />;
  if (!content) return <main className="page grid min-h-screen place-items-center text-muted">Loading your site's content…</main>;

  async function upload(file: File, name: string) {
    const { base64, dataUrl } = await imageToWebpBase64(file);
    const path = `public/uploads/${name}-${Date.now().toString(36)}.webp`;
    await putFile(cfg!, path, base64, `Upload image for ${name} via admin`);
    const url = path.replace(/^public/, '');
    setLocal((m) => ({ ...m, [url]: dataUrl }));
    return url;
  }

  async function publish() {
    if (!content) return;
    setState({ kind: 'saving' });
    try {
      const next = clean(content);
      const res = await putFile(cfg!, CONTENT_PATH, toBase64Utf8(JSON.stringify(next, null, 2) + '\n'), 'Update site content via admin', sha || undefined);
      setSha(res.content.sha); setContent(next); setSaved(JSON.stringify(next));
      localStorage.removeItem(DRAFT_KEY);
      setState({ kind: 'done', msg: 'Published. The live site updates in a minute or two, once your host finishes deploying.', url: res.commit.html_url });
    } catch (e) {
      setState({ kind: 'error', msg: e instanceof Error ? e.message : 'Publishing failed.' });
    }
  }

  function preview() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(clean(content!)));
    window.open('/?preview=1', '_blank', 'noopener');
  }

  function signOut() {
    if (dirty && !confirm('You have unpublished changes. Sign out and lose them?')) return;
    sessionStorage.removeItem(CFG_KEY); localStorage.removeItem(CFG_KEY);
    setCfg(null); setContent(null);
  }

  const props = { c: content, set: setContent };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-laminate/90 backdrop-blur">
        <div className="page flex h-16 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Monogram className="h-8 w-8 shrink-0" />
            <span className="truncate font-display text-lg font-semibold">Site admin</span>
            <span className={`hidden rounded-full px-2.5 py-1 text-xs sm:inline ${dirty ? 'bg-pad/60 text-ink' : 'bg-ink/5 text-muted'}`}>
              {dirty ? 'Unpublished changes' : 'Up to date'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 text-sm text-muted hover:text-ink md:inline-flex">
              Live site <ExternalLink size={14} />
            </a>
            <button className="btn-ghost !px-4 !py-2 text-sm" onClick={preview}>Preview</button>
            <button className="btn-primary !px-4 !py-2 text-sm disabled:opacity-50" onClick={publish} disabled={!dirty || state.kind === 'saving'}>
              <Upload size={15} /> {state.kind === 'saving' ? 'Publishing…' : 'Publish'}
            </button>
          </div>
        </div>
      </header>

      <div className="page grid gap-8 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav className="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${tab === t.id ? 'bg-mask text-silk' : 'hover:bg-ink/5'}`}
                aria-current={tab === t.id ? 'page' : undefined}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div className="mt-6 hidden gap-1 lg:grid">
            <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm text-muted hover:bg-ink/5 disabled:opacity-40" disabled={!dirty}
              onClick={() => { if (confirm('Discard all unpublished changes?')) setContent(JSON.parse(saved || JSON.stringify(publishedContent))); }}>
              <RotateCcw size={14} /> Discard changes
            </button>
            <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm text-muted hover:bg-ink/5" onClick={signOut}>
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0">
          {state.kind === 'done' && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mask px-5 py-4 text-sm text-silk" role="status">
              <span>{state.msg}</span>
              {state.url && <a className="underline underline-offset-4" href={state.url} target="_blank" rel="noreferrer">View the commit</a>}
            </div>
          )}
          {state.kind === 'error' && (
            <div className="mb-6 rounded-2xl bg-red-50 px-5 py-4 text-sm text-red-800" role="alert">
              {state.msg} <button className="underline" onClick={() => load(cfg!)}>Reload from GitHub</button>
            </div>
          )}
          <h2 className="mb-6 text-4xl font-semibold">{TABS.find((t) => t.id === tab)?.label}</h2>
          {tab === 'projects' && <ProjectsEditor {...props} upload={upload} local={local} />}
          {tab === 'profile' && <ProfileEditor {...props} />}
          {tab === 'services' && <ServicesEditor {...props} />}
          {tab === 'about' && <AboutEditor {...props} />}
          {tab === 'solidify' && <SolidifyEditor {...props} />}
          {tab === 'advanced' && <AdvancedEditor {...props} />}
          <div className="mt-10 flex gap-3 lg:hidden">
            <button className="btn-ghost !py-2 text-sm" onClick={signOut}><LogOut size={14} /> Sign out</button>
          </div>
        </main>
      </div>
    </div>
  );
}
