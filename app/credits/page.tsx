import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Credits — Walk With Me',
  description: 'How this site was built, and what it is honest about.',
};

const STACK = [
  ['Framework', 'Next.js 15 · React 19 · TypeScript'],
  ['3D', 'three.js · React Three Fiber · drei'],
  ['Post', 'postprocessing — bloom, chromatic aberration, grain, vignette, AgX'],
  ['Scroll', 'Lenis'],
  ['State', 'Zustand'],
  ['Panels', 'Framer Motion'],
  ['Type', 'Inter · Instrument Serif · JetBrains Mono'],
];

const HONESTY = [
  [
    'Verified',
    'Employers, dates, titles, paper titles, DOIs, citation counts, CGPA, repository names and their timestamps. Every number printed on screen is either true or explicitly hedged.',
  ],
  [
    'Representative',
    'The avatar, the campus, the server room, the city, the brain and every network diagram are generated procedurally in code. They are built to look like the thing, not to be the thing.',
  ],
  [
    'Synthetic',
    'The MRI volume is not a scan. It is layered 3D noise shaped by ellipsoids and raymarched live — no dataset, no patient data, no licence. The four “sequences” are hand-authored transfer functions tuned to look like T1, T1ce, T2 and FLAIR.',
  ],
  [
    'Abstracted',
    'Anything internal to a previous employer is described at the level of the problem and the shape of the solution. No internal architecture, no internal figures.',
  ],
];

export default function Credits() {
  return (
    <main className="short" data-active="true">
      <div className="short-inner">
        <h1>Credits</h1>
        <p className="sub">
          What this is built with, and — more usefully — what it is honest about.
        </p>

        <h2>Stack</h2>
        {STACK.map(([k, v]) => (
          <div className="skillrow" key={k}>
            <b>{k}</b>
            <span>{v}</span>
          </div>
        ))}

        <h2>Accuracy</h2>
        {HONESTY.map(([k, v]) => (
          <div className="role" key={k}>
            <h3>{k}</h3>
            <ul>
              <li>{v}</li>
            </ul>
          </div>
        ))}

        <h2>Assets</h2>
        <ul>
          <li>
            No models, no textures, no scans, no stock. Every object on screen is generated
            from code at runtime, which is why the whole site is a few hundred kilobytes.
          </li>
          <li>Fonts are open source. Total external asset cost: nothing.</li>
        </ul>

        <h2>Back</h2>
        <p style={{ fontSize: 16 }}>
          <Link href="/" style={{ borderBottom: '1px solid rgba(10,9,8,.3)' }}>
            ← Walk with me
          </Link>
        </p>
      </div>
    </main>
  );
}
