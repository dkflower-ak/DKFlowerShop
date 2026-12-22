// Custom duotone illustrated icons in DK Flower Shop brand colours.
const B = '#7A1325', R = '#E0506A', R2 = '#F48FA3', P = '#FCE4EA', L = '#4C8A4A', L2 = '#74AE62', G = '#F2B84B';
type P = { className?: string };
const Svg = ({ className = 'h-10 w-10', children }: P & { children: React.ReactNode }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" stroke={B} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const Rose = ({ x, y, r = 6, fill = R }: { x: number; y: number; r?: number; fill?: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={fill} />
    <path d={`M${x + r * 0.38} ${y}a${r * 0.38} ${r * 0.38} 0 1 1 -${r * 0.38} -${r * 0.38}`} stroke="#fff" strokeOpacity={0.85} strokeWidth={1.5} />
    <path d={`M${x - r * 0.62} ${y - r * 0.35}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.62} -${r * 0.42}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={1.2} />
  </g>
);

export const IconDelivery = (p: P) => (
  <Svg {...p}>
    <path d="M2 27h3M1 33h4M3 39h2" stroke={R} />
    <path d="M8 21a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3v23H8z" fill={P} />
    <path d="M42 27h9a3 3 0 0 1 2.4 1.2L59 35.5V44H42z" fill={R} />
    <path d="M46 30.5h5l3.6 4.5H46z" fill="#fff" strokeWidth={1.6} />
    <path d="M19 39c1-4 4-6 7.5-6-1 3.5-3.5 5.5-7.5 6z" fill={L} stroke="none" />
    <Rose x={27} y={28} r={6} />
    <circle cx="18" cy="45" r="5.5" fill={B} /><circle cx="18" cy="45" r="2" fill="#fff" stroke="none" />
    <circle cx="49" cy="45" r="5.5" fill={B} /><circle cx="49" cy="45" r="2" fill="#fff" stroke="none" />
  </Svg>
);

export const IconFresh = (p: P) => (
  <Svg {...p}>
    <path d="M32 37v20" stroke={L} strokeWidth={2.6} />
    <path d="M32 50c-6.5 0-10.5-3-11.5-8.5 6.5 0 10.5 3 11.5 8.5z" fill={L} stroke="none" />
    <path d="M32 46c5.5 0 9.5-3 10.5-7.5-5.5 0-9.5 2.5-10.5 7.5z" fill={L2} stroke="none" />
    <path d="M20 22c0-7 5.4-12 12-12s12 5 12 12c0 8.5-5.4 15-12 15s-12-6.5-12-15z" fill={R} />
    <path d="M20.5 24c3 4.5 6.8 7 11.5 7s8.5-2.5 11.5-7" strokeWidth={1.8} />
    <path d="M27 19c.8-3 2.8-4.5 5-4.5 2.4 0 4.2 2 4.2 4.3 0 2.2-1.8 3.9-4 3.9" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.8} />
    <path d="M51 7c3.2 4.2 4.6 6.6 4.6 8.6a4.6 4.6 0 0 1-9.2 0c0-2 1.4-4.4 4.6-8.6z" fill="#9FD3EE" stroke="#3A86B8" strokeWidth={1.6} />
    <path d="M10 10v5M7.5 12.5h5" stroke={G} strokeWidth={2.4} />
  </Svg>
);

export const IconCustom = (p: P) => (
  <Svg {...p}>
    <path d="M26 30l-6-8M38 30l6-8M32 30V20" stroke={L} strokeWidth={2.4} />
    <path d="M17 31h30L35 58h-6z" fill={P} />
    <path d="M24 31l7 27M40 31l-7 27" strokeWidth={1.4} strokeOpacity={0.5} />
    <Rose x={21} y={22} r={7} fill={R2} />
    <Rose x={43} y={22} r={7} fill={R2} />
    <Rose x={32} y={15} r={8} />
    <path d="M32 44c-3.5-4-9-2.5-7.5 1 1 2 4.5 1.5 7.5-1zM32 44c3.5-4 9-2.5 7.5 1-1 2-4.5 1.5-7.5-1z" fill={R} strokeWidth={1.6} />
    <path d="M50 38l3 4" strokeWidth={1.6} />
    <path d="M54.5 50.5l-5-5c-2.4-2.6.6-6 3.4-3.6l1.6 1.4 1.6-1.4c2.8-2.4 5.8 1 3.4 3.6z" fill={G} strokeWidth={1.6} />
  </Svg>
);

export const IconClock = (p: P) => (
  <Svg {...p}>
    <circle cx="29" cy="35" r="21" fill={P} />
    <circle cx="29" cy="35" r="15.5" fill="#fff" strokeWidth={1.6} />
    <path d="M29 22.5v2.5M29 45v2.5M16.5 35H19M39 35h2.5" strokeWidth={1.8} />
    <path d="M29 27v8l6 4" strokeWidth={2.8} />
    <circle cx="29" cy="35" r="2" fill={B} stroke="none" />
    <circle cx="50" cy="14" r="10" fill={R} />
    <text x="50" y="17.6" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" stroke="none" fontFamily="Arial, sans-serif">24</text>
  </Svg>
);

export const IconShop = (p: P) => (
  <Svg {...p}>
    <path d="M11 29h42v26H11z" fill="#fff" />
    <path d="M14 16l3-7h30l3 7" fill={P} />
    <path d="M8 16h48v11H8z" fill={R} />
    <path d="M20 16v11M32 16v11M44 16v11" stroke="#fff" strokeWidth={4} />
    <path d="M8 27a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0" fill={R} />
    <path d="M37 55V42a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v13" fill={P} />
    <rect x="15" y="39" width="16" height="11" rx="1.5" fill={P} />
    <circle cx="19.5" cy="44" r="2.6" fill={R} stroke="none" /><circle cx="23.5" cy="42" r="2.6" fill={R2} stroke="none" /><circle cx="27" cy="44.5" r="2.4" fill={R} stroke="none" />
    <path d="M6 55h52" />
  </Svg>
);

export const IconDesign = (p: P) => (
  <Svg {...p}>
    <path d="M37 33c-3.5 3-4.5 7-3.5 10.5 4-1 6.5-4.5 6-9" fill={L} stroke="none" />
    <Rose x={43} y={21} r={10} />
    <circle cx="15" cy="47" r="6.5" fill={P} />
    <circle cx="28" cy="54" r="6.5" fill={P} />
    <path d="M19.5 42.5L40 31" strokeWidth={3.2} />
    <path d="M24.5 49L44 41" strokeWidth={3.2} />
    <circle cx="27" cy="43.5" r="1.8" fill={B} stroke="none" />
    <path d="M8 12v5M5.5 14.5h5M55 44v4M53 46h4" stroke={G} strokeWidth={2.2} />
  </Svg>
);

export const IconWholesale = (p: P) => (
  <Svg {...p}>
    <path d="M14 33l-2-6M26 32v-7M38 32v-8M50 33l2-6" stroke={L} strokeWidth={2.4} />
    <Rose x={12} y={25} r={6} fill={R2} />
    <Rose x={25} y={21} r={7} />
    <Rose x={39} y={20} r={7} fill={R2} />
    <Rose x={52} y={25} r={6} fill={G} />
    <path d="M7 34h50v21H7z" fill="#EDBE84" />
    <path d="M7 41h50M7 48h50" strokeWidth={1.4} />
    <path d="M17 34v21M47 34v21" strokeWidth={1.4} />
  </Svg>
);

export const IconChoose = (p: P) => (
  <Svg {...p}>
    <rect x="16" y="5" width="28" height="54" rx="5" fill="#fff" />
    <rect x="20" y="12" width="20" height="33" rx="2" fill={P} stroke="none" />
    <path d="M30 31v10" stroke={L} strokeWidth={2.2} />
    <path d="M30 38c-3.5 0-5.5-1.5-6-4.5 3.5 0 5.5 1.5 6 4.5z" fill={L} stroke="none" />
    <Rose x={30} y={24} r={7} />
    <path d="M27 52h6" />
    <circle cx="48" cy="45" r="9" fill={G} />
    <path d="M44 45.2l2.8 2.8 5-5.5" stroke="#fff" strokeWidth={2.6} />
  </Svg>
);

export const IconChat = (p: P) => (
  <Svg {...p}>
    <path d="M12 11h36a7 7 0 0 1 7 7v19a7 7 0 0 1-7 7H26l-11 9v-9h-3a7 7 0 0 1-7-7V18a7 7 0 0 1 7-7z" fill="#25D366" stroke="#128C4A" />
    <path d="M30 37s-9.5-5.2-9.5-11.2a5 5 0 0 1 9.5-2.6 5 5 0 0 1 9.5 2.6C39.5 31.8 30 37 30 37z" fill="#fff" stroke="none" />
    <circle cx="53" cy="12" r="7" fill={R} stroke="#fff" strokeWidth={2} />
  </Svg>
);

export const IconDelivered = (p: P) => (
  <Svg {...p}>
    <path d="M10 30h40v26H10z" fill={P} />
    <path d="M7 23h46v9H7z" fill={R} />
    <path d="M30 23v33" strokeWidth={3.4} />
    <path d="M30 23c-4-8.5-12.5-6.5-9.5-1 2 2.2 6 2.2 9.5 1zM30 23c4-8.5 12.5-6.5 9.5-1-2 2.2-6 2.2-9.5 1z" fill={G} />
    <circle cx="52" cy="13" r="9" fill="#2E9E5B" stroke="#1E7A44" />
    <path d="M48 13.2l2.8 2.8 5-5.5" stroke="#fff" strokeWidth={2.6} />
  </Svg>
);

/** Soft tile that holds an illustrated icon. */
export function IconTile({ icon: Icon, size = 'md' }: { icon: (p: P) => React.ReactElement; size?: 'sm' | 'md' | 'lg' }) {
  const box = { sm: 'h-12 w-12 rounded-xl', md: 'h-14 w-14 rounded-2xl', lg: 'h-16 w-16 rounded-2xl' }[size];
  const ico = { sm: 'h-8 w-8', md: 'h-10 w-10', lg: 'h-11 w-11' }[size];
  return (
    <span className={`grid shrink-0 place-items-center bg-gradient-to-br from-white to-blush-100 shadow-[inset_0_0_0_1px_rgba(247,212,220,.95),0_8px_18px_-10px_rgba(155,27,48,.45)] ${box}`}>
      <Icon className={ico} />
    </span>
  );
}
