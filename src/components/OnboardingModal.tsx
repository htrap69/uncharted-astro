import { useState } from 'react';
import { X, Sparkles, MapPin } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { lookupCity, CITIES } from '@/astro/cities';
import type { LifeFocus, UserTrack } from '@/astro/constants';

const FOCUS_OPTIONS: LifeFocus[] = ['Career', 'Wealth', 'Relationships', 'Relocation'];
const TRACK_OPTIONS: UserTrack[] = ['Founder/Builder', 'Employed', 'Student'];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function OnboardingModal({ open, onClose }: Props) {
  const { saveProfile, loadDemo } = useApp();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [city, setCity] = useState('');
  const [focus, setFocus] = useState<LifeFocus>('Career');
  const [track, setTrack] = useState<UserTrack>('Employed');
  const [milestone, setMilestone] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const submit = () => {
    const c = lookupCity(city);
    if (!name.trim() || !date || !time || !c) {
      setError('Please fill all fields with a recognized birth city.');
      return;
    }
    saveProfile({
      name: name.trim(),
      date,
      time,
      city: c.name,
      lat: c.lat,
      lon: c.lon,
      tzOffset: c.tz,
      focus,
      track,
      milestone,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-900/80 p-4 backdrop-blur-sm">
      <div className="card animate-fade-up w-full max-w-md p-6">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-silver-300">Your Birth Data</h2>
            <p className="mt-1 text-sm text-slateX-400">Stored locally. Nothing leaves your device.</p>
          </div>
          <button onClick={onClose} className="text-slateX-400 transition hover:text-silver-300" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="label">Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Birth Date</label>
              <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className="label">Birth Time</label>
              <input type="time" className="input" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Birth City</label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slateX-400" />
              <input
                className="input pl-9"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Type to search — e.g. Mumbai"
                list="city-list"
              />
              <datalist id="city-list">
                {CITIES.map((c) => (
                  <option key={c.name} value={c.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <label className="label">Current Focus</label>
            <div className="flex flex-wrap gap-2">
              {FOCUS_OPTIONS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFocus(f)}
                  className={`pill border transition ${
                    focus === f
                      ? 'border-gold-500/50 bg-gold-500/15 text-gold-300'
                      : 'border-white/10 text-slateX-300 hover:border-gold-500/30'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Track</label>
            <div className="flex flex-wrap gap-2">
              {TRACK_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTrack(t)}
                  className={`pill border transition ${
                    track === t
                      ? 'border-gold-500/50 bg-gold-500/15 text-gold-300'
                      : 'border-white/10 text-slateX-300 hover:border-gold-500/30'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Life Milestone (optional)</label>
            <input
              className="input"
              value={milestone}
              onChange={(e) => setMilestone(e.target.value)}
              placeholder='e.g. "Launched new venture"'
            />
          </div>

          {error && <p className="text-xs text-danger">{error}</p>}

          <div className="flex flex-col gap-2 pt-2">
            <button className="btn-primary w-full" onClick={submit}>
              <Sparkles className="h-4 w-4" />
              Generate My Chart
            </button>
            <button
              className="btn-ghost w-full"
              onClick={() => {
                loadDemo();
                onClose();
              }}
            >
              Load Demo Chart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
