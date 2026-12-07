import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Text({ label, value, onChange, hint, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; hint?: string; placeholder?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input className="field !py-2.5" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function Area({ label, value, onChange, hint, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; hint?: string; rows?: number;
}) {
  return (
    <Field label={label} hint={hint}>
      <textarea className="field !py-2.5" rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

/** One item per line. */
export function Lines({ label, value, onChange, hint }: {
  label: string; value: string[]; onChange: (v: string[]) => void; hint?: string;
}) {
  return (
    <Area
      label={label}
      hint={hint ?? 'One per line.'}
      rows={Math.max(3, value.length + 1)}
      value={value.join('\n')}
      onChange={(v) => onChange(v.split('\n').map((s) => s.trimStart()).filter((s, i, a) => s !== '' || i === a.length - 1))}
    />
  );
}

export function Toggle({ label, checked, onChange, hint }: {
  label: string; checked: boolean; onChange: (v: boolean) => void; hint?: string;
}) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#123F30]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="font-medium">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </label>
  );
}

/** A reorderable list of items, each rendered by `render`. */
export function ItemList<T>({ items, onChange, render, title, blank, addLabel }: {
  items: T[];
  onChange: (items: T[]) => void;
  render: (item: T, update: (patch: Partial<T>) => void, index: number) => ReactNode;
  title: (item: T, index: number) => string;
  blank: () => T;
  addLabel: string;
}) {
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="grid gap-4">
      {items.map((item, i) => (
        <details key={i} className="group rounded-2xl border border-ink/10 bg-white/60" open={items.length <= 2}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4">
            <span className="font-medium">{title(item, i) || 'Untitled'}</span>
            <span className="flex items-center gap-1" onClick={(e) => e.preventDefault()}>
              <button type="button" className="rounded-lg p-2 hover:bg-ink/5 disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp size={16} /></button>
              <button type="button" className="rounded-lg p-2 hover:bg-ink/5 disabled:opacity-30" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown size={16} /></button>
              <button
                type="button"
                className="rounded-lg p-2 text-red-700 hover:bg-red-50"
                onClick={() => { if (confirm(`Delete "${title(item, i) || 'this item'}"?`)) onChange(items.filter((_, k) => k !== i)); }}
                aria-label="Delete"
              >
                <Trash2 size={16} />
              </button>
            </span>
          </summary>
          <div className="grid gap-4 border-t border-ink/10 px-5 py-5">
            {render(item, (patch) => onChange(items.map((it, k) => (k === i ? { ...it, ...patch } : it))), i)}
          </div>
        </details>
      ))}
      <button type="button" className="btn-ghost justify-self-start !py-2.5" onClick={() => onChange([...items, blank()])}>
        <Plus size={16} /> {addLabel}
      </button>
    </div>
  );
}
