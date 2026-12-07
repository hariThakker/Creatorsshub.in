import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { useContent } from '../content/ContentProvider';
import { useFormspree } from '../components/useFormspree';

export default function Contact() {
  const { profile, services } = useContent();
  const { status, error, send, reset } = useFormspree(profile.formspreeId);
  const kinds = [...services.map((s) => s.title), 'Something else'];
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    send({
      name: String(f.get('name') || ''),
      email: String(f.get('email') || ''),
      budget: String(f.get('budget') || ''),
      message: String(f.get('message') || ''),
      services: picked.join(', '),
      _subject: `New project enquiry from ${f.get('name') || 'the website'}`,
    });
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-ink py-24 text-silk sm:py-32" aria-labelledby="contact-title">
      <div className="page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="text-5xl font-semibold sm:text-6xl">Tell me what you're building.</h2>
          <p className="mt-6 max-w-md text-lg text-silk/75">
            A few lines is enough to start. I reply within one working day with questions or a next step.
          </p>
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm text-silk/55">Email</dt>
              <dd><a className="text-xl underline decoration-silk/30 underline-offset-4 hover:decoration-pad" href={`mailto:${profile.email}`}>{profile.email}</a></dd>
            </div>
            {profile.phone && (
              <div>
                <dt className="text-sm text-silk/55">Phone</dt>
                <dd><a className="text-xl underline decoration-silk/30 underline-offset-4 hover:decoration-pad" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-silk/55">Based in</dt>
              <dd className="text-xl">{profile.location}, working with clients anywhere</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          {status === 'sent' ? (
            <div className="flex h-full flex-col items-start justify-center gap-5 rounded-[28px] bg-silk/[0.06] p-10" role="status">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-pad text-ink"><Check /></span>
              <h3 className="text-3xl font-semibold">Message sent.</h3>
              <p className="text-silk/75">Thanks. I'll reply to the email address you gave within one working day.</p>
              <button className="btn border border-silk/25 text-silk hover:border-silk/60" onClick={() => { reset(); setPicked([]); }}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 rounded-[28px] bg-silk/[0.06] p-6 sm:p-10">
              <fieldset>
                <legend className="mb-3 text-sm text-silk/70">What do you need? Pick any that apply.</legend>
                <div className="flex flex-wrap gap-2">
                  {kinds.map((k) => {
                    const on = picked.includes(k);
                    return (
                      <button
                        type="button"
                        key={k}
                        onClick={() => toggle(k)}
                        aria-pressed={on}
                        className={`chip ${on ? 'border-pad bg-pad text-ink' : 'border-silk/25 text-silk/85 hover:border-silk/60'}`}
                      >
                        {k}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm text-silk/70">
                  Your name
                  <input name="name" required autoComplete="name" className="field border-silk/15 bg-silk/[0.07] text-silk placeholder:text-silk/35" />
                </label>
                <label className="grid gap-2 text-sm text-silk/70">
                  Email
                  <input name="email" type="email" required autoComplete="email" className="field border-silk/15 bg-silk/[0.07] text-silk placeholder:text-silk/35" />
                </label>
              </div>
              <label className="grid gap-2 text-sm text-silk/70">
                Budget, if you have one in mind (optional)
                <input name="budget" className="field border-silk/15 bg-silk/[0.07] text-silk placeholder:text-silk/35" />
              </label>
              <label className="grid gap-2 text-sm text-silk/70">
                About the project
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="What it should do, who it's for, and any deadline."
                  className="field resize-y border-silk/15 bg-silk/[0.07] text-silk placeholder:text-silk/35"
                />
              </label>
              {status === 'error' && (
                <p className="rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-200" role="alert">
                  {error} Try again, or email me at {profile.email}.
                </p>
              )}
              <button type="submit" disabled={status === 'sending'} className="btn-pad justify-self-start disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
