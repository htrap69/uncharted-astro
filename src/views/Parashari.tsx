import { useMemo, useState } from 'react';
import { ChevronDown, Columns2, AlertTriangle } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { NorthIndianChart } from '@/components/NorthIndianChart';
import { DignityBadge, SectionTitle } from '@/components/ui';
import { PLANETS, SIGNS, type Planet } from '@/astro/constants';
import { VARGAS, computeVarga, dignityIn, type VargaId } from '@/astro/engine';

export function ParashariView() {
  const { chart, mahadashas, dasha } = useApp();
  const [varga, setVarga] = useState<VargaId>('D1');
  const [compare, setCompare] = useState<VargaId | null>(null);
  const [openMd, setOpenMd] = useState<number | null>(dasha ? mahadashas.findIndex((m) => m.lord === dasha.md.lord) : null);
  if (!chart) return null;

  const meta = VARGAS.find((v) => v.id === varga)!;
  const vargaChart = useMemo(() => computeVarga(chart, varga), [chart, varga]);
  const compareChart = useMemo(() => (compare ? computeVarga(chart, compare) : null), [chart, compare]);
  const compareMeta = compare ? VARGAS.find((v) => v.id === compare)! : null;

  return (
    <div className="space-y-6">
      <SectionTitle sub="Shodashvarga — all 16 divisional charts with Vimshottari timing">Classic Parashari</SectionTitle>

      {/* Varga selector */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {VARGAS.map((v) => (
          <button
            key={v.id}
            onClick={() => setVarga(v.id)}
            className={`pill shrink-0 border transition ${
              varga === v.id
                ? 'border-gold-500/50 bg-gold-500/15 text-gold-300'
                : 'border-white/10 text-slateX-300 hover:border-gold-500/30'
            }`}
          >
            {v.id}
            <span className="hidden text-slateX-400 sm:inline">· {v.name}</span>
          </button>
        ))}
      </div>

      {/* Varga summary */}
      <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-silver-300">
              {meta.id} · {meta.name}
            </span>
            {meta.sensitivity === 'high' && (
              <span className="pill border border-amber-400/30 bg-amber-400/10 text-amber-300">
                <AlertTriangle className="h-3 w-3" />
                Birth-time sensitive
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slateX-400">{meta.purpose}</p>
        </div>
        <div className="mono-num text-right text-slateX-400">
          <div className="text-gold-500">karakas</div>
          {meta.karakas}
        </div>
      </div>

      {/* Compare toggle */}
      <div className="flex items-center gap-2">
        <button
          className={`pill border transition ${compare ? 'border-gold-500/50 bg-gold-500/15 text-gold-300' : 'border-white/10 text-slateX-300'}`}
          onClick={() => setCompare(compare ? null : 'D9')}
        >
          <Columns2 className="h-3.5 w-3.5" />
          Compare Side-by-Side
        </button>
        {compare && (
          <div className="flex gap-1.5">
            {['D9', 'D10', 'D7'].map((c) => (
              <button
                key={c}
                onClick={() => setCompare(c as VargaId)}
                className={`pill border transition ${
                  compare === c ? 'border-gold-500/50 bg-gold-500/15 text-gold-300' : 'border-white/10 text-slateX-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Charts */}
      <div className={`grid gap-4 ${compareChart ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
        <div className="card p-4">
          <NorthIndianChart chart={vargaChart} title={`${meta.id} — ${meta.name}`} />
        </div>
        {compareChart && compareMeta && (
          <div className="card animate-fade-up p-4">
            <NorthIndianChart chart={compareChart} title={`${compareMeta.id} — ${compareMeta.name}`} />
          </div>
        )}
      </div>

      {/* Strength matrix */}
      <div>
        <div className="label mb-2">Varga Strength Matrix — {meta.id}</div>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-left">
                <th className="label px-4 py-3">Planet</th>
                <th className="label px-4 py-3">Placement</th>
                <th className="label px-4 py-3">Dignity</th>
              </tr>
            </thead>
            <tbody>
              {PLANETS.map((p) => {
                const pos = vargaChart.planets[p];
                const d = dignityIn(chart, p, varga);
                return (
                  <tr key={p} className="border-b border-white/[0.04] transition hover:bg-white/[0.02]">
                    <td className="px-4 py-2.5 font-medium text-silver-300">{p}</td>
                    <td className="mono-num px-4 py-2.5 text-slateX-300">
                      {SIGNS[pos.sign]} {pos.deg}°{String(pos.min).padStart(2, '0')}′{pos.retrograde ? ' ᴿ' : ''}
                    </td>
                    <td className="px-4 py-2.5">
                      <DignityBadge label={d.dignity} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dasha accordion */}
      <div>
        <div className="label mb-2">Vimshottari Dasha</div>
        <div className="card divide-y divide-white/[0.04]">
          {mahadashas.map((md, i) => {
            const isOpen = openMd === i;
            const isCurrent = dasha?.md.lord === md.lord && dasha?.md.start.getTime() === md.start.getTime();
            return (
              <div key={i}>
                <button
                  className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-white/[0.02]"
                  onClick={() => setOpenMd(isOpen ? null : i)}
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${isCurrent ? 'text-gold-300' : 'text-silver-300'}`}>{md.lord}</span>
                    {isCurrent && <span className="pill border border-gold-500/40 bg-gold-500/10 text-gold-300">Current</span>}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="mono-num text-slateX-400">
                      {md.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} →{' '}
                      {md.end.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-slateX-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                {isOpen && md.subPeriods && (
                  <div className="animate-fade-up grid grid-cols-1 gap-x-6 gap-y-1 px-4 pb-4 sm:grid-cols-2 lg:grid-cols-3">
                    {md.subPeriods.map((ad, j) => {
                      const adCurrent = dasha?.ad.start.getTime() === ad.start.getTime();
                      return (
                        <div
                          key={j}
                          className={`mono-num flex items-center justify-between rounded-md px-2.5 py-1.5 ${
                            adCurrent ? 'bg-gold-500/10 text-gold-300' : 'text-slateX-300'
                          }`}
                        >
                          <span>{ad.lord}</span>
                          <span className="text-slateX-400">
                            {ad.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} →{' '}
                            {ad.end.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
