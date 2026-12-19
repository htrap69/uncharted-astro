import { useState } from 'react';
import { X, Check, Sparkles } from 'lucide-react';
import { useApp } from '@/state/AppContext';

interface Props {
  open: boolean;
  onClose: () => void;
}

const TIERS = [
  {
    id: 'credits' as const,
    name: 'Credit Pack',
    price: '$9',
    detail: '10 Ask credits + 3 deep timing windows. One-time.',
    cta: 'Buy Credit Pack',
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: '$19/mo',
    detail: 'Unlimited asks, all timing windows unlocked, full source trace on every rule.',
    cta: 'Go Pro',
    featured: true,
  },
];

export function UnlockDrawer({ open, onClose }: Props) {
  const { setTier, credits } = useApp();
  const [purchased, setPurchased] = useState(false);
  if (!open) return null;

  const choose = (tier: 'credits' | 'pro') => {
    // Mock checkout — real payment integration would hook in here.
    if (tier === 'pro') setTier('pro', 999);
    else setTier('credits', 10);
    setPurchased(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian-900/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="card animate-fade-up w-full max-w-lg rounded-b-none p-6 sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-silver-300">Unlock Full Window & Source Trace</h3>
            <p className="mt-1 text-sm text-slateX-400">
              Current plan: <span className="capitalize text-gold-300">{credits.tier}</span> · {credits.ask} ask credits
            </p>
          </div>
          <button onClick={onClose} className="text-slateX-400 transition hover:text-silver-300" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {purchased ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <Check className="h-10 w-10 text-emerald-400" />
            <p className="text-sm text-silver-300">Unlocked. Your timing windows and source traces are now visible.</p>
            <button className="btn-primary" onClick={onClose}>
              Back to Chart
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded-lg border border-white/10 p-4">
              <div className="text-sm font-semibold text-silver-300">Free</div>
              <div className="mono-num mt-1 text-slateX-400">Current — 3 ask credits, locked timing alerts</div>
            </div>
            {TIERS.map((t) => (
              <div
                key={t.id}
                className={`rounded-lg border p-4 transition ${
                  t.featured ? 'border-gold-500/40 bg-gold-500/5' : 'border-white/10 hover:border-gold-500/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-silver-300">{t.name}</span>
                    {t.featured && (
                      <span className="pill border border-gold-500/40 bg-gold-500/15 text-gold-300">
                        <Sparkles className="h-3 w-3" />
                        Best value
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-sm text-gold-300">{t.price}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slateX-400">{t.detail}</p>
                <button
                  className={`mt-3 w-full ${t.featured ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => choose(t.id)}
                >
                  {t.cta}
                </button>
              </div>
            ))}
            <p className="text-center text-[11px] text-slateX-400">
              Demo checkout — no payment is processed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
