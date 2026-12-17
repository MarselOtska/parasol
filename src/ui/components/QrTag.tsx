import qrcode from 'qrcode-generator';
import { useMemo } from 'react';
import './qrTag.css';

const qrPath = (data: string): { d: string; size: number } => {
  const qr = qrcode(0, 'M');
  qr.addData(data);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  }
  return { d, size: n };
};

/** URL a phone camera opens: this very page, at the live demo, as sunbed `spot`. */
const demoUrlFor = (spot: number): string => {
  const base = `${window.location.origin}${import.meta.env.BASE_URL}`;
  return `${base}?spot=${spot}#demo`;
};

interface QrTagProps {
  spot: number;
  href: string;
}

/**
 * The printed tag that hangs on every umbrella. The QR code is real: point a
 * phone camera at the screen and it opens the live demo as that sunbed.
 */
export function QrTag({ spot, href }: QrTagProps) {
  const { d, size } = useMemo(() => qrPath(demoUrlFor(spot)), [spot]);
  return (
    <a
      className="qr-tag"
      href={href}
      aria-label={`Sunbed number ${spot}: open the live ordering demo`}
    >
      <span className="qr-tag__hole" aria-hidden="true" />
      <span className="qr-tag__no data">No. {spot}</span>
      <svg
        className="qr-tag__code"
        viewBox={`-2 -2 ${size + 4} ${size + 4}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="var(--foam)" />
        <path d={d} fill="var(--ink)" />
      </svg>
      <span className="qr-tag__cta">Scan to call, order or pay</span>
    </a>
  );
}
