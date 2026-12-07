import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

/**
 * The hero board: "your brief" enters at the edge connector, runs through the
 * HT chip and out along copper traces to the four things I build.
 * Two layouts — wide for desktop, tall for phones — share the same parts.
 */

interface Part {
  id: string;          // matches a service id, so a click opens that service
  ref: string;         // silkscreen designator
  name: string;
  sub: string;
  x: number; y: number; w: number; h: number;
  trace: string;       // copper path from the chip to the part
}

interface Layout {
  vb: [number, number];
  chip: { x: number; y: number; w: number; h: number };
  input: { x: number; y: number; w: number; h: number; vertical: boolean };
  inputTraces: string[];
  parts: Part[];
  holes: [number, number][];
  stamp: [number, number];
}

const WIDE: Layout = {
  vb: [1200, 440],
  chip: { x: 300, y: 128, w: 200, h: 184 },
  input: { x: 0, y: 150, w: 34, h: 140, vertical: true },
  inputTraces: [
    'M34,170 H150 L190,150 H300',
    'M34,206 H170 L180,196 H300',
    'M34,236 H170 L180,244 H300',
    'M34,272 H150 L190,290 H300',
  ],
  parts: [
    { id: 'mobile', ref: 'J2', name: 'Mobile apps', sub: 'Flutter, Dart', x: 840, y: 40, w: 300, h: 72, trace: 'M500,150 H640 L710,76 H840' },
    { id: 'backend', ref: 'J3', name: 'Web & secure backends', sub: 'Python, Flask, REST', x: 840, y: 134, w: 300, h: 72, trace: 'M500,196 H680 L708,170 H840' },
    { id: 'security', ref: 'J4', name: 'Security audits', sub: 'Pentesting, OWASP', x: 840, y: 228, w: 300, h: 72, trace: 'M500,244 H680 L708,264 H840' },
    { id: 'hardware', ref: 'J5', name: 'Hardware & IoT', sub: 'ESP32, PCB, firmware', x: 840, y: 322, w: 300, h: 72, trace: 'M500,290 H640 L710,358 H840' },
  ],
  holes: [[30, 30], [1170, 30], [30, 410], [1170, 410]],
  stamp: [64, 414],
};

const TALL: Layout = {
  vb: [400, 720],
  chip: { x: 120, y: 96, w: 160, h: 132 },
  input: { x: 130, y: 0, w: 140, h: 30, vertical: false },
  inputTraces: ['M150,30 V96', 'M183,30 V96', 'M217,30 V96', 'M250,30 V96'],
  parts: [
    { id: 'mobile', ref: 'J2', name: 'Mobile apps', sub: 'Flutter, Dart', x: 40, y: 300, w: 320, h: 70, trace: 'M140,228 V262 L80,300' },
    { id: 'backend', ref: 'J3', name: 'Web & secure backends', sub: 'Python, Flask, REST', x: 40, y: 392, w: 320, h: 70, trace: 'M175,228 V280 L22,280 V427 H40' },
    { id: 'security', ref: 'J4', name: 'Security audits', sub: 'Pentesting, OWASP', x: 40, y: 484, w: 320, h: 70, trace: 'M225,228 V280 L378,280 V519 H360' },
    { id: 'hardware', ref: 'J5', name: 'Hardware & IoT', sub: 'ESP32, PCB, firmware', x: 40, y: 576, w: 320, h: 70, trace: 'M260,228 V250 L390,250 V611 H360' },
  ],
  holes: [[24, 64], [376, 64], [24, 696], [376, 696]],
  stamp: [40, 690],
};

