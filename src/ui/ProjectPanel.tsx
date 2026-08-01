'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUI } from '@/state/ui';
import { frame } from '@/state/frame';
import { PROJECTS, projectBySlug } from '@/content/projects';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Not a modal — a camera push. The world stays visible behind, softly, and the
 * close reverses exactly. The tour never breaks.
 */
export function ProjectPanel() {
  const slug = useUI((s) => s.openProject);
  const open = useUI((s) => s.open);
  const project = slug ? projectBySlug(slug) : undefined;

  useEffect(() => {
    frame.focused = !!slug;
    if (slug) history.replaceState(null, '', `#/work/${slug}`);
    else if (location.hash.startsWith('#/work/')) history.replaceState(null, '', location.pathname);
  }, [slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') open(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const i = project ? PROJECTS.findIndex((p) => p.slug === project.slug) : -1;
  const prev = i > 0 ? PROJECTS[i - 1] : null;
  const next = i >= 0 && i < PROJECTS.length - 1 ? PROJECTS[i + 1] : null;

  return (
    <AnimatePresence>
      {project && (
        <div className="panel" role="dialog" aria-modal="true" aria-label={project.title}>
          <motion.div
            className="panel-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            onClick={() => open(null)}
          />
          <motion.div
            className="panel-body"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <button className="panel-close" onClick={() => open(null)} aria-label="Close">
              ✕
            </button>

            <div className="panel-top">
              <span className="idx">{project.index} / Work</span>
              <span className="yrs">{project.years}</span>
            </div>

            <h2 className="serif">{project.title}</h2>

            <section>
              <h3>The problem</h3>
              <p className="lede">{project.problem}</p>
            </section>

            <section>
              <h3>What I built</h3>
              {project.built.map((b, k) => (
                <p key={k}>{b}</p>
              ))}
            </section>

            <section>
              <h3>My part</h3>
              <p className="mypart">{project.myPart}</p>
              {project.provisional && (
                <span className="provisional">
                  Placeholder copy — awaiting Srijib’s own paragraph
                </span>
              )}
            </section>

            <section>
              <h3>Stack</h3>
              <div className="chips">
                {project.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </section>

            <section>
              <h3>Outcome</h3>
              <ul className="outcome">
                {project.outcome.map((o, k) => (
                  <li key={k}>{o}</li>
                ))}
              </ul>
            </section>

            {project.links && project.links.length > 0 && (
              <section>
                <h3>Links</h3>
                <div className="panel-links">
                  {project.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </section>
            )}

            <div className="panel-nav">
              <button disabled={!prev} onClick={() => prev && open(prev.slug)}>
                {prev ? `← ${prev.title}` : '←'}
              </button>
              <button disabled={!next} onClick={() => next && open(next.slug)}>
                {next ? `${next.title} →` : '→'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
