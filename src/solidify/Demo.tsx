import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, FileSpreadsheet, FileImage, Lock, Unlock, Usb } from 'lucide-react';

/**
 * A simulation of Solidify: files stay scrambled until the key is plugged in
 * and the master password is entered. Nothing here is real encryption.
 */

const FILES = [
  { name: 'Client contract.pdf', size: '284 KB', icon: FileText, preview: 'This agreement is made between…' },
  { name: 'Payroll March.xlsx', size: '96 KB', icon: FileSpreadsheet, preview: 'Employee, Gross, Net, Tax…' },
  { name: 'Passport scan.jpg', size: '1.8 MB', icon: FileImage, preview: 'Image, 2480 × 3508 px' },
  { name: 'Board notes.docx', size: '41 KB', icon: FileText, preview: 'Q2 priorities: hire two…' },
];

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz0123456789+/=';
const noise = (len: number, seed: number) =>
  Array.from({ length: len }, (_, i) => GLYPHS[(seed * 31 + i * 17 + ((seed + i) * (i + 3)) % 13) % GLYPHS.length]).join('');

/** Text that scrambles from noise into its real value (or back). */
function Scramble({ text, clear, seed }: { text: string; clear: boolean; seed: number }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(clear ? text : noise(text.length, seed));
  const frame = useRef(0);

  useEffect(() => {
    if (reduce) {
      setShown(clear ? text : noise(text.length, seed));
      return;
    }
    let i = 0;
    const total = 18;
    const tick = () => {
      i += 1;
      const revealed = Math.floor((i / total) * text.length);
      setShown(
        text
          .split('')
          .map((ch, k) => {
            const done = clear ? k < revealed : k >= text.length - revealed;
            if (done) return clear ? ch : noise(1, seed + k);
            return GLYPHS[(k * 7 + i * 13 + seed) % GLYPHS.length];
          })
          .join(''),
      );
      if (i < total) frame.current = window.setTimeout(tick, 28);
      else setShown(clear ? text : noise(text.length, seed));
    };
    frame.current = window.setTimeout(tick, 60 + seed * 40);
    return () => window.clearTimeout(frame.current);
  }, [clear, text, seed, reduce]);

  return <span>{shown}</span>;
}

type Stage = 'unplugged' | 'plugged' | 'unlocked';

export default function Demo() {
  const [stage, setStage] = useState<Stage>('unplugged');
  const [pw, setPw] = useState('');
  const [wrong, setWrong] = useState(false);
  const clear = stage === 'unlocked';

  function unlock(e: FormEvent) {
    e.preventDefault();
    if (pw.length < 4) {
      setWrong(true);
      return;
    }
    setWrong(false);
    setStage('unlocked');
  }

  const status = {
    unplugged: { text: 'No key detected. Files are locked.', led: false },
    plugged: { text: 'Key connected. Enter your master password.', led: true },
    unlocked: { text: 'Unlocked. Unplug the key and they lock again.', led: true },
  }[stage];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* The key and the controls */}
      <div className="flex flex-col gap-6 lg:col-span-5">
        <div className="relative flex h-44 items-center overflow-hidden rounded-3xl bg-white/[0.04] px-6">
          {/* laptop port */}
          <div className="absolute right-0 top-0 z-10 h-full w-16 bg-[#2a2c2e] shadow-[-8px_0_16px_rgba(0,0,0,0.35)]">
            <div className="absolute left-0 top-1/2 h-12 w-2 -translate-y-1/2 rounded-r-sm bg-black" />
          </div>
          <motion.img
            src="/media/solidify/key-top.webp"
            alt=""
            className="relative w-[58%] max-w-[250px] select-none"
            animate={{ x: stage === 'unplugged' ? '0%' : '58%' }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            draggable={false}
          />
        </div>

        <span
          className={`-mt-2 inline-flex items-center gap-2 text-sm ${status.led ? 'text-led' : 'text-white/50'}`}
          role="status"
        >
          <span className={`h-2 w-2 rounded-full ${status.led ? 'bg-led shadow-[0_0_12px_#3FD9C7]' : 'bg-white/30'}`} />
          {status.text}
        </span>

        <AnimatePresence mode="wait">
          {stage === 'unplugged' && (
            <motion.button
              key="plug"
              className="btn self-start bg-lid text-tray hover:bg-white"
              onClick={() => setStage('plugged')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Usb size={18} /> Plug in the key
            </motion.button>
          )}
          {stage === 'plugged' && (
            <motion.form
              key="pw"
              onSubmit={unlock}
              className="flex flex-col gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <label className="text-sm text-white/70" htmlFor="demo-pw">
                Master password (any 4 characters for this demo)
              </label>
              <div className="flex gap-2">
                <input
                  id="demo-pw"
                  type="password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-white focus:border-led focus:outline-none"
                  autoFocus
                />
                <button className="btn shrink-0 bg-led text-tray hover:bg-[#6fe6da]" type="submit">
                  <Unlock size={18} /> Unlock
                </button>
              </div>
              {wrong && <p className="text-sm text-red-300" role="alert">Enter at least 4 characters.</p>}
              <button type="button" className="self-start text-sm text-white/60 underline underline-offset-4" onClick={() => setStage('unplugged')}>
                Unplug the key
              </button>
            </motion.form>
          )}
          {stage === 'unlocked' && (
            <motion.div key="done" className="flex flex-wrap gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <button className="btn bg-lid text-tray hover:bg-white" onClick={() => { setStage('unplugged'); setPw(''); }}>
                <Usb size={18} /> Unplug the key
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="text-sm text-white/45">A simulation for illustration. Nothing you type here leaves this page.</p>
      </div>

      {/* The file window */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#1d1f21]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="ml-3 text-sm text-white/50">Documents</span>
          </div>
          <ul>
            {FILES.map((f, i) => {
              const Icon = f.icon;
              return (
                <li key={f.name} className="flex items-center gap-4 border-b border-white/[0.06] px-5 py-4 last:border-0">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${clear ? 'bg-led/15 text-led' : 'bg-white/[0.06] text-white/40'}`}>
                    {clear ? <Icon size={18} /> : <Lock size={16} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-[0.95rem] text-white">
                      <Scramble text={f.name} clear={clear} seed={i + 1} />
                    </p>
                    <p className="truncate font-mono text-xs text-white/45">
                      <Scramble text={f.preview} clear={clear} seed={i + 7} />
                    </p>
                  </div>
                  <span className="hidden shrink-0 text-sm text-white/40 sm:block">{f.size}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