function Board({ layout, onPick, className }: { layout: Layout; onPick: (id: string) => void; className: string }) {
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<string | null>(null);
  const { chip, input } = layout;
  const draw = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          animate: { pathLength: 1 },
          transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const },
        };
  const appear = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.5, delay } };

  return (
    <svg
      viewBox={`0 0 ${layout.vb[0]} ${layout.vb[1]}`}
      className={className}
      role="img"
      aria-label="A circuit board: your brief enters through a connector, runs through my chip and out to mobile apps, web and secure backends, security audits, and hardware and IoT."
    >
      <defs>
        <pattern id={`dots-${layout.vb[0]}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="0.9" fill="#F4F5EF" opacity="0.07" />
        </pattern>
      </defs>
      <rect width={layout.vb[0]} height={layout.vb[1]} rx="28" fill="#123F30" />
      <rect width={layout.vb[0]} height={layout.vb[1]} rx="28" fill={`url(#dots-${layout.vb[0]})`} />

      {layout.holes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="11" fill="none" stroke="#E2C15B" strokeWidth="5" opacity="0.85" />
          <circle cx={x} cy={y} r="7" fill="#0C2E23" />
        </g>
      ))}

      {/* edge connector: the brief comes in here */}
      <g>
        <rect x={input.x} y={input.y} width={input.w} height={input.h} rx="4" fill="#0C2E23" />
        {[0, 1, 2, 3].map((i) =>
          input.vertical ? (
            <rect key={i} x={input.x + 4} y={input.y + 12 + i * 33} width={input.w - 8} height="20" rx="3" fill="#E2C15B" />
          ) : (
            <rect key={i} x={input.x + 12 + i * 33} y={input.y + 4} width="20" height={input.h - 8} rx="3" fill="#E2C15B" />
          ),
        )}
        <text
          x={input.vertical ? input.x + input.w + 14 : input.x - 12}
          y={input.vertical ? input.y - 14 : input.y + 20}
          textAnchor={input.vertical ? 'start' : 'end'}
          fill="#F4F5EF"
          fontFamily="IBM Plex Mono"
          fontSize="13"
          opacity="0.75"
        >
          J1 your brief
        </text>
      </g>
      {layout.inputTraces.map((d, i) => (
        <motion.path key={d} d={d} fill="none" stroke="#C2773A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" {...draw(0.1 + i * 0.06)} />
      ))}

      {/* the chip */}
      <motion.g {...appear(0.35)}>
        {Array.from({ length: 6 }).map((_, i) => {
          const step = chip.h / 7;
          return (
            <g key={i}>
              <rect x={chip.x - 9} y={chip.y + step * (i + 0.6)} width="12" height="9" rx="1.5" fill="#C9CCC4" />
              <rect x={chip.x + chip.w - 3} y={chip.y + step * (i + 0.6)} width="12" height="9" rx="1.5" fill="#C9CCC4" />
            </g>
          );
        })}
        <rect x={chip.x} y={chip.y} width={chip.w} height={chip.h} rx="10" fill="#0D1512" />
        <circle cx={chip.x + 20} cy={chip.y + 20} r="5" fill="#2A3530" />
        <text x={chip.x + chip.w / 2} y={chip.y + chip.h / 2 + 14} textAnchor="middle" fill="#F4F5EF" fontFamily="Bricolage Grotesque Variable, Bricolage Grotesque, sans-serif" fontWeight="700" fontSize={chip.w * 0.26}>
          HT
        </text>
        <text x={chip.x + chip.w / 2} y={chip.y + chip.h - 18} textAnchor="middle" fill="#F4F5EF" opacity="0.45" fontFamily="IBM Plex Mono" fontSize="11">
          AHMEDABAD 2026
        </text>
        <text x={chip.x} y={chip.y - 14} fill="#F4F5EF" opacity="0.75" fontFamily="IBM Plex Mono" fontSize="13">
          U1
        </text>
      </motion.g>

      {/* outputs */}
      {layout.parts.map((p, i) => {
        const on = hot === p.id;
        const t = 0.75 + i * 0.12;
        return (
          <g
            key={p.id}
            role="button"
            tabIndex={0}
            aria-label={`${p.name}: see what this includes`}
            className="cursor-pointer outline-none"
            onMouseEnter={() => setHot(p.id)}
            onMouseLeave={() => setHot(null)}
            onFocus={() => setHot(p.id)}
            onBlur={() => setHot(null)}
            onClick={() => onPick(p.id)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(p.id))}
          >
            <motion.path
              d={p.trace}
              fill="none"
              stroke={on ? '#E2C15B' : '#C2773A'}
              strokeWidth={on ? 7 : 5}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: 'stroke 200ms, stroke-width 200ms' }}
              {...draw(t)}
            />
            {!reduce && (
              <circle
                r="4.5"
                fill="#F4F5EF"
                style={{
                  offsetPath: `path('${p.trace}')`,
                  animation: `signal 3.4s ${2 + i * 0.85}s ease-in-out infinite`,
                  opacity: 0,
                }}
              />
            )}
            <motion.g {...appear(t + 0.55)}>
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                rx="12"
                fill={on ? 'rgba(226,193,91,0.12)' : 'rgba(12,46,35,0.6)'}
                stroke="#F4F5EF"
                strokeOpacity={on ? 0.9 : 0.35}
                strokeDasharray={on ? '0' : '5 5'}
                style={{ transition: 'all 200ms' }}
              />
              <rect x={p.x - 6} y={p.y + p.h / 2 - 12} width="14" height="24" rx="3" fill="#E2C15B" />
              <text x={p.x + 26} y={p.y + 31} fill="#F4F5EF" fontFamily="Bricolage Grotesque Variable, Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="21">
                {p.name}
              </text>
              <text x={p.x + 26} y={p.y + 53} fill="#F4F5EF" opacity="0.6" fontFamily="IBM Plex Mono" fontSize="12.5">
                {p.sub}
              </text>
              <text x={p.x + p.w} y={p.y - 7} textAnchor="end" fill="#F4F5EF" opacity="0.45" fontFamily="IBM Plex Mono" fontSize="11">
                {p.ref}
              </text>
            </motion.g>
          </g>
        );
      })}

      <text x={layout.stamp[0]} y={layout.stamp[1]} fill="#F4F5EF" opacity="0.35" fontFamily="IBM Plex Mono" fontSize="11">
        creatorsshub.in rev 2026
      </text>
    </svg>
  );
}

export default function BoardHero({ onPick }: { onPick: (id: string) => void }) {
  return (
    <>
      <style>{`@keyframes signal { 0% { offset-distance: 0%; opacity: 0 } 12% { opacity: 1 } 88% { opacity: 1 } 100% { offset-distance: 100%; opacity: 0 } }`}</style>
      <Board layout={WIDE} onPick={onPick} className="hidden w-full md:block" />
      <Board layout={TALL} onPick={onPick} className="mx-auto block w-full max-w-md md:hidden" />
    </>
  );
}
