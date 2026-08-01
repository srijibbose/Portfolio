/**
 * The Commit Wall. Real repositories, real dates, from github.com/srijibbose.
 * Verified — Appendix C of the master plan.
 */
export interface Repo {
  name: string;
  lang: 'Java' | 'Jupyter' | 'Kotlin' | '—';
  /** ISO date the repo was created */
  date: string;
  fork?: boolean;
  note?: string;
  /** the three that lift out of the wall and become clickable */
  hero?: string;
  tutorial?: boolean;
}

export const REPOS: Repo[] = [
  { name: 'hello-world', lang: '—', date: '2019-10-12', note: 'first repo ever' },
  {
    name: 'Boston-House-Price-Prediction',
    lang: 'Jupyter',
    date: '2019-10-13',
    note: 'first ML notebook',
    hero: 'boston-house-price-prediction',
  },
  {
    name: 'Ensemble-Model',
    lang: 'Jupyter',
    date: '2021-06-14',
    note: 'Dataset — BraTS 2017. This became a published paper.',
    hero: 'ensemble-model',
  },
  { name: 'sfg-di', lang: 'Java', date: '2021-06-20', fork: true, tutorial: true },
  { name: 'sfg-pet-clinic', lang: 'Java', date: '2021-06-20', tutorial: true },
  { name: 'sfgpetcclinic', lang: 'Java', date: '2021-06-21', tutorial: true },
  { name: 'sfg-pet-clinicfinal', lang: 'Java', date: '2021-06-21', tutorial: true },
  { name: 'spring5jokesapp', lang: 'Java', date: '2021-06-21', tutorial: true },
  { name: 'spring5-jokes-app-v2', lang: 'Java', date: '2021-06-21', fork: true, tutorial: true },
  { name: 'Spring-Demo-Project', lang: 'Java', date: '2021-06-21', tutorial: true },
  { name: 'testsfg', lang: 'Java', date: '2021-06-21', tutorial: true },
  { name: 'sfg-pet-clinic-1', lang: 'Java', date: '2021-06-25', fork: true, tutorial: true },
  {
    name: 'spring5-recipe-app',
    lang: 'Java',
    date: '2021-06-28',
    note: 'the one real Spring build',
    hero: 'spring5-recipe-app',
  },
  { name: 'startbootstrap-sb-admin-2', lang: '—', date: '2021-07-31', fork: true },
  {
    name: 'Brain-Tumor-Segmentation',
    lang: 'Jupyter',
    date: '2023-04-01',
    note: "Paper 2's code · Apache-2.0",
  },
  {
    name: 'product-app',
    lang: 'Kotlin',
    date: '2026-01-15',
    note: 'Ktor · Java 21 · MongoDB · CI · ARCHITECTURE.md',
  },
];

const t = (iso: string) => new Date(iso).getTime();
export const WALL_FROM = t('2019-08-01');
export const WALL_TO = t('2021-10-01');

/** 0..1 vertical position on the wall. Repos outside the window clamp to the ends. */
export function wallY(iso: string) {
  return Math.min(1, Math.max(0, (t(iso) - WALL_FROM) / (WALL_TO - WALL_FROM)));
}

export const WALL_REPOS = REPOS.filter((r) => t(r.date) <= WALL_TO);

export const GITHUB_BIO = 'Works on my machine';
