import { useMemo, useState } from 'react';
import { Search, BookOpen, Send, Lock } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { SectionTitle } from '@/components/ui';
import { KB_DATA, type KBEntry } from '@/data/knowledgeBase';
import { UnlockDrawer } from '@/components/UnlockDrawer';

const SOURCE_COLORS: Record<string, string> = {
  BNN: 'border-gold-500/40 bg-gold-500/10 text-gold-300',
  BPHS: 'border-sky-400/40 bg-sky-400/10 text-sky-300',
  Phaladeepika: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
  'Brihat Jataka': 'border-amber-400/40 bg-amber-400/10 text-amber-300',
  'Jaimini Sutras': 'border-indigo-400/40 bg-indigo-400/10 text-indigo-300',
};

export function KnowledgeView() {
  const { credits } = useApp();
  const [query, setQuery] = useState('');
  const [ask, setAsk] = useState('');
  const [results, setResults] = useState<KBEntry[] | null>(null);
  const [askResult, setAskResult] = useState<{ entry: KBEntry } | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!results) return KB_DATA;
    return results;
  }, [results]);

  const search = (q: string) => {
    setQuery(q);
    if (!q.trim()) {
      setResults(null);
      return;
    }
    const lower = q.toLowerCase();
    setResults(
      KB_DATA.filter(
        (e) =>
          e.title.toLowerCase().includes(lower) ||
          e.summary.toLowerCase().includes(lower) ||
          e.tags.some((t) => t.includes(lower)) ||
          e.source.toLowerCase().includes(lower)
      )
    );
  };

  const submitAsk = () => {
    if (!ask.trim()) return;
    if (credits.ask <= 0) {
      setDrawerOpen(true);
      return;
    }
    const lower = ask.toLowerCase();
    const best =
      KB_DATA.find((e) => e.summary.toLowerCase().includes(lower)) ??
      KB_DATA.find((e) => e.tags.some((t) => lower.includes(t))) ??
      KB_DATA.find((e) => e.topics.some((t) => lower.includes(t))) ??
      KB_DATA[0];
    setAskResult({ entry: best });
    setAsk('');
  };

  return (
    <div className="space-y-6">
      <SectionTitle sub="Indexed classical texts with rule-backed citations">Knowledge Base & Ask</SectionTitle>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slateX-400" />
        <input
          className="input pl-9"
          placeholder="Search rules — e.g. Saturn, dasha, navamsa, wealth…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </div>

      {/* Indexed texts */}
      <div className="flex flex-wrap gap-2">
        {['Bhrigu Nandi Nadi', 'Brihat Parashara Hora Shastra', 'Phaladeepika'].map((t) => (
          <span key={t} className="pill border border-white/10 text-slateX-400">
            <BookOpen className="h-3 w-3" />
            {t}
          </span>
        ))}
      </div>

      {/* Ask box */}
      <div className="card p-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="label mb-0">Ask with Citations</div>
          <span className="mono-num text-slateX-400">
            {credits.ask} free {credits.ask === 1 ? 'credit' : 'credits'} left
          </span>
        </div>
        <div className="flex gap-2">
          <input
            className="input"
            placeholder="e.g. What drives my career timing?"
            value={ask}
            onChange={(e) => setAsk(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submitAsk()}
          />
          <button className="btn-primary shrink-0" onClick={submitAsk}>
            <Send className="h-4 w-4" />
          </button>
        </div>
        {credits.ask <= 0 && (
          <button
            onClick={() => setDrawerOpen(true)}
            className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gold-400 hover:text-gold-300"
          >
            <Lock className="h-3 w-3" />
            Credits exhausted — upgrade for more
          </button>
        )}
        {askResult && (
          <div className="animate-fade-up mt-4 rounded-lg border border-gold-500/20 bg-gold-500/5 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-silver-300">{askResult.entry.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slateX-300">{askResult.entry.rule}</p>
                <div className="mono-num mt-2 text-[11px] text-slateX-400">
                  Citation: {askResult.entry.source} · {askResult.entry.chapter}
                </div>
              </div>
              <span className={`pill shrink-0 border ${SOURCE_COLORS[askResult.entry.source]}`}>{askResult.entry.source}</span>
            </div>
          </div>
        )}
      </div>

      {/* Rule cards */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {filtered.map((e) => (
          <div key={e.id} className="card card-hover p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-semibold text-silver-300">{e.title}</div>
              <span className={`pill shrink-0 border ${SOURCE_COLORS[e.source]}`}>{e.source}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slateX-300">{e.summary}</p>
            <div className="mono-num mt-3 border-t border-white/[0.06] pt-2 text-[11px] text-slateX-400">
              {e.source === 'BNN' ? 'BNN Rule' : e.chapter}
            </div>
          </div>
        ))}
      </div>

      <UnlockDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
