'use client';

import { useUI } from '@/state/ui';
import {
  PROFILE,
  EXPERIENCE,
  EDUCATION,
  PUBLICATIONS,
  SKILLS,
  CERTIFICATIONS,
  CITATIONS_TOTAL,
  LINKS,
} from '@/content/profile';
import { PROJECTS } from '@/content/projects';

/**
 * Every word of content, ink on paper, zero motion, no WebGL.
 * The accessibility answer, the reduced-motion fallback, the low-end-device
 * fallback and the recruiter path — one feature, four jobs.
 */
export function ShortVersion() {
  const active = useUI((s) => s.shortVersion);
  const toggleShort = useUI((s) => s.toggleShort);

  return (
    <main className="short" data-active={active} id="short-version">
      <div className="short-inner">
        <h1>{PROFILE.name}</h1>
        <p className="sub">{PROFILE.tagline}</p>

        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em', color: '#8e8a85' }}>
          {LINKS.map((l, i) => (
            <span key={l.label}>
              {i > 0 && ' · '}
              <a href={l.href} target="_blank" rel="noreferrer noopener">
                {l.label.toUpperCase()}
              </a>
            </span>
          ))}
        </p>

        <h2>Experience</h2>
        {EXPERIENCE.map((r) => (
          <div className="role" key={r.company}>
            <h3>
              {r.title} — {r.company}
            </h3>
            <div className="role-meta">
              {r.period} · {r.location}
            </div>
            <ul>
              {r.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Selected work</h2>
        {PROJECTS.map((p) => (
          <div className="role" key={p.slug}>
            <h3>{p.title}</h3>
            <div className="role-meta">
              {p.years} · {p.stack.slice(0, 5).join(' · ')}
            </div>
            <ul>
              <li>{p.problem}</li>
              <li>
                <b>My part —</b> {p.myPart}
              </li>
              {p.outcome.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Publications — {CITATIONS_TOTAL} citations</h2>
        {PUBLICATIONS.map((p) => (
          <div className="pub" key={p.doi}>
            <h3>{p.title}</h3>
            <div className="pub-meta">
              {p.authors}
              <br />
              {p.venue} · {p.date} · {p.citations} citations · {p.licence}
              <br />
              {p.results}
              <br />
              <a href={p.href} target="_blank" rel="noreferrer noopener">
                doi:{p.doi} ↗
              </a>
            </div>
          </div>
        ))}

        <h2>Education</h2>
        {EDUCATION.map((e) => (
          <div className="role" key={e.school}>
            <h3>
              {e.degree} — {e.school}
            </h3>
            <div className="role-meta">
              {e.period} · {e.note}
            </div>
          </div>
        ))}

        <h2>Skills</h2>
        {SKILLS.map((s) => (
          <div className="skillrow" key={s.group}>
            <b>{s.group}</b>
            <span>{s.items.join(' · ')}</span>
          </div>
        ))}

        <h2>Certifications</h2>
        <ul>
          {CERTIFICATIONS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <h2>Contact</h2>
        <p style={{ fontSize: 16 }}>
          <a href={`mailto:${PROFILE.email}`} style={{ borderBottom: '1px solid rgba(10,9,8,.3)' }}>
            {PROFILE.email}
          </a>
          {' — '}
          {PROFILE.location}
        </p>
      </div>

      {active && (
        <button className="short-toggle" onClick={toggleShort}>
          ← Back to the walk
        </button>
      )}
    </main>
  );
}
