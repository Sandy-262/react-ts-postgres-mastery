import type { ModuleData, TrackId } from '../types';
import { foundationModules } from './modulesFoundations';
import { reactModules } from './modulesReact';
import { postgresModules } from './modulesPostgres';
import { capstoneModules } from './moduleCapstone';

export const ALL_MODULES: ModuleData[] = [
  ...foundationModules,
  ...reactModules,
  ...postgresModules,
  ...capstoneModules,
];

export const TRACK_META: Record<
  TrackId,
  { label: string; badgeClass: string; color: string; short: string; description: string }
> = {
  orientation: {
    label: 'Orientation & Java Bridge',
    badgeClass: 'badge-orientation',
    color: 'var(--accent-orientation)',
    short: 'Start',
    description: 'Anchor your Core Java mental model before diving in.',
  },
  typescript: {
    label: 'Track 1 · TypeScript',
    badgeClass: 'badge-ts',
    color: 'var(--accent-ts)',
    short: 'TS',
    description: 'Structural types, discriminated unions, generics & event loop.',
  },
  react: {
    label: 'Track 2 · React 19',
    badgeClass: 'badge-react',
    color: 'var(--accent-react)',
    short: 'React',
    description: 'Declarative UI, immutability, hooks, actions & optimistic updates.',
  },
  postgres: {
    label: 'Track 3 · PostgreSQL 17/18',
    badgeClass: 'badge-pg',
    color: 'var(--accent-pg)',
    short: 'Postgres',
    description: 'Schema design, joins, CTEs, windows, MVCC & EXPLAIN tuning.',
  },
  fullstack: {
    label: 'Track 4 · Full-Stack Capstone',
    badgeClass: 'badge-fullstack',
    color: 'var(--accent-fullstack)',
    short: 'Ship',
    description: 'End-to-end API, Zod validation, transactions & security.',
  },
};

export function getModuleById(id: string): ModuleData | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}
