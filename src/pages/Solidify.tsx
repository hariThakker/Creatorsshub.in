import { useState, type FormEvent, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Check, EyeOff, Fingerprint, FolderLock, KeyRound, LifeBuoy, ShieldAlert, Usb, WifiOff,
} from 'lucide-react';
import { useContent } from '../content/ContentProvider';
import { usePageMeta } from '../components/usePageMeta';
import { useSmoothScroll } from '../components/useSmoothScroll';
import { useFormspree } from '../components/useFormspree';
import Demo from '../solidify/Demo';

function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-semibold tracking-tight ${className}`}>
      <span className="relative inline-block h-[1.05em] w-[0.62em] rounded-[0.18em] bg-tray">
        <span className="absolute inset-x-[18%] top-[16%] h-[0.12em] rounded-full bg-led" />
      </span>
      Solidify
    </span>
  );
}

const capabilities = [
  { icon: Usb, title: 'Tied to a key you hold', text: 'Encrypted files open only while your Solidify key is plugged in. Copy them anywhere and they stay unreadable.' },
  { icon: Fingerprint, title: 'Two locks, not one', text: 'The key alone is not enough. Your master password is needed too, so a lost key does not expose anything.' },
  { icon: KeyRound, title: 'No key is ever stored', text: 'Each file gets its own encryption key, worked out on the device when needed and wiped straight after.' },
  { icon: ShieldAlert, title: 'Guessing wipes it', text: 'Repeated wrong attempts erase the secrets on the key, so it cannot be brute-forced.' },
  { icon: LifeBuoy, title: 'Recoverable by you', text: 'Every key comes with a personal recovery key. With it and your password, a replacement opens your files again.' },
  { icon: EyeOff, title: 'File names hidden too', text: 'Optionally scramble file names as well, so a locked file gives nothing away.' },
  { icon: FolderLock, title: 'Whole folders at once', text: 'Select a folder and every file inside is locked or unlocked together.' },
  { icon: WifiOff, title: 'Works offline', text: 'Everything happens on your computer and the key. Nothing is uploaded, and no account is needed.' },
];

const steps = [
  { title: 'Plug in your key', text: 'The app finds your Solidify key on its own.' },
  { title: 'Enter your master password', text: 'Once per session. The key checks it and stays unlocked until you unplug it.' },
  { title: 'Lock or unlock files', text: 'Select files or folders and lock them. Unlock them the same way, only with your key present.' },
];

const audiences = [
  { title: 'Founders and small teams', text: 'Contracts, cap tables and investor updates that should never leak from a lost laptop.' },
  { title: 'Lawyers and accountants', text: 'Client files that you are responsible for keeping confidential.' },
  { title: 'Journalists', text: 'Sources and drafts that must stay private even if a device is seized or stolen.' },
  { title: 'Anyone with private documents', text: 'Passports, medical records and finances kept on a computer or in the cloud.' },
];

const specs = [
  ['Plug', 'USB-A or USB-C'],
  ['Size', '18.4 × 39.4 × 7.5 mm'],
  ['Status light', 'Glows through the lid when the key is active'],
  ['Enclosure', 'Two-part snap-fit shell with a lanyard slot and a protective cap'],
  ['Inside', 'A custom circuit board designed in-house'],
  ['Encryption', 'AES-256-GCM, with a separate key for every file'],
];

const timeline = [
  { when: '2023', what: 'Solidify starts as a startup idea: a physical key that decides who can open a file.' },
  { when: '2024', what: 'Custom USB-A and USB-C keys are manufactured and the Windows app reaches version 2.7.' },
  { when: '2026', what: 'The relaunch begins, with a redesigned enclosure and a cross-platform app in the works.' },
  { when: 'Next', what: 'A Mac app, right-click locking in Explorer and Finder, and a new production run of keys.' },
];

function HeroKey() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[32px] bg-tray [perspective:1000px]"
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      <div className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-led/20 blur-[90px]" aria-hidden="true" />
      <motion.img
        src="/media/solidify/key-usbc.webp"
        alt="The Solidify key in white and black, with a USB-C plug and its cap removed"
        className="relative w-[88%]"
        style={{ rotateX: rx, rotateY: ry }}
        initial={reduce ? false : { y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      />
    </div>
  );
}

function Waitlist() {
  const { profile } = useContent();
  const { status, error, send } = useFormspree(profile.formspreeId);
  const [os, setOs] = useState<string[]>([]);
  const [plug, setPlug] = useState('');

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    send({
      email: String(f.get('email') || ''),
      computers: os.join(', '),
      plug,
      _subject: 'Solidify waitlist sign-up',
    });
  }

  if (status === 'sent') {
    return (
      <div className="flex items-center gap-4 rounded-3xl bg-white/[0.05] p-8" role="status">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-led text-tray"><Check /></span>
        <p className="text-lg text-white/85">You're on the list. We'll email you once when Solidify is available.</p>
      </div>
    );
  }

  const chip = (on: boolean) =>
    `chip ${on ? 'border-led bg-led text-tray' : 'border-white/20 text-white/80 hover:border-white/50'}`;

  return (
    <form onSubmit={submit} className="grid gap-6 rounded-3xl bg-white/[0.05] p-6 sm:p-8">
      <label className="grid gap-2 text-sm text-white/70">
        Email
        <input name="email" type="email" required autoComplete="email" className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-base text-white focus:border-led focus:outline-none" />
      </label>
      <fieldset>
        <legend className="mb-3 text-sm text-white/70">Which computers would you use it on?</legend>
        <div className="flex flex-wrap gap-2">
          {['Windows', 'Mac'].map((o) => (
            <button key={o} type="button" aria-pressed={os.includes(o)} className={chip(os.includes(o))}
              onClick={() => setOs((v) => (v.includes(o) ? v.filter((x) => x !== o) : [...v, o]))}>
              {o}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm text-white/70">Which plug do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {['USB-A', 'USB-C', 'Not sure'].map((o) => (
            <button key={o} type="button" aria-pressed={plug === o} className={chip(plug === o)} onClick={() => setPlug(o)}>
              {o}
            </button>
          ))}
        </div>
      </fieldset>
      {status === 'error' && <p className="text-sm text-red-300" role="alert">{error} Try again in a moment.</p>}
      <button type="submit" disabled={status === 'sending'} className="btn justify-self-start bg-led text-tray hover:bg-[#6fe6da] disabled:opacity-60">
        {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
      </button>
    </form>
  );
}

export default function Solidify() {
  const { solidify, profile } = useContent();
  usePageMeta(
    'Solidify — files that only open with your key',
    'Solidify is a USB hardware key and desktop app that encrypts your files so they only open while your key is plugged in and your master password is entered.',
  );
  useSmoothScroll();

  return (
    <div className="bg-lid text-tray">
      <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-lid/85 backdrop-blur-md">
        <nav className="page flex h-16 items-center justify-between" aria-label="Solidify">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-tray/70 hover:text-tray">
            <ArrowLeft size={16} /> <span className="hidden sm:inline">{profile.name}</span><span className="sm:hidden">Home</span>
          </Link>
          <Wordmark className="text-xl" />
          {solidify.waitlistOpen ? (
            <a href="#waitlist" className="btn !py-2.5 bg-tray text-lid hover:bg-black">Join the waitlist</a>
          ) : <span className="w-24" />}
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12" aria-labelledby="sol-title">
          <div className="lg:col-span-6">
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-black/10 px-3.5 py-1.5 text-sm text-tray/75">
              <span className="h-2 w-2 rounded-full bg-led shadow-[0_0_10px_#3FD9C7]" />
              {solidify.status}
            </p>
            <h1 id="sol-title" className="text-5xl font-semibold sm:text-6xl lg:text-7xl">
              Your files open only when your key is plugged in.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-tray/75">
              Solidify is a USB key and desktop app that encrypts your files. Without the key and your master
              password, a copied, leaked or stolen file is unreadable to anyone, on any computer, with any tool.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {solidify.waitlistOpen && <a href="#waitlist" className="btn bg-tray text-lid hover:bg-black">Join the waitlist</a>}
              <a href="#try" className="btn border border-black/15 hover:border-black/50">Try the demo</a>
            </div>
          </div>
          <div className="lg:col-span-6"><HeroKey /></div>
        </section>

        <div className="seam" aria-hidden="true" />

        {/* Demo */}
        <section id="try" className="scroll-mt-16 bg-tray py-24 text-white sm:py-32" aria-labelledby="try-title">
          <div className="page">
            <h2 id="try-title" className="max-w-2xl text-5xl font-semibold sm:text-6xl">See what a thief would see.</h2>
            <p className="mb-12 mt-5 max-w-xl text-lg text-white/70">
              Locked files look like noise. Plug in the key, enter the password, and they read normally again.
            </p>
            <Demo />
          </div>
        </section>

        {/* Capabilities */}
        <section className="page py-24 sm:py-32" aria-labelledby="cap-title">
          <h2 id="cap-title" className="max-w-3xl text-5xl font-semibold sm:text-6xl">What Solidify does</h2>
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 border-t border-black/10 pt-6">
                <Icon className="mt-1 shrink-0 text-tray" size={22} strokeWidth={1.75} />
                <div>
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-tray/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-3xl rounded-3xl bg-white p-7 text-lg text-tray/80 shadow-[0_1px_0_rgba(0,0,0,0.06)]">
            Independently tested: a cybersecurity firm black-box tested Solidify and certified that encrypted files
            cannot be opened without both the key and the master password.
          </p>
        </section>

        {/* How it works */}
        <section className="border-y border-black/[0.06] bg-white py-24 sm:py-32" aria-labelledby="how-title">
          <div className="page">
            <h2 id="how-title" className="text-5xl font-semibold sm:text-6xl">How it works</h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="font-display text-7xl font-semibold text-black/10">{i + 1}</span>
                  <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-tray/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Hardware */}
        <section className="bg-tray py-24 text-white sm:py-32" aria-labelledby="hw-title">
          <div className="page grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img src="/media/solidify/key-exploded.webp" alt="Exploded view of the Solidify key: white lid, circuit board, black tray and cap" className="w-full" loading="lazy" />
            </div>
            <div className="lg:col-span-6">
              <h2 id="hw-title" className="text-5xl font-semibold sm:text-6xl">The key</h2>
              <p className="mt-5 max-w-lg text-lg text-white/70">
                About the size of a small USB stick, and built in-house from the circuit board to the enclosure.
              </p>
              <dl className="mt-10">
                {specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-4 border-t border-white/10 py-4">
                    <dt className="text-white/55">{k}</dt>
                    <dd className="col-span-2">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Audiences + limits */}
        <section className="page grid gap-16 py-24 sm:py-32 lg:grid-cols-12" aria-labelledby="for-title">
          <div className="lg:col-span-7">
            <h2 id="for-title" className="text-5xl font-semibold sm:text-6xl">Who it's for</h2>
            <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {audiences.map((a) => (
                <li key={a.title}>
                  <h3 className="text-2xl font-semibold">{a.title}</h3>
                  <p className="mt-2 text-tray/70">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start rounded-3xl border border-black/10 p-8 lg:col-span-5" aria-labelledby="limits-title">
            <h2 id="limits-title" className="text-3xl font-semibold">What it doesn't do</h2>
            <ul className="mt-5 space-y-4 text-tray/75">
              <li>Solidify protects files against theft and leaks. It is not a backup: ransomware can still delete or re-encrypt files, so keep backups as well.</li>
              <li>A file you have unlocked is readable while it is open, like any document on your computer.</li>
              <li>Keep your recovery key somewhere safe. Without it, a wiped key can't be restored.</li>
            </ul>
          </aside>
        </section>

        {/* Timeline */}
        <section className="border-t border-black/[0.06] bg-white py-24 sm:py-32" aria-labelledby="story-title">
          <div className="page">
            <h2 id="story-title" className="text-5xl font-semibold sm:text-6xl">The story so far</h2>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              <span className="absolute left-0 right-0 top-[7px] hidden h-px bg-black/15 md:block" aria-hidden="true" />
              {timeline.map((t, i) => (
                <li key={t.when} className="relative">
                  <span className={`relative block h-4 w-4 rounded-full ring-4 ring-white ${i === timeline.length - 1 ? 'bg-led' : 'bg-tray'}`} />
                  <p className="mt-5 font-display text-3xl font-semibold">{t.when}</p>
                  <p className="mt-2 text-tray/70">{t.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        {solidify.faq.length > 0 && (
          <section className="page py-24 sm:py-32" aria-labelledby="faq-title">
            <div className="grid gap-12 lg:grid-cols-12">
              <h2 id="faq-title" className="text-5xl font-semibold sm:text-6xl lg:col-span-4">Questions</h2>
              <div className="lg:col-span-8">
                {solidify.faq.map((f) => (
                  <details key={f.q} className="group border-t border-black/10 py-5 last:border-b">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium">
                      {f.q}
                      <span className="text-2xl text-tray/40 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 max-w-2xl text-tray/75">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Waitlist */}
        {solidify.waitlistOpen && (
          <section id="waitlist" className="scroll-mt-16 bg-tray py-24 text-white sm:py-32" aria-labelledby="wl-title">
            <div className="page grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 id="wl-title" className="text-5xl font-semibold sm:text-6xl">Get one of the first keys.</h2>
                <p className="mt-5 max-w-md text-lg text-white/70">
                  Join the waitlist and you'll get one email when Solidify is available. No newsletter.
                </p>
              </div>
              <div className="lg:col-span-7"><Waitlist /></div>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-tray text-white/55">
        <div className="page flex flex-col gap-4 border-t border-white/10 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Wordmark className="text-lg text-white [&>span:first-child]:bg-white [&>span:first-child>span]:bg-led" />
          <p>
            Designed and built by <Link to="/" className="underline underline-offset-4 hover:text-white">{profile.name}</Link>.
            Questions? <a className="underline underline-offset-4 hover:text-white" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
