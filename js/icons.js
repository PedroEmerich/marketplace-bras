/* Ícones (traço) e silhuetas de roupa usadas como placeholder */
const s = (d, size = 18, extra = '') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;

export const I = {
  search: (z) => s('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', z),
  user: (z) => s('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', z),
  cartPlus: (z) => s('<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.6l2.4 12.2h11.2L21 7h-4.5"/><path d="M12 4.5v6M9 7.5h6"/>', z),
  bag: (z) => s('<path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/>', z),
  menu: (z) => s('<path d="M4 6h16M4 12h16M4 18h16"/>', z),
  check: (z = 14) => s('<path d="m5 12 5 5L20 7"/>', z, 'stroke-width="2.6"'),
  verified: (z = 13) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1.5 14.6 3.6l3.3-.2.9 3.2 2.8 1.8-1.2 3.1 1.2 3.1-2.8 1.8-.9 3.2-3.3-.2L12 22.5l-2.6-2.1-3.3.2-.9-3.2-2.8-1.8L3.6 12 2.4 8.9l2.8-1.8.9-3.2 3.3.2L12 1.5Z"/><path d="m8 12 3 3 5-6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  store: (z) => s('<path d="M3 9 4.5 4h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M10 20v-5h4v5"/>', z),
  grid: (z) => s('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>', z),
  trend: (z) => s('<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>', z),
  truck: (z) => s('<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>', z),
  shield: (z) => s('<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/>', z),
  chat: (z) => s('<path d="M4 5h16v11H9l-5 4V5Z"/>', z),
  heart: (z = 16) => s('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>', z),
  x: (z) => s('<path d="M6 6l12 12M18 6 6 18"/>', z),
  plus: (z) => s('<path d="M12 5v14M5 12h14"/>', z),
  minus: (z) => s('<path d="M5 12h14"/>', z),
  trash: (z = 15) => s('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', z),
  arrow: (z) => s('<path d="M5 12h14M13 6l6 6-6 6"/>', z),
  back: (z) => s('<path d="M19 12H5M11 6l-6 6 6 6"/>', z),
  home: (z) => s('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>', z),
  box: (z) => s('<path d="M3 7 12 3l9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>', z),
  cash: (z) => s('<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>', z),
  cog: (z) => s('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>', z),
  dash: (z) => s('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', z),
  filter: (z) => s('<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>', z),
  clock: (z) => s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', z),
  pin: (z) => s('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>', z),
  star: (z = 14) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="#f5a524"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6 12 2Z"/></svg>`,
  copy: (z) => s('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>', z),
  send: (z) => s('<path d="m4 12 16-8-6 16-2-6-8-2Z"/>', z),
  upload: (z = 22) => s('<path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/>', z),
  eye: (z) => s('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', z),
  bus: (z) => s('<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 10h16M8 21v-4M16 21v-4"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>', z),
  logoB: () => `<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#fff" d="M6 3h7.2c3 0 5 1.6 5 4.2 0 1.6-.9 2.8-2.2 3.4 1.8.5 3 1.9 3 3.9 0 2.9-2.2 4.5-5.4 4.5H6V3Z"/><path fill="#1d4ed8" d="M3 9.5h6.5v3H3z"/></svg>`,
  pix: (z = 18) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="#32bcad"><path d="M17.4 17.2a2.9 2.9 0 0 1-2.1-.9l-3-3a.6.6 0 0 0-.8 0l-3 3a2.9 2.9 0 0 1-2.1.9h-.6l3.8 3.8a3 3 0 0 0 4.3 0l3.8-3.8h-.3ZM6.4 6.8c.8 0 1.6.3 2.1.9l3 3c.2.2.6.2.8 0l3-3c.6-.6 1.3-.9 2.1-.9h.4L14 3a3 3 0 0 0-4.3 0L6 6.8h.4Z"/><path d="m21 9.8-2.3-2.3h-1.3c-.6 0-1.1.2-1.5.6l-3 3a1.4 1.4 0 0 1-2 0l-3-3c-.4-.4-1-.6-1.5-.6H4.8L2.5 9.8a3 3 0 0 0 0 4.3l2.3 2.3h1.6c.6 0 1.1-.2 1.5-.6l3-3c.5-.5 1.5-.5 2 0l3 3c.4.4 1 .6 1.5.6h1.3l2.3-2.3a3 3 0 0 0 0-4.3Z"/></svg>`,
};

// Silhuetas (preenchidas) — mesmo estilo do protótipo
const SIL = {
  tee: 'M30 14 L42 8 Q50 14 58 8 L70 14 L86 30 L76 42 L68 36 L68 88 L32 88 L32 36 L24 42 L14 30 Z',
  shirt: 'M30 12 L42 8 L50 18 L58 8 L70 12 L84 28 L84 86 L72 86 L72 40 L70 90 L30 90 L28 40 L28 86 L16 86 L16 28 Z',
  dress: 'M38 8 L62 8 L60 30 L82 92 L18 92 L40 30 Z',
  pants: 'M30 8 L70 8 L74 92 L56 92 L50 34 L44 92 L26 92 Z',
  jacket: 'M32 10 L44 8 L50 30 L56 8 L68 10 L86 26 L86 84 L74 84 L72 44 L72 92 L28 92 L28 44 L26 84 L14 84 L14 26 Z',
  skirt: 'M36 10 L64 10 L64 22 L82 90 L18 90 L36 22 Z',
  shorts: 'M26 14 L74 14 L80 70 L56 72 L50 40 L44 72 L20 70 Z',
  set: 'M34 6 L66 6 L64 28 L36 28 Z M32 34 L68 34 L72 94 L56 94 L50 54 L44 94 L28 94 Z',
  body: 'M32 12 L42 8 Q50 14 58 8 L68 12 L80 26 L70 34 L68 32 L68 66 Q60 82 54 82 L46 82 Q40 82 32 66 L32 32 L30 34 L20 26 Z',
  bag: 'M30 32 Q30 12 50 12 Q70 12 70 32 L64 32 Q64 18 50 18 Q36 18 36 32 Z M18 32 L82 32 L78 88 L22 88 Z',
  glasses: 'M8 40 L92 40 L92 46 L86 46 Q84 66 66 66 Q52 66 52 50 L48 50 Q48 66 34 66 Q16 66 14 46 L8 46 Z',
  bikini: 'M26 14 Q36 30 48 32 L48 38 Q34 38 24 26 Z M74 14 Q64 30 52 32 L52 38 Q66 38 76 26 Z M22 56 L78 56 Q64 82 50 84 Q36 82 22 56 Z',
};
export const sil = (type = 'tee', color = '#8a929c') =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SIL[type] || SIL.tee}" fill="${color}"/></svg>`;
