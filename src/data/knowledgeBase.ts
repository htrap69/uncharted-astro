export type CitationSource =
  | 'BPHS'
  | 'BNN'
  | 'Phaladeepika'
  | 'Brihat Jataka'
  | 'Jaimini Sutras';

export interface KBEntry {
  id: string;
  title: string;
  source: CitationSource;
  chapter: string;
  tags: string[];
  summary: string;
  rule: string;
  topics: string[];
}

export const KB_DATA: KBEntry[] = [
  {
    id: 'bnn-jup-sat',
    title: 'Jupiter-Saturn linkage: karmic groundwork to visible results',
    source: 'BNN',
    chapter: 'BNN Rule 4',
    tags: ['jupiter', 'saturn', 'career', 'timing'],
    summary: 'When progressed Jupiter aspects natal Saturn, effort begins compounding. The gap between planting (Saturn) and flowering (Jupiter) defines the window.',
    rule: 'Progressed Jupiter trine natal Saturn → sanction of structured effort; Jupiter applying by degree marks initiation window.',
    topics: ['career', 'wealth'],
  },
  {
    id: 'bphs-d10-lagna',
    title: 'Dasamsa Lagna and career orientation',
    source: 'BPHS',
    chapter: 'BPHS Ch. 7 (Varga 10)',
    tags: ['d10', 'career', 'dasamsa'],
    summary: 'The Dasamsa reveals how karma manifests professionally. Planets strong in D10 show the arena of public action, not inner desire.',
    rule: 'D10 Lagna lord placement → field of professional delivery; 10th from D10 Lagna → visible trajectory.',
    topics: ['career'],
  },
  {
    id: 'phala-navamsa',
    title: 'Navamsa as the fruit of the Rashi promise',
    source: 'Phaladeepika',
    chapter: 'Phaladeepika Ch. 8',
    tags: ['d9', 'navamsa', 'marriage'],
    summary: 'A planet strong in Navamsa delivers its D1 promise; a planet weak in Navamsa starves even a well-placed Rashi position.',
    rule: 'Vargottama or exalted-in-D9 planet gains delivering power; debilitated-in-D9 loses it.',
    topics: ['relationships', 'wealth'],
  },
  {
    id: 'bnn-mars-mercury',
    title: 'Mars-Mercury: velocity of decision',
    source: 'BNN',
    chapter: 'BNN Rule 11',
    tags: ['mars', 'mercury', 'communication'],
    summary: 'Mars gives the trigger, Mercury the articulation. When linked by trine, decisions move from intent to documented action within weeks, not quarters.',
    rule: 'Mars in trine to Mercury → decisive communication favors execution under deadline.',
    topics: ['career'],
  },
  {
    id: 'bphs-vimshottari',
    title: 'Vimshottari Dasha: 120-year arc and seed period',
    source: 'BPHS',
    chapter: 'BPHS Ch. 46 (Dasha)',
    tags: ['dasha', 'timing'],
    summary: 'The Dasha sequence is fixed by the Moon\u2019s nakshatra. The first Mahadasha is truncated by the degree traversed — the seed period sets the life clock.',
    rule: 'Dasha lords act through their Vargas; Antardasha refines flavor, not direction.',
    topics: ['timing'],
  },
  {
    id: 'bj-atmakaraka',
    title: 'Soul significator and desire pattern',
    source: 'Brihat Jataka',
    chapter: 'Brihat Jataka Ch. 1',
    tags: ['atmakaraka', 'psychology'],
    summary: 'The planet with highest degree (Atmakaraka) shows the desire the chart is built around. Career choices made against it feel hollow even when profitable.',
    rule: 'Atmakaraka placement in D1 and D9 → deep motivation axis.',
    topics: ['psychology', 'wealth'],
  },
  {
    id: 'bnn-venus-wealth',
    title: 'Venus as wealth conduit',
    source: 'BNN',
    chapter: 'BNN Rule 19',
    tags: ['venus', 'wealth', 'liquidity'],
    summary: 'Venus governs liquid assets and comfort. Its progression over a natal trine cluster marks liquidity peaks, not paper valuation.',
    rule: 'Progressed Venus on natal 5th-house cluster → liquidity event window.',
    topics: ['wealth'],
  },
  {
    id: 'phala-lagna-lord',
    title: 'Lagna lord strength as baseline vitality',
    source: 'Phaladeepika',
    chapter: 'Phaladeepika Ch. 3',
    tags: ['lagna', 'foundational'],
    summary: 'The Lagna lord\u2019s dignity sets how much adversity a chart absorbs without losing direction. Strong Lagna lord = resilience under pressure.',
    rule: 'Lagna lord in kendra/trikona with good dignity → high baseline agency.',
    topics: ['foundational'],
  },
  {
    id: 'bphs-rahu',
    title: 'Rahu: unconventional rise',
    source: 'BPHS',
    chapter: 'BPHS Ch. 43',
    tags: ['rahu', 'career', 'unconventional'],
    summary: 'Rahu\u2019s placement shows where the chart breaks convention. Careers launched during Rahu Antardasha in its own sign succeed through non-standard paths.',
    rule: 'Rahu in 10th or with 10th lord in D10 → unconventional professional rise.',
    topics: ['career'],
  },
  {
    id: 'bnn-saturn-moon',
    title: 'Saturn-Moon: weight of responsibility',
    source: 'BNN',
    chapter: 'BNN Rule 7',
    tags: ['saturn', 'moon', 'mind'],
    summary: 'Saturn linked to Moon shows a mind that carries weight for others. Not depression — conscientiousness. Misread as hesitation, it is actually diligence.',
    rule: 'Saturn trine/next to Moon → decision style: deliberate, duty-first.',
    topics: ['psychology'],
  },
  {
    id: 'phala-10th-lord',
    title: '10th lord: where effort lands',
    source: 'Phaladeepika',
    chapter: 'Phaladeepika Ch. 5',
    tags: ['10th', 'career', 'action'],
    summary: 'The 10th lord\u2019s house shows where work converts to recognition. A 10th lord in 3rd = recognition through self-initiated ventures, not titles.',
    rule: '10th lord in Upachaya (3, 6, 10, 11) → self-made trajectory.',
    topics: ['career'],
  },
  {
    id: 'bj-mars-courage',
    title: 'Mars in Angles: the courage axis',
    source: 'Brihat Jataka',
    chapter: 'Brihat Jataka Ch. 4',
    tags: ['mars', 'courage', 'risk'],
    summary: 'Mars in kendra from Lagna gives initiative under risk. Combined with Mercury, this becomes calculated risk, not impulsiveness.',
    rule: 'Mars in 1, 4, 7, 10 from Lagna/Atmakaraka → builder\u2019s courage.',
    topics: ['psychology', 'career'],
  },
];
