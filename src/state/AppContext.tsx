import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { UserProfile, LifeFocus, UserTrack } from '@/astro/constants';
import type { Chart, DashaPeriod, Insight, ProgressedBnn } from '@/astro/engine';
import {
  computeChart,
  computeVimshottari,
  findCurrentDasha,
  progressedBnn,
  buildInsights,
  computeConvergence,
} from '@/astro/engine';
import { DEMO_BIRTH } from '@/astro/demoChart';

const STORAGE_KEY = 'uncharted-astro-profile-v1';
const CREDITS_KEY = 'uncharted-astro-credits-v1';
const FREE_ASK_CREDITS = 3;

export interface CreditsState {
  ask: number;      // Ask-with-citations credits
  timingUnlocked: boolean;
  tier: 'free' | 'credits' | 'pro';
}

interface AppContextValue {
  profile: UserProfile | null;
  chart: Chart | null;
  dasha: { md: DashaPeriod; ad: DashaPeriod } | null;
  mahadashas: DashaPeriod[];
  age: number;
  progressed: ProgressedBnn | null;
  insights: Insight[];
  convergence: { career: number; wealth: number; relationships: number } | null;
  credits: CreditsState;
  saveProfile: (p: UserProfile) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  loadDemo: () => void;
  clearProfile: () => void;
  consumeAskCredit: () => boolean;
  setTier: (t: CreditsState['tier'], credits?: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

function loadCredits(): CreditsState {
  try {
    const raw = localStorage.getItem(CREDITS_KEY);
    if (raw) return JSON.parse(raw) as CreditsState;
  } catch {
    /* fallthrough */
  }
  return { ask: FREE_ASK_CREDITS, timingUnlocked: false, tier: 'free' };
}

function ageFrom(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  const birth = new Date(y, m - 1, d);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const md = now.getMonth() - birth.getMonth();
  if (md < 0 || (md === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(() => loadProfile());
  const [credits, setCredits] = useState<CreditsState>(() => loadCredits());

  useEffect(() => {
    if (profile) localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    else localStorage.removeItem(STORAGE_KEY);
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(CREDITS_KEY, JSON.stringify(credits));
  }, [credits]);

  const chart = useMemo(() => (profile ? computeChart(profile) : null), [profile]);
  const { mahadashas } = useMemo(() => (chart ? computeVimshottari(chart) : { mahadashas: [] as DashaPeriod[] }), [chart]);
  const dasha = useMemo(
    () => (mahadashas.length ? findCurrentDasha(mahadashas, new Date()) : null),
    [mahadashas]
  );
  const age = profile ? Math.max(ageFrom(profile.date), 0) : 0;
  const progressed = useMemo(
    () => (chart ? progressedBnn(chart, age) : null),
    [chart, age]
  );
  const insights = useMemo(
    () => (chart ? buildInsights(chart, dasha, profile!.focus, profile!.track) : []),
    [chart, dasha, profile]
  );
  const convergence = useMemo(
    () => (chart ? computeConvergence(chart, dasha, age) : null),
    [chart, dasha, age]
  );

  const value: AppContextValue = {
    profile,
    chart,
    dasha,
    mahadashas,
    age,
    progressed,
    insights,
    convergence,
    credits,
    saveProfile: (p) => setProfile(p),
    updateProfile: (patch) => setProfile((prev) => (prev ? { ...prev, ...patch } : prev)),
    loadDemo: () =>
      setProfile({
        ...DEMO_BIRTH,
        focus: 'Career' as LifeFocus,
        track: 'Founder/Builder' as UserTrack,
        milestone: 'Launched new venture',
      }),
    clearProfile: () => setProfile(null),
    consumeAskCredit: () => {
      let ok = false;
      setCredits((c) => {
        if (c.ask > 0) {
          ok = true;
          return { ...c, ask: c.ask - 1 };
        }
        return c;
      });
      return ok;
    },
    setTier: (t, ask) =>
      setCredits((c) => ({
        tier: t,
        timingUnlocked: t !== 'free',
        ask: ask !== undefined ? ask : c.ask,
      })),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export { FREE_ASK_CREDITS };
