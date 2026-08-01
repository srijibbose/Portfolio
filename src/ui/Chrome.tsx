'use client';

import { LINKS, PROFILE } from '@/content/profile';
import { useUI } from '@/state/ui';

export function Chrome() {
  const toggleShort = useUI((s) => s.toggleShort);

  return (
    <header className="chrome">
      <a className="wordmark" href="#top" aria-label={PROFILE.name}>
        <b>{PROFILE.name}</b>
        <span>{PROFILE.role}</span>
      </a>

      <nav className="rail" aria-label="Elsewhere">
        {LINKS.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer noopener">
            {l.label}
          </a>
        ))}
        <span className="sep" aria-hidden="true" />
        <button onClick={toggleShort}>Short version</button>
      </nav>
    </header>
  );
}
