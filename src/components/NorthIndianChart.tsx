import { useMemo } from 'react';
import type { Chart } from '@/astro/engine';
import { PLANETS, PLANET_ABBR, SIGNS, SIGN_SHORT, type Planet } from '@/astro/constants';

interface HouseGeom {
  points: string;
  labelX: number;
  labelY: number;
  textAnchor: 'start' | 'middle' | 'end';
  planetX: number;
  planetY: number;
  lineGap: number;
}

// North Indian chart geometry on a 300x300 viewBox
const HOUSES: HouseGeom[] = [
  { points: '150,0 75,75 150,150 225,75', labelX: 150, labelY: 30, textAnchor: 'middle', planetX: 150, planetY: 62, lineGap: 17 },   // H1
  { points: '0,0 150,0 75,75', labelX: 26, labelY: 24, textAnchor: 'start', planetX: 14, planetY: 48, lineGap: 17 },                 // H2
  { points: '0,0 75,75 0,150', labelX: 10, labelY: 84, textAnchor: 'start', planetX: 8, planetY: 100, lineGap: 17 },                 // H3
  { points: '0,150 75,75 150,150 75,225', labelX: 30, labelY: 150, textAnchor: 'start', planetX: 16, planetY: 158, lineGap: 17 },    // H4
  { points: '0,150 75,225 0,300', labelX: 10, labelY: 224, textAnchor: 'start', planetX: 8, planetY: 238, lineGap: 17 },             // H5
  { points: '0,300 75,225 150,300', labelX: 26, labelY: 284, textAnchor: 'start', planetX: 14, planetY: 256, lineGap: 17 },          // H6
  { points: '150,300 75,225 150,150 225,225', labelX: 150, labelY: 286, textAnchor: 'middle', planetX: 150, planetY: 236, lineGap: 17 }, // H7
  { points: '300,300 225,225 150,300', labelX: 274, labelY: 284, textAnchor: 'end', planetX: 286, planetY: 256, lineGap: 17 },       // H8
  { points: '300,150 225,225 300,300', labelX: 290, labelY: 224, textAnchor: 'end', planetX: 292, planetY: 238, lineGap: 17 },       // H9
  { points: '300,150 225,75 150,150 225,225', labelX: 270, labelY: 150, textAnchor: 'end', planetX: 284, planetY: 158, lineGap: 17 },// H10
  { points: '300,0 300,150 225,75', labelX: 290, labelY: 84, textAnchor: 'end', planetX: 292, planetY: 100, lineGap: 17 },           // H11
  { points: '300,0 225,75 150,0', labelX: 274, labelY: 24, textAnchor: 'end', planetX: 286, planetY: 48, lineGap: 17 },              // H12
];

interface NorthIndianChartProps {
  chart: Chart;
  title?: string;
  highlight?: string | null;
  onSelectPlanet?: (p: string) => void;
  compact?: boolean;
}

export function NorthIndianChart({ chart, title, highlight, onSelectPlanet, compact }: NorthIndianChartProps) {
  const ascSign = chart.ascendant.sign;

  const houses = useMemo(() => {
    return HOUSES.map((geom, i) => {
      const sign = (ascSign + i) % 12;
      const planets = PLANETS.filter((p) => chart.planets[p].sign === sign);
      return { ...geom, houseNum: i + 1, sign, planets };
    });
  }, [chart, ascSign]) as (HouseGeom & { houseNum: number; sign: number; planets: Planet[] })[];

  return (
    <div className="flex flex-col items-center gap-2">
      {title && (
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slateX-400">{title}</div>
      )}
      <svg
        viewBox="-8 -8 316 316"
        className="w-full max-w-[360px] select-none"
        role="img"
        aria-label={`North Indian chart ${title ?? ''}`}
      >
        <rect x="0" y="0" width="300" height="300" className="fill-obsidian-900 stroke-gold-500/25" strokeWidth="1.5" rx="6" />
        {houses.map((h) => (
          <polygon
            key={`bg-${h.houseNum}`}
            points={h.points}
            className="fill-transparent stroke-gold-500/25"
            strokeWidth="1"
          />
        ))}
        {houses.map((h) => {
          const isAsc = h.houseNum === 1;
          return (
            <g key={`h-${h.houseNum}`}>
              {isAsc && (
                <polygon points={h.points} className="fill-gold-500/[0.06] stroke-gold-500/30" strokeWidth="1" />
              )}
              <text
                x={h.labelX}
                y={h.labelY}
                textAnchor={h.textAnchor}
                className={`fill-slateX-400 ${compact ? 'font-mono' : 'font-mono'}`}
                fontSize="11"
              >
                {h.sign + 1}
                <tspan className="fill-slateX-400/60" fontSize="8">
                  {' '}
                  {SIGN_SHORT[h.sign]}
                </tspan>
              </text>
              {h.planets.map((p, idx) => {
                const pos = chart.planets[p];
                const isHi = highlight === p;
                return (
                  <text
                    key={p}
                    x={h.planetX}
                    y={h.planetY + idx * h.lineGap}
                    textAnchor={h.textAnchor}
                    fontSize={compact ? '12' : '13'}
                    className={`font-mono font-medium cursor-pointer transition-colors ${
                      isHi ? 'fill-gold-400' : 'fill-silver-300 hover:fill-gold-300'
                    }`}
                    onClick={onSelectPlanet ? () => onSelectPlanet(p) : undefined}
                  >
                    {PLANET_ABBR[p]}
                    <tspan className="fill-slateX-400" fontSize="9">
                      {' '}
                      {pos.deg}°
                    </tspan>
                    {pos.retrograde && (
                      <tspan className="fill-danger" fontSize="9">
                        ᴿ
                      </tspan>
                    )}
                  </text>
                );
              })}
            </g>
          );
        })}
        {/* Ascendant marker */}
        <text x="8" y="-1" className="fill-gold-500 font-mono" fontSize="10">
          Asc {SIGNS[ascSign]}
        </text>
      </svg>
    </div>
  );
}
