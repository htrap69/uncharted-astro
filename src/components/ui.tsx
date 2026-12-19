import { Lock, ChevronDown } from 'lucide-react';
import { useState, type ReactNode } from 'react';

export function DignityBadge({ label }: { label: string }) {
  const styles: Record<string, string> = {
    Exalted: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
    Own: 'bg-gold-500/10 text-gold-300 border-gold-500/30',
    Debilitated: 'bg-danger/10 text-danger border-danger/30',
    'Neech Bhanga': 'bg-amber-400/10 text-amber-300 border-amber-400/30',
    Vargottama: 'bg-sky-400/10 text-sky-300 border-sky-400/30',
    Neutral: 'bg-white/5 text-slateX-300 border-white/10',
  };
  return (
    <span className={`pill border ${styles[label] ?? styles.Neutral}`}>{label}</span>
  );
}

export function ConvergenceMeter({ label, score, locked }: { label: string; score: number; locked?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-20 text-xs font-medium text-silver-400">{label}</div>
      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/5">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            locked ? 'bg-white/10' : 'bg-gradient-to-r from-gold-600 to-gold-400'
          }`}
          style={{ width: locked ? '100%' : `${score * 10}%` }}
        />
        {locked && <div className="shimmer-gold absolute inset-0 animate-shimmer rounded-full" />}
      </div>
      <div className="mono-num w-10 text-right text-gold-300">
        {locked ? <Lock className="inline h-3.5 w-3.5 text-slateX-400" /> : `${score}/10`}
      </div>
    </div>
  );
}

export function InsightCard({ hook, rule, parashari, bnn, citation }: {
  hook: string;
  rule: string;
  parashari: string;
  bnn: string;
  citation: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card card-hover p-4">
      <p className="text-sm leading-relaxed text-silver-300">{hook}</p>
      <button
        onClick={() => setOpen(!open)}
        className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-400 transition hover:text-gold-300"
      >
        Show the Rule
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="animate-fade-up mt-3 space-y-2 border-t border-white/[0.06] pt-3">
          <p className="text-xs leading-relaxed text-slateX-300">{rule}</p>
          <div className="mono-num space-y-1 text-slateX-300">
            <div><span className="text-gold-500">Parashari:</span> {parashari}</div>
            <div><span className="text-gold-500">BNN:</span> {bnn}</div>
          </div>
          <div className="mono-num text-[11px] text-slateX-400">{citation}</div>
        </div>
      )}
    </div>
  );
}

export function ProBadge({ children }: { children?: ReactNode }) {
  return (
    <span className="pill border border-gold-500/40 bg-gold-500/10 text-gold-300">
      <Lock className="h-3 w-3" />
      {children ?? 'Pro'}
    </span>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-2xl font-semibold text-silver-300">{children}</h2>
      {sub && <p className="mt-0.5 text-sm text-slateX-400">{sub}</p>}
    </div>
  );
}
