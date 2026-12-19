import { useMemo, useState } from 'react';
import { RotateCw, ArrowLeftRight } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { SectionTitle } from '@/components/ui';
import { PLANETS, SIGNS, SIGN_SHORT, PLANET_ABBR, type Planet } from '@/astro/constants';
import { bnnLinks, bnnTrineGroups, type BnnLink } from '@/astro/engine';

const TRINE_META = {
  Fire: { signs: 'Ar · Le · Sg', color: 'text-red-300 border-red-400/30 bg-red-400/5' },
  Earth: { signs: 'Ta · Vi · Cp', color: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/5' },
  Air: { signs: 'Ge · Li · Aq', color: 'text-sky-300 border-sky-400/30 bg-sky-400/5' },
  Water: { signs: 'Cn · Sc · Pi', color: 'text-indigo-300 border-indigo-400/30 bg-indigo-400/5' },
} as const;

const LINK_STYLES: Record<BnnLink['type'], { cls: string; arrow: string }> = {
  trine: { cls: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300', arrow: '→ 1-5-9' },
  next: { cls: 'border-gold-500/40 bg-gold-500/10 text-gold-300', arrow: '→ 2nd' },
  prev: { cls: 'border-sky-400/40 bg-sky-400/10 text-sky-300', arrow: '→ 12th' },
  opposite: { cls: 'border-danger/40 bg-danger/10 text-danger', arrow: '→ 7th' },
  conjunction: { cls: 'border-white/15 bg-white/5 text-silver-300', arrow: '≡ conj' },
};

export function BnnView() {
  const { chart, age, progressed, profile } = useApp();
  const [selected, setSelected] = useState<Planet | null>(null);
  const [sliderAge, setSliderAge] = useState(age);
  if (!chart || !progressed || !profile) return null;

  const groups = useMemo(() => bnnTrineGroups(chart), [chart]);
  const links = useMemo(() => bnnLinks(chart), [chart]);
  const linksFor = (p: Planet) => links.filter((l) => l.from === p || l.to === p);
  const prog = useMemo(() => progressedBnnAt(chart, sliderAge), [chart, sliderAge]);

  return (
    <div className="space-y-6">
      <SectionTitle sub="Degree-sorted planetary chains across the four BNN trines">BNN Engine</SectionTitle>

      {/* Trine groups */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.element} className={`card border p-4 ${TRINE_META[g.element].color}`}>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold">{g.element} Trine</span>
              <span className="mono-num text-slateX-400">{TRINE_META[g.element].signs}</span>
            </div>
            {g.planets.length === 0 ? (
              <p className="text-xs text-slateX-400">No planets in this trine.</p>
            ) : (
              <div className="space-y-2">
                {g.planets.map(({ planet, pos }) => {
                  const isSel = selected === planet;
                  const dim = selected && !isSel && !linksFor(selected).some((l) => l.from === planet || l.to === planet);
                  return (
                    <button
                      key={planet}
                      onClick={() => setSelected(isSel ? null : planet)}
                      className={`w-full rounded-lg border p-3 text-left transition ${
                        isSel
                          ? 'border-gold-500/50 bg-gold-500/10'
                          : dim
                            ? 'border-white/[0.04] opacity-40'
                            : 'border-white/[0.08] hover:border-gold-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-silver-300">
                          {planet}
                          {pos.retrograde && <RotateCw className="ml-1.5 inline h-3 w-3 text-danger" />}
                        </span>
                        <span className="mono-num text-slateX-400">
                          {SIGNS[pos.sign]} {pos.deg}°{String(pos.min).padStart(2, '0')}′
                        </span>
                      </div>
                      {isSel && (
                        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-2">
                          {linksFor(planet).length === 0 && (
                            <span className="mono-num text-[11px] text-slateX-400">No chain links</span>
                          )}
                          {linksFor(planet).map((l, i) => {
                            const other = l.from === planet ? l.to : l.from;
                            return (
                              <span key={i} className={`pill border ${LINK_STYLES[l.type].cls}`}>
                                {PLANET_ABBR[other]} {LINK_STYLES[l.type].arrow}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Retrograde & exchange flags */}
      <div className="card p-4">
        <div className="label mb-2">Retrograde & Exchange Flags</div>
        <div className="flex flex-wrap gap-2">
          {PLANETS.filter((p) => chart.planets[p].retrograde).map((p) => (
            <span key={p} className="pill border border-danger/30 bg-danger/10 text-danger">
              <RotateCw className="h-3 w-3" />
              {p} retrograde
            </span>
          ))}
          {exchangePairs(chart).map(([a, b]) => (
            <span key={`${a}-${b}`} className="pill border border-gold-500/30 bg-gold-500/10 text-gold-300">
              <ArrowLeftRight className="h-3 w-3" />
              {a} ↔ {b} exchange
            </span>
          ))}
          {PLANETS.every((p) => !chart.planets[p].retrograde) && exchangePairs(chart).length === 0 && (
            <span className="mono-num text-slateX-400">None active</span>
          )}
        </div>
      </div>

      {/* Age timeline */}
      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="label mb-0">Age Timeline — BNN Progression</div>
          <span className="mono-num text-gold-300">Age {sliderAge}</span>
        </div>
        <input
          type="range"
          min={1}
          max={80}
          value={sliderAge}
          onChange={(e) => setSliderAge(Number(e.target.value))}
          className="w-full accent-gold-500"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-white/[0.08] p-3">
            <div className="label mb-1">Progressed Jupiter (1 yr/sign)</div>
            <div className="mono-num text-sm text-gold-300">
              {SIGN_SHORT[prog.jupiter.sign]} {prog.jupiter.deg}°
            </div>
            <div className="mono-num mt-1 text-slateX-400">
              lands on: {prog.jupiterAspecting.length ? prog.jupiterAspecting.join(', ') : 'no natal cluster'}
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.08] p-3">
            <div className="label mb-1">Progressed Saturn (2.5 yr/sign)</div>
            <div className="mono-num text-sm text-gold-300">
              {SIGN_SHORT[prog.saturn.sign]} {prog.saturn.deg}°
            </div>
            <div className="mono-num mt-1 text-slateX-400">
              lands on: {prog.saturnAspecting.length ? prog.saturnAspecting.join(', ') : 'no natal cluster'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function exchangePairs(chart: import('@/astro/engine').Chart): [Planet, Planet][] {
  const pairs: [Planet, Planet][] = [];
  const main = PLANETS.filter((p) => p !== 'Ketu' && p !== 'Rahu');
  const SIGN_LORDS: Record<number, Planet> = {
    0: 'Mars', 1: 'Venus', 2: 'Mercury', 3: 'Moon', 4: 'Sun', 5: 'Mercury',
    6: 'Venus', 7: 'Mars', 8: 'Jupiter', 9: 'Saturn', 10: 'Saturn', 11: 'Jupiter',
  };
  main.forEach((a) => {
    main.forEach((b) => {
      if (a === b) return;
      const lordOfA = SIGN_LORDS[chart.planets[a].sign];
      const lordOfB = SIGN_LORDS[chart.planets[b].sign];
      if (lordOfA === b && lordOfB === a && a < b) pairs.push([a, b]);
    });
  });
  return pairs;
}

import { progressedBnn } from '@/astro/engine';
function progressedBnnAt(chart: import('@/astro/engine').Chart, age: number) {
  return progressedBnn(chart, age);
}
