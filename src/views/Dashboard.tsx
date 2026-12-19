import { useState } from 'react';
import { Lock, ChevronRight, Clock, Sparkles } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { SIGNS, NAKSHATRAS } from '@/astro/constants';
import { formatDMS, SIGN_LORD } from '@/astro/engine';
import { ConvergenceMeter, InsightCard, SectionTitle } from '@/components/ui';
import { UnlockDrawer } from '@/components/UnlockDrawer';

export function Dashboard() {
  const { profile, chart, dasha, progressed, convergence, insights, age, credits } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  if (!profile || !chart || !progressed || !convergence) return null;

  const moon = chart.planets.Moon;

  return (
    <div className="space-y-6">
      <SectionTitle sub={`Namaste, ${profile.name} — age ${age} · ${profile.focus} focus · ${profile.track}`}>
        The Convergence
      </SectionTitle>

      {/* Summary card */}
      <div className="card grid grid-cols-2 gap-4 p-5 lg:grid-cols-4">
        <SummaryTile label="Ascendant (Lagna)" value={SIGNS[chart.ascendant.sign]} detail={formatDMS(chart.ascendant)} lord={SIGN_LORD[chart.ascendant.sign]} />
        <SummaryTile label="Moon Sign" value={SIGNS[moon.sign]} detail={`${NAKSHATRAS[moon.nakshatra]} pada ${moon.pada}`} />
        <SummaryTile label="Mahadasha" value={dasha ? dasha.md.lord : '—'} detail={dasha ? `until ${dasha.md.end.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}` : ''} />
        <SummaryTile label="Antardasha" value={dasha ? dasha.ad.lord : '—'} detail={dasha ? `until ${dasha.ad.end.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}` : ''} />
      </div>

      {/* BNN progressed positions */}
      <div className="card grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
        <div>
          <div className="label mb-1">BNN Progressed Jupiter</div>
          <div className="font-mono text-sm text-gold-300">{SIGNS[progressed.jupiter.sign]} {progressed.jupiter.deg}°</div>
          <div className="mono-num mt-0.5 text-slateX-400">
            contacts: {progressed.jupiterAspecting.length ? progressed.jupiterAspecting.join(', ') : 'none active'}
          </div>
        </div>
        <div>
          <div className="label mb-1">BNN Progressed Saturn</div>
          <div className="font-mono text-sm text-gold-300">{SIGNS[progressed.saturn.sign]} {progressed.saturn.deg}°</div>
          <div className="mono-num mt-0.5 text-slateX-400">
            contacts: {progressed.saturnAspecting.length ? progressed.saturnAspecting.join(', ') : 'none active'}
          </div>
        </div>
      </div>

      {/* Convergence meters */}
      <div className="card space-y-3 p-5">
        <div className="label mb-1">Convergence Score</div>
        <ConvergenceMeter label="Career" score={convergence.career} />
        <ConvergenceMeter label="Wealth" score={convergence.wealth} />
        <ConvergenceMeter label="Relationships" score={convergence.relationships} />
      </div>

      {/* Insight cards */}
      <div className="space-y-3">
        <div className="label">Strategic Insights</div>
        {insights.map((i) => (
          <div key={i.id}>
            <div className="pill mb-1 border border-white/10 text-slateX-400">{i.domain}</div>
            <InsightCard hook={i.hook} rule={i.rule} parashari={i.parashari} bnn={i.bnn} citation={i.citation} />
          </div>
        ))}
      </div>

      {/* Timing Window */}
      <div className="card relative overflow-hidden p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 text-gold-400" />
            <div>
              <div className="text-sm font-semibold text-silver-300">Next Timing Window</div>
              <p className="mt-0.5 max-w-md text-xs leading-relaxed text-slateX-400">
                A precision date-range for your {profile.focus.toLowerCase()} breakthrough, traced to source rules and dasha sub-layers.
              </p>
            </div>
          </div>
          <button className="btn-ghost shrink-0" onClick={() => setDrawerOpen(true)}>
            {credits.tier === 'free' ? <Lock className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            {credits.tier === 'free' ? 'Unlock Full Window' : 'View Window'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        {credits.tier !== 'free' && (
          <div className="mono-num mt-4 rounded-lg border border-gold-500/20 bg-gold-500/5 p-3 text-gold-300">
            {dasha ? `${dasha.ad.lord} AD peak window: ${dasha.ad.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} → ${dasha.ad.end.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}` : '—'}
            <span className="ml-2 text-slateX-400">· source trace: BPHS Ch. 46 · BNN Rule 4</span>
          </div>
        )}
        {credits.tier === 'free' && (
          <div className="shimmer-gold pointer-events-none absolute inset-0 animate-shimmer opacity-40" />
        )}
      </div>

      <UnlockDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}

function SummaryTile({ label, value, detail, lord }: { label: string; value: string; detail: string; lord?: string }) {
  return (
    <div>
      <div className="label mb-1">{label}</div>
      <div className="text-lg font-semibold text-silver-300">{value}</div>
      <div className="mono-num text-slateX-400">{detail}</div>
      {lord && <div className="mono-num text-gold-500">lord {lord}</div>}
    </div>
  );
}
