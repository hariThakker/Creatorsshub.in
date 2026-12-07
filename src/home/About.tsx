import { useContent } from '../content/ContentProvider';

export default function About() {
  const { about, profile } = useContent();
  return (
    <section id="about" className="scroll-mt-20 border-t border-ink/10 py-24 sm:py-32" aria-labelledby="about-title">
      <div className="page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="about-title" className="text-5xl font-semibold sm:text-6xl">About me</h2>
          <div className="mt-8 space-y-5 text-xl leading-relaxed text-ink/85">
            {about.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost mt-8">
              Download my résumé (PDF)
            </a>
          )}
        </div>

        <div className="lg:col-span-5">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 rounded-[28px] bg-mask p-8 text-silk">
            {about.facts.map((f) => (
              <div key={f.label} className={f.value.length > 18 ? 'col-span-2' : ''}>
                <dt className="text-sm text-silk/60">{f.label}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-12 text-2xl font-semibold">Recognition</h3>
          <ul className="mt-4">
            {about.recognitions.map((r) => (
              <li key={r.title} className="border-t border-ink/15 py-4 last:border-b">
                <p className="font-medium">{r.title}</p>
                <p className="mt-1 text-[0.95rem] text-ink/70">{r.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
