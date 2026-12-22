'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const D = 'M352 52Q556 52 654.5 141.5Q753 231 753 398Q753 507 704.5 588.5Q656 670 564.0 715.0Q472 760 343 760Q327 760 301.0 759.0Q275 758 246.5 757.5Q218 757 195 757Q148 757 103.0 757.5Q58 758 31 760V740Q62 738 77.5 732.0Q93 726 98.5 708.0Q104 690 104 654V158Q104 121 98.5 103.5Q93 86 77.5 79.5Q62 73 31 72V52Q58 53 103.0 54.5Q148 56 193 55Q229 54 275.0 53.0Q321 52 352 52ZM359 70Q313 70 299.0 87.0Q285 104 285 156V656Q285 708 299.5 725.0Q314 742 360 742Q436 742 481.0 702.5Q526 663 545.5 587.0Q565 511 565 402Q565 290 544.0 216.5Q523 143 477.5 106.5Q432 70 359 70Z';
const K = 'M1360 130 1137 390 1206 296 1443 679Q1457 701 1471.5 715.0Q1486 729 1510 740V760Q1471 758 1426.0 757.5Q1381 757 1342 757Q1320 757 1288.0 757.5Q1256 758 1207 760V740Q1251 738 1259.0 729.0Q1267 720 1252 695L1106 455Q1094 434 1084.5 424.0Q1075 414 1066.0 409.5Q1057 405 1042 404V384Q1086 382 1123.0 357.0Q1160 332 1207 277L1331 130ZM1121 52V72Q1090 73 1074.0 79.5Q1058 86 1053.0 103.5Q1048 121 1048 158V654Q1048 690 1053.5 708.0Q1059 726 1074.5 732.0Q1090 738 1121 740V760Q1093 758 1049.5 757.5Q1006 757 962 757Q911 757 866.0 757.5Q821 758 794 760V740Q825 738 840.5 732.0Q856 726 861.5 708.0Q867 690 867 654V158Q867 121 861.5 103.5Q856 86 840.5 79.5Q825 73 794 72V52Q821 53 866.0 54.0Q911 55 962 55Q1006 55 1049.5 54.0Q1093 53 1121 52Z';

/** DK monogram: the K's upper arm doubles as a rose stem. */
export function LogoMark({ className = 'h-10 w-auto text-brand', light = false }: { className?: string; light?: boolean }) {
  const leaf = light ? '#A8D89A' : '#3F7D4E';
  return (
    <svg viewBox="20 -90 1500 860" className={className} fill="currentColor" aria-hidden="true">
      <path d={D} />
      <path d={K} />
      <g transform="translate(1350 138) rotate(22) scale(1.22)">
        <path d="M-80-120C-86-50-45 0 0 0S86-50 80-120C68-92 40-72 2-70C-38-72-66-92-80-120Z" />
        <path d="M-60-104C-70-160-35-200 10-206C-10-190-22-160-16-128C-12-108-2-92 14-84C-15-80-42-88-60-104Z" />
        <path d="M22-204C52-195 70-160 62-112C55-98 42-90 26-86C10-96 0-112-4-130C-8-160 2-188 22-204Z" />
        <path fill={leaf} d="M-6-2C-24 6-36 20-42 40C-22 30-10 18-6-2ZM6-2C24 6 36 20 42 40C22 30 10 18 6-2Z" />
      </g>
      <path fill={leaf} d="M1239 240C1215 198 1188 176 1146 164C1160 208 1192 236 1239 240Z" />
    </svg>
  );
}

/** Always goes home: navigates from any page, and on the home page itself glides back to the top. */
export function Logo({ light = false, onNavigate }: { light?: boolean; onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <Link href="/" aria-label="DK Flower Shop home page" className="flex shrink-0 items-center gap-3"
      onClick={(e) => {
        onNavigate?.();
        if (path === '/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      }}>
      <LogoMark light={light} className={`h-10 w-auto md:h-11 ${light ? 'text-white' : 'text-brand'}`} />
      <span aria-hidden="true" className={`h-8 w-px ${light ? 'bg-white/30' : 'bg-brand/20'}`} />
      <span className={`text-[10.5px] font-semibold uppercase leading-[1.5] tracking-[0.3em] ${light ? 'text-white/80' : 'text-ink/75'}`}>Flower<br />Shop</span>
    </Link>
  );
}
