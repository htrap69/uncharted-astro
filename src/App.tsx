import { useState } from 'react';
import { LayoutDashboard, Orbit, BookOpen, Sparkles, Sun, Moon, Menu, X } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { OnboardingModal } from '@/components/OnboardingModal';
import { Dashboard } from '@/views/Dashboard';
import { ParashariView } from '@/views/Parashari';
import { BnnView } from '@/views/BnnView';
import { KnowledgeView } from '@/views/Knowledge';
import { SIGNS } from '@/astro/constants';

type Tab = 'dashboard' | 'parashari' | 'bnn' | 'knowledge';

const NAV: { id: Tab; label: string; icon: typeof Sun }[] = [
  { id: 'dashboard', label: 'Convergence', icon: LayoutDashboard },
  { id: 'parashari', label: 'Parashari', icon: Sun },
  { id: 'bnn', label: 'BNN Engine', icon: Orbit },
  { id: 'knowledge', label: 'Knowledge', icon: BookOpen },
];

export default function App() {
  const { profile, chart, clearProfile, loadDemo } = useApp();
  const [tab, setTab] = useState<Tab>('dashboard');
  const [onboarding, setOnboarding] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const showOnboarding = onboarding || !profile;

  return (
    <div className="min-h-screen bg-obsidian-900">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-gold-500/[0.04] blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[500px] rounded-full bg-slateX-400/[0.03] blur-[100px]" />
      </div>

      <div className="relative flex">
        {/* Desktop sidebar */}
        <aside className="fixed left-0 top-0 hidden h-screen w-60 flex-col border-r border-white/[0.06] bg-obsidian-850/80 p-5 backdrop-blur lg:flex">
          <Brand />
          {profile && (
            <nav className="mt-10 flex flex-col gap-1">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setTab(n.id)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    tab === n.id
                      ? 'bg-gold-500/10 font-medium text-gold-300'
                      : 'text-slateX-300 hover:bg-white/[0.03] hover:text-silver-300'
                  }`}
                >
                  <n.icon className="h-4 w-4" />
                  {n.label}
                </button>
              ))}
            </nav>
          )}
          <div className="mt-auto space-y-2">
            {profile && chart && (
              <div className="rounded-lg border border-white/[0.06] p-3">
                <div className="mono-num text-[11px] text-slateX-400">{profile.name}</div>
                <div className="mono-num mt-1 text-gold-500">
                  {SIGNS[chart.ascendant.sign]} asc · {SIGNS[chart.planets.Moon.sign]} moon
                </div>
              </div>
            )}
            {profile ? (
              <button className="btn-ghost w-full text-xs" onClick={clearProfile}>
                Reset Chart
              </button>
            ) : (
              <button className="btn-ghost w-full text-xs" onClick={loadDemo}>
                Load Demo Chart
              </button>
            )}
          </div>
        </aside>

        {/* Mobile top bar */}
        <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between border-b border-white/[0.06] bg-obsidian-850/90 px-4 py-3 backdrop-blur lg:hidden">
          <Brand compact />
          <button
            onClick={() => (profile ? setMenuOpen(!menuOpen) : setOnboarding(true))}
            className="text-slateX-300"
            aria-label="Menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {menuOpen && profile && (
          <div className="animate-fade-up fixed inset-x-0 top-[57px] z-40 border-b border-white/[0.06] bg-obsidian-850/95 p-4 backdrop-blur lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    setTab(n.id);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    tab === n.id ? 'bg-gold-500/10 text-gold-300' : 'text-slateX-300'
                  }`}
                >
                  <n.icon className="h-4 w-4" />
                  {n.label}
                </button>
              ))}
              <button className="btn-ghost mt-2 text-xs" onClick={clearProfile}>
                Reset Chart
              </button>
            </div>
          </div>
        )}

        {/* Main */}
        <main className="min-h-screen flex-1 px-4 pb-24 pt-20 sm:px-6 lg:ml-60 lg:pb-10 lg:pt-8">
          <div className="mx-auto max-w-5xl">
            {profile && chart ? (
              <>
                {tab === 'dashboard' && <Dashboard />}
                {tab === 'parashari' && <ParashariView />}
                {tab === 'bnn' && <BnnView />}
                {tab === 'knowledge' && <KnowledgeView />}
              </>
            ) : (
              <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
                <h1 className="gold-gradient-text font-serif text-4xl font-semibold sm:text-5xl">Uncharted Astro</h1>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slateX-400">
                  Strategic Vedic intelligence — Parashari depth meets Bhrigu Nandi Nadi timing, minus the fatalism.
                </p>
                <button className="btn-primary mt-8" onClick={() => setOnboarding(true)}>
                  <Sparkles className="h-4 w-4" />
                  Enter Birth Data
                </button>
                <button className="btn-ghost mt-3" onClick={loadDemo}>
                  Load Demo Chart
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Mobile bottom nav */}
        {profile && (
          <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-white/[0.06] bg-obsidian-850/95 backdrop-blur lg:hidden">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition ${
                  tab === n.id ? 'text-gold-300' : 'text-slateX-400'
                }`}
              >
                <n.icon className="h-4.5 w-4.5 h-5 w-5" />
                {n.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <OnboardingModal open={showOnboarding} onClose={() => profile && setOnboarding(false)} />
    </div>
  );
}

function Brand({ compact }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-500/40 bg-gold-500/10">
        <Moon className="h-4 w-4 text-gold-400" />
      </div>
      <div>
        <div className="font-serif text-base font-semibold leading-tight text-silver-300">Uncharted</div>
        {!compact && <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-500">Astro</div>}
      </div>
    </div>
  );
}
